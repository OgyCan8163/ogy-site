import { cacheLife } from "next/cache";
import { sql } from "@/lib/db";

export type NellieStats = {
  generatedAt: string;
  firstAt: string | null;
  totals: {
    questions: number;
    conversations: number;
    visitors: number;
    last7Days: number;
    answered: number;
    deferred: number;
    failed: number;
    fromSuggestions: number;
    avgTurns: number | null;
    p50TtftMs: number | null;
    p50LatencyMs: number | null;
    p95LatencyMs: number | null;
  };
  daily: { day: string; n: number }[]; // last 30 days, New York time
  topics: { topic: string; n: number }[];
  suggestions: { question: string; n: number }[];
};

const n = (v: unknown) => (v == null ? null : Number(v));

/**
 * Aggregates for the public /nellie page. Cached and refreshed about once a minute,
 * so traffic to the page never hits the database directly. Returns only counts,
 * never raw questions, except suggestion buttons (our own wording).
 */
export async function getNellieStats(): Promise<NellieStats | null> {
  "use cache";
  cacheLife("minutes");
  if (!sql) return null;
  try {
    const [totalsRows, daily, topics, suggestions] = await Promise.all([
      sql`
        select
          count(*)::int                                                     as questions,
          count(distinct conversation_id)::int                              as conversations,
          count(distinct visitor_hash)::int                                 as visitors,
          count(*) filter (where created_at > now() - interval '7 days')::int as last_7_days,
          count(*) filter (where status = 200)::int                         as answered,
          count(*) filter (where status = 200 and deferred)::int            as deferred,
          count(*) filter (where status in (429, 502))::int                 as failed,
          count(*) filter (where source = 'suggestion')::int                as from_suggestions,
          round(count(conversation_id)::numeric / nullif(count(distinct conversation_id), 0), 1) as avg_turns,
          percentile_cont(0.5) within group (order by ttft_ms) filter (where status = 200)     as p50_ttft,
          percentile_cont(0.5) within group (order by latency_ms) filter (where status = 200)  as p50_latency,
          percentile_cont(0.95) within group (order by latency_ms) filter (where status = 200) as p95_latency,
          min(created_at)                                                   as first_at
        from chat_turns`,
      sql`
        with days as (
          select generate_series(
            (now() at time zone 'America/New_York')::date - 29,
            (now() at time zone 'America/New_York')::date,
            interval '1 day'
          )::date as day
        )
        select to_char(d.day, 'YYYY-MM-DD') as day, count(t.id)::int as n
        from days d
        left join chat_turns t on (t.created_at at time zone 'America/New_York')::date = d.day
        group by d.day
        order by d.day`,
      sql`select topic, count(*)::int as n from chat_turns group by topic order by n desc, topic`,
      sql`
        select question, count(*)::int as n from chat_turns
        where source = 'suggestion'
        group by question order by n desc limit 4`,
    ]);
    const t = totalsRows[0];
    return {
      generatedAt: new Date().toISOString(),
      firstAt: t.first_at ? new Date(t.first_at).toISOString() : null,
      totals: {
        questions: t.questions,
        conversations: t.conversations,
        visitors: t.visitors,
        last7Days: t.last_7_days,
        answered: t.answered,
        deferred: t.deferred,
        failed: t.failed,
        fromSuggestions: t.from_suggestions,
        avgTurns: n(t.avg_turns),
        p50TtftMs: n(t.p50_ttft),
        p50LatencyMs: n(t.p50_latency),
        p95LatencyMs: n(t.p95_latency),
      },
      daily: daily.map((r) => ({ day: r.day, n: r.n })),
      topics: topics.map((r) => ({ topic: r.topic, n: r.n })),
      suggestions: suggestions.map((r) => ({ question: r.question, n: r.n })),
    };
  } catch (err) {
    console.error("[stats] query failed", err);
    return null;
  }
}
