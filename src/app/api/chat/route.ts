import { buildSystemPrompt } from "@/lib/twin";
import { assistant } from "@/lib/content";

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

  let messages: ChatMessage[] | null = null;
  try {
    messages = parseMessages(await request.json());
  } catch {
    messages = null;
  }
  if (!messages) return textError("Invalid request.", 400);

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
        messages: [{ role: "system", content: buildSystemPrompt() }, ...messages],
      }),
      signal: request.signal,
    });
  } catch (err) {
    console.error("[chat] network error", err);
    return textError("Couldn't reach the AI service. Please try again.", 502);
  }

  if (!upstream.ok || !upstream.body) {
    const detail = await upstream.text().catch(() => "");
    console.error(`[chat] OpenRouter ${upstream.status}: ${detail.slice(0, 300)}`);
    const status = upstream.status === 429 ? 429 : 502;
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

  const stream = new ReadableStream<Uint8Array>({
    async pull(controller) {
      let finished = false;
      try {
        // Keep reading until we have something to emit or the answer is complete.
        while (true) {
          const { done, value } = await reader.read();
          if (done) {
            finished = true;
            break;
          }
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";
          let emitted = false;
          for (const line of lines) {
            if (!line.startsWith("data: ")) continue; // skip comments like ": OPENROUTER PROCESSING"
            const data = line.slice(6).trim();
            if (data === "[DONE]") {
              finished = true;
              break;
            }
            try {
              const json = JSON.parse(data);
              if (json.error) {
                console.error("[chat] stream error", json.error);
                controller.enqueue(encoder.encode("\n\n(Sorry, something went wrong mid-answer. Please try again.)"));
                finished = true;
                break;
              }
              const choice = json.choices?.[0];
              const delta: unknown = choice?.delta?.content;
              if (typeof delta === "string" && delta) {
                controller.enqueue(encoder.encode(delta));
                emitted = true;
              }
              if (choice?.finish_reason) finished = true;
            } catch {
              // ignore partial or non-JSON lines
            }
          }
          if (finished || emitted) break;
        }
      } catch (err) {
        console.error("[chat] stream read failed", err);
        finished = true;
      }
      if (finished) {
        controller.close();
        reader.cancel().catch(() => {});
      }
    },
    cancel() {
      reader.cancel().catch(() => {});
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
