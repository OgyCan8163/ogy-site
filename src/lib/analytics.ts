import { createHash } from "node:crypto";
import { sql } from "@/lib/db";

export type ChatTurn = {
  conversationId: string | null;
  turnIndex: number | null;
  source: "suggestion" | "typed";
  page: string | null;
  question: string;
  answer: string;
  status: number;
  error: string | null;
  model: string;
  ttftMs: number | null;
  latencyMs: number | null;
  promptTokens: number | null;
  completionTokens: number | null;
  finishReason: string | null;
  ip: string;
};

// Keyword rules, checked in order; the first match wins. Cheap and deterministic,
// so tagging never costs an extra AI call.
const TOPICS: [string, RegExp][] = [
  ["About Nellie", /\b(nellie|dog|golden|retriever|puppy)\b/i],
  ["Career & availability", /\b(hire|hiring|available|availability|looking for|open to|job|role|roles|salary|rates?|relocat\w*|remote|start date|left|leave|leaving|why did)\b/i],
  ["AI & LLMs", /\b(ai|llms?|gpt|genai|olli|assistant|chatbot|machine learning|ml|models?|anomal\w*)\b/i],
  ["Data platforms & cost", /\b(snowflake|databricks|spark|pyspark|airflow|etl|pipelines?|warehouse|cost|spend|platforms?|dbt|sql|data engineering)\b|\$/i],
  ["Analytics & BI", /\b(looker|lookml|dashboards?|bi|metrics?|reporting|reports?|migration|analytics)\b/i],
  ["Ad tech", /\b(ads?|ad tech|adtech|advertising|freewheel|programmatic|ssp|dsp|pacing|bid|bidding|ad sales|cpm|ecpm)\b/i],
  ["Experimentation", /\b(a\/b|ab test\w*|experiment\w*|causal|attribution|forecast\w*|measurement)\b/i],
  ["Experience & background", /\b(experience|warner|wbd|3q|eat club|maximus|career|background|education|school|degree|college|certif\w*|journey|worked|work history)\b/i],
  ["Skills & stack", /\b(stack|skills?|tools?|languages?|python|scala|tech)\b/i],
];

export function classifyTopic(question: string): string {
  for (const [topic, re] of TOPICS) if (re.test(question)) return topic;
  return "Other";
}

// Nellie is told to say when she doesn't know and point people to Ogy.
const DEFERRED = /\b(doesn'?t|don'?t|does not|do not) know\b|\bnot sure\b|\bisn'?t (covered|in the brief)\b|\breach (out to )?ogy\b|\bbest discussed with\b|\bhappy to talk about (it|that) directly\b/i;

export function isDeferred(answer: string): boolean {
  return DEFERRED.test(answer);
}

// Salted hash: lets the dashboard count unique visitors without storing IP addresses.
function hashVisitor(ip: string): string {
  const salt = process.env.ANALYTICS_SALT || process.env.DATABASE_URL || "";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);
}

const RETENTION_DAYS = 365;

/** Best-effort: analytics must never break or slow down the chat. */
export async function logTurn(t: ChatTurn): Promise<void> {
  if (!sql) return;
  try {
    await sql`
      insert into chat_turns (
        conversation_id, turn_index, source, page, question, answer, topic, deferred,
        status, error, model, ttft_ms, latency_ms, prompt_tokens, completion_tokens,
        finish_reason, visitor_hash
      ) values (
        ${t.conversationId}, ${t.turnIndex}, ${t.source}, ${t.page}, ${t.question},
        ${t.answer || null}, ${classifyTopic(t.question)},
        ${t.status === 200 && isDeferred(t.answer)}, ${t.status}, ${t.error}, ${t.model},
        ${t.ttftMs}, ${t.latencyMs}, ${t.promptTokens}, ${t.completionTokens},
        ${t.finishReason}, ${hashVisitor(t.ip)}
      )`;
    // Retention: occasionally delete rows older than a year (no cron job needed).
    if (Math.random() < 0.02) {
      await sql`delete from chat_turns where created_at < now() - make_interval(days => ${RETENTION_DAYS})`;
    }
  } catch (err) {
    console.error("[analytics] failed to log chat turn", err);
  }
}
