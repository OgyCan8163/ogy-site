import { after } from "next/server";
import { buildSystemPrompt } from "@/lib/twin";
import { assistant } from "@/lib/content";
import { logTurn, type ChatTurn } from "@/lib/analytics";

const MODEL = "meta/muse-ember-1.1:free";
const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

const MAX_MESSAGES = 20;
const MAX_CHARS = 1000;

// Simple in-memory rate limit per client IP (fine for a single server).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 30;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_REQUESTS;
}

type ChatMessage = { role: "user" | "assistant"; content: string };

function parseMessages(body: unknown): ChatMessage[] | null {
  if (!body || typeof body !== "object" || !Array.isArray((body as { messages?: unknown }).messages)) {
    return null;
  }
  const raw = (body as { messages: unknown[] }).messages;
  const messages: ChatMessage[] = [];
  for (const m of raw) {
    if (!m || typeof m !== "object") return null;
    const { role, content } = m as { role?: unknown; content?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim().slice(0, MAX_CHARS);
    if (text) messages.push({ role, content: text });
  }
  if (messages.length === 0 || messages[messages.length - 1].role !== "user") return null;
  return messages.slice(-MAX_MESSAGES);
}

// Optional analytics context sent by the chat window. Anything malformed is dropped.
type Meta = Pick<ChatTurn, "conversationId" | "turnIndex" | "source" | "page">;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function parseMeta(body: unknown, question: string): Meta {
  const raw = (body as { meta?: unknown }).meta;
  const m = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const turn = m.turnIndex;
  return {
    conversationId: typeof m.conversationId === "string" && UUID.test(m.conversationId) ? m.conversationId : null,
    turnIndex: typeof turn === "number" && Number.isInteger(turn) && turn >= 1 && turn <= 100 ? turn : null,
    // Only trust "suggestion" when the question really is one of the suggestion buttons.
    source: m.source === "suggestion" && assistant.suggestions.includes(question) ? "suggestion" : "typed",
    page: typeof m.page === "string" && /^\/[\w\-/]{0,99}$/.test(m.page) ? m.page : null,
  };
}

type Outcome = Pick<
  ChatTurn,
  "status" | "answer" | "error" | "ttftMs" | "latencyMs" | "promptTokens" | "completionTokens" | "finishReason"
>;

const sleep = (ms: number) => new Promise<null>((r) => setTimeout(() => r(null), ms));

const textError = (message: string, status: number) =>
  Response.json({ error: message }, { status });

export async function POST(request: Request) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    console.error("[chat] OPENROUTER_API_KEY is not set");
    return textError(`${assistant.name} isn't configured yet.`, 500);
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return textError("You've sent a lot of messages. Please try again in a few minutes.", 429);
  }

  let body: unknown = null;
  try {
    body = await request.json();
  } catch {
    body = null;
  }
  const messages = parseMessages(body);
  if (!messages) return textError("Invalid request.", 400);

  // Analytics: record this question once the response has finished (never blocks the chat).
  const question = messages[messages.length - 1].content;
  const meta = parseMeta(body, question);
  const startedAt = Date.now();
  let settle!: (o: Outcome) => void;
  const outcome = new Promise<Outcome>((resolve) => (settle = resolve));
  let settled = false;
  const finish = (o: Partial<Outcome> & { status: number }) => {
    if (settled) return;
    settled = true;
    settle({
      answer: "", error: null, ttftMs: null, latencyMs: null,
      promptTokens: null, completionTokens: null, finishReason: null, ...o,
    });
  };
  after(async () => {
    const o = await Promise.race([outcome, sleep(120_000)]);
    if (o) await logTurn({ ...meta, ...o, question, model: MODEL, ip });
  });

  let upstream: Response;
  try {
    upstream = await fetch(OPENROUTER_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: MODEL,
        stream: true,
        max_tokens: 1500,
        temperature: 0.4,
        // Muse Ember is a reasoning model: keep thinking short and out of the reply.
        reasoning: { effort: "low", exclude: true },
        usage: { include: true }, // token counts arrive in the final chunk
        messages: [{ role: "system", content: buildSystemPrompt() }, ...messages],
      }),
      signal: request.signal,
    });
  } catch (err) {
    if (request.signal.aborted) {
      finish({ status: 499, error: "visitor left before the answer started" });
      return new Response(null, { status: 499 });
    }
    console.error("[chat] network error", err);
    finish({ status: 502, error: "network error" });
    return textError("Couldn't reach the AI service. Please try again.", 502);
  }

  if (!upstream.ok || !upstream.body) {
    const detail = await upstream.text().catch(() => "");
    console.error(`[chat] OpenRouter ${upstream.status}: ${detail.slice(0, 300)}`);
    const status = upstream.status === 429 ? 429 : 502;
    finish({ status, error: `OpenRouter ${upstream.status}: ${detail.slice(0, 200)}` });
    return textError(
      status === 429
        ? "The AI service is busy right now. Please try again in a moment."
        : `${assistant.name} is unavailable right now. Please try again.`,
      status,
    );
  }

  // Convert OpenRouter's SSE stream into a plain-text stream of answer tokens.
  const reader = upstream.body.getReader();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = "";
  let open = true; // whether the visitor's stream is still open
  let sawDone = false;
  let answer = "";
  let streamError: string | null = null;
  let ttftMs: number | null = null;
  let latencyMs: number | null = null;
  let finishReason: string | null = null;
  let usage: { prompt_tokens?: number; completion_tokens?: number } | null = null;

  // Parse buffered SSE lines. Returns true once the answer itself is complete.
  const processLines = (emit: (text: string) => void): boolean => {
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    let complete = false;
    for (const line of lines) {
      if (!line.startsWith("data: ")) continue; // skip comments like ": OPENROUTER PROCESSING"
      const data = line.slice(6).trim();
      if (data === "[DONE]") {
        sawDone = true;
        complete = true;
        continue;
      }
      try {
        const json = JSON.parse(data);
        if (json.usage) usage = json.usage;
        if (json.error) {
          console.error("[chat] stream error", json.error);
          streamError = String(json.error.message ?? "stream error").slice(0, 200);
          emit("\n\n(Sorry, something went wrong mid-answer. Please try again.)");
          complete = true;
          continue;
        }
        const choice = json.choices?.[0];
        const delta: unknown = choice?.delta?.content;
        if (typeof delta === "string" && delta) {
          ttftMs ??= Date.now() - startedAt;
          answer += delta;
          emit(delta);
        }
        if (choice?.finish_reason) {
          finishReason = choice.finish_reason;
          latencyMs = Date.now() - startedAt;
          complete = true;
        }
      } catch {
        // ignore partial or non-JSON lines
      }
    }
    return complete;
  };

  // After the visitor has the full answer, read a little further for the usage chunk, then log.
  const wrapUp = async (status: number) => {
    const deadline = Date.now() + 2000;
    while (status === 200 && !sawDone && !usage && Date.now() < deadline) {
      const r = await Promise.race([reader.read(), sleep(deadline - Date.now())]).catch(() => null);
      if (!r || r.done) break;
      buffer += decoder.decode(r.value, { stream: true });
      processLines(() => {});
    }
    reader.cancel().catch(() => {});
    const u = usage as { prompt_tokens?: number; completion_tokens?: number } | null;
    finish({
      status,
      answer,
      error: streamError,
      ttftMs,
      latencyMs: latencyMs ?? Date.now() - startedAt,
      promptTokens: u?.prompt_tokens ?? null,
      completionTokens: u?.completion_tokens ?? null,
      finishReason,
    });
  };

  const stream = new ReadableStream<Uint8Array>({
    async pull(controller) {
      let complete = false;
      let failed = false;
      try {
        // Keep reading until we have something to emit or the answer is complete.
        while (true) {
          const { done, value } = await reader.read();
          if (done) {
            complete = true;
            break;
          }
          buffer += decoder.decode(value, { stream: true });
          let emitted = false;
          complete = processLines((text) => {
            controller.enqueue(encoder.encode(text));
            emitted = true;
          });
          if (complete || emitted) break;
        }
      } catch (err) {
        if (!request.signal.aborted) console.error("[chat] stream read failed", err);
        complete = true;
        failed = true;
      }
      if (complete && open) {
        open = false;
        controller.close();
        const status = request.signal.aborted ? 499 : failed || streamError ? 502 : 200;
        void wrapUp(status);
      }
    },
    cancel() {
      // The visitor closed the chat or left mid-answer.
      open = false;
      reader.cancel().catch(() => {});
      finish({ status: 499, answer, ttftMs, latencyMs: Date.now() - startedAt, finishReason });
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Accel-Buffering": "no",
    },
  });
}
