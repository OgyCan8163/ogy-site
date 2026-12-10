import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Sections";
import { AutoRefresh } from "@/components/AutoRefresh";
import { AskNellieButton } from "@/components/AskNellieButton";
import { assistant, profile } from "@/lib/content";
import { getNellieStats, type NellieStats } from "@/lib/stats";

export const metadata: Metadata = {
  title: `${assistant.name} analytics | ${profile.name}`,
  description: `Live, anonymous stats on what visitors ask ${assistant.name}, the AI chat assistant on ${profile.firstName}'s site.`,
};

const wrap = "mx-auto max-w-6xl px-6 lg:px-10";
const label = "text-sm text-muted";

const fmt = (v: number) => v.toLocaleString("en-US");
const pct = (part: number, whole: number) => (whole > 0 ? `${Math.round((part / whole) * 100)}%` : "–");
const secs = (ms: number | null) => (ms == null ? "–" : `${(ms / 1000).toFixed(1)} s`);
const shortDay = (day: string) =>
  new Date(`${day}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const nyTime = (iso: string) =>
  new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "America/New_York",
  });

function SectionLabel({ code, children }: { code: string; children: React.ReactNode }) {
  return (
    <h2 className="font-serif text-2xl tracking-tight" data-section={code}>
      {children}
    </h2>
  );
}

function Kpis({ s }: { s: NellieStats }) {
  const items = [
    { value: fmt(s.totals.questions), label: "Questions asked" },
    { value: fmt(s.totals.conversations), label: "Conversations" },
    { value: fmt(s.totals.visitors), label: "Unique visitors" },
    { value: fmt(s.totals.last7Days), label: "Last 7 days" },
  ];
  return (
    <dl className={`${wrap} grid grid-cols-2 gap-3 lg:grid-cols-4`}>
      {items.map((m) => (
        <div key={m.label} className="flex flex-col-reverse rounded-3xl bg-sage/70 p-6">
          <dt className={`mt-3 ${label}`}>{m.label}</dt>
          <dd className="font-serif text-[clamp(2.2rem,4.5vw,3.5rem)] leading-none tracking-tight">
            {m.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function DailyChart({ daily }: { daily: NellieStats["daily"] }) {
  const max = Math.max(1, ...daily.map((d) => d.n));
  const total = daily.reduce((a, d) => a + d.n, 0);
  const peak = daily.reduce((a, d) => (d.n > a.n ? d : a), daily[0]);
  return (
    <figure>
      <div
        role="img"
        aria-label={`Questions per day over the last 30 days: ${total} in total${
          peak && peak.n > 0 ? `, peaking at ${peak.n} on ${shortDay(peak.day)}` : ""
        }.`}
        className="flex h-48 items-end gap-[3px] border-b border-line-strong"
      >
        {daily.map((d) => (
          <div
            key={d.day}
            title={`${shortDay(d.day)}: ${d.n} question${d.n === 1 ? "" : "s"}`}
            className="group relative flex h-full flex-1 items-end"
          >
            <div
              className={`w-full rounded-t-md transition-colors ${d.n > 0 ? "bg-acid/70 group-hover:bg-acid" : "bg-line"}`}
              style={{ height: d.n > 0 ? `${Math.max(4, (d.n / max) * 100)}%` : "2px" }}
            />
          </div>
        ))}
      </div>
      <figcaption className="mt-3 flex justify-between text-xs text-dim">
        <span>{daily[0] && shortDay(daily[0].day)}</span>
        <span>Peak {max > 1 || total > 0 ? `${peak.n}/day` : "–"}</span>
        <span>Today</span>
      </figcaption>
    </figure>
  );
}

function BarList({ rows }: { rows: { name: string; n: number }[] }) {
  const max = Math.max(1, ...rows.map((r) => r.n));
  const total = rows.reduce((a, r) => a + r.n, 0);
  return (
    <ul className="divide-y divide-line border-y border-line">
      {rows.map((r) => (
        <li key={r.name} className="grid grid-cols-[minmax(0,11rem)_1fr_auto] items-center gap-4 py-3.5 text-sm sm:grid-cols-[14rem_1fr_6rem]">
          <span className="truncate text-fg/90">{r.name}</span>
          <span className="h-2 overflow-hidden rounded-full bg-line" aria-hidden>
            <span className="block h-full rounded-full bg-acid/70" style={{ width: `${(r.n / max) * 100}%` }} />
          </span>
          <span className="text-right text-xs tabular-nums text-muted">
            {fmt(r.n)} <span className="text-dim">· {pct(r.n, total)}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function Split({ suggestion, typed }: { suggestion: number; typed: number }) {
  const total = suggestion + typed;
  const share = total > 0 ? (suggestion / total) * 100 : 0;
  return (
    <div>
      <div className="flex h-3 overflow-hidden rounded-full bg-line" role="img" aria-label={`${pct(suggestion, total)} from suggestion buttons, ${pct(typed, total)} typed`}>
        <span className="bg-acid" style={{ width: `${share}%` }} />
        <span className="bg-fg/25" style={{ width: `${100 - share}%` }} />
      </div>
      <div className="mt-3 flex justify-between text-sm">
        <span className="text-acid">Suggestion buttons · {pct(suggestion, total)}</span>
        <span className="text-muted">Typed · {pct(typed, total)}</span>
      </div>
    </div>
  );
}

function Stat({ value, children }: { value: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line pt-5">
      <p className="font-serif text-3xl tracking-tight">{value}</p>
      <p className={`mt-2 ${label}`}>{children}</p>
    </div>
  );
}

function Dashboard({ s }: { s: NellieStats }) {
  const t = s.totals;
  const typed = t.questions - t.fromSuggestions;
  return (
    <>
      <Kpis s={s} />

      <section className="py-20 sm:py-24">
        <div className={`${wrap} grid gap-x-14 gap-y-20 lg:grid-cols-12`}>
          <div className="lg:col-span-3">
            <SectionLabel code="A">Activity</SectionLabel>
            <p className="mt-4 text-sm leading-relaxed text-muted">Questions per day, last 30 days (New York time).</p>
          </div>
          <div className="lg:col-span-9">
            <DailyChart daily={s.daily} />
          </div>

          <div className="lg:col-span-3">
            <SectionLabel code="B">Topics</SectionLabel>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              What people ask about, grouped by keyword rules. Individual questions are never shown.
            </p>
          </div>
          <div className="lg:col-span-9">
            <BarList rows={s.topics.map((r) => ({ name: r.topic, n: r.n }))} />
          </div>

          <div className="lg:col-span-3">
            <SectionLabel code="C">How people ask</SectionLabel>
          </div>
          <div className="grid gap-10 lg:col-span-9">
            <Split suggestion={t.fromSuggestions} typed={typed} />
            <div className="grid gap-6 sm:grid-cols-3">
              <Stat value={t.avgTurns == null ? "–" : t.avgTurns.toFixed(1)}>Questions per conversation</Stat>
              <Stat value={pct(t.answered - t.deferred, t.answered)}>Answered from the career brief</Stat>
              <Stat value={pct(t.deferred, t.answered)}>Sent to {profile.firstName} directly</Stat>
            </div>
            {s.suggestions.length > 0 && (
              <div>
                <p className={label}>Most-clicked suggestions</p>
                <div className="mt-4">
                  <BarList rows={s.suggestions.map((r) => ({ name: r.question, n: r.n }))} />
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-3">
            <SectionLabel code="D">Speed &amp; reliability</SectionLabel>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {assistant.name} runs on a free AI model, so it is sometimes busy. That is tracked honestly here.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-4">
            <Stat value={secs(t.p50TtftMs)}>Median time to first word</Stat>
            <Stat value={secs(t.p50LatencyMs)}>Median full answer</Stat>
            <Stat value={secs(t.p95LatencyMs)}>Slowest 5% of answers</Stat>
            <Stat value={pct(t.failed, t.answered + t.failed)}>AI busy or errored</Stat>
          </div>
        </div>
      </section>
    </>
  );
}

function EmptyState({ title, body, cta }: { title: string; body: string; cta?: boolean }) {
  return (
    <section className="py-12">
      <div className={`${wrap}`}>
        <div className="max-w-3xl rounded-3xl bg-sage/70 p-8 sm:p-10">
          <p className="font-serif text-3xl tracking-tight">{title}</p>
          <p className="mt-4 text-lg leading-relaxed text-muted">{body}</p>
          {cta && (
            <div className="mt-8">
              <AskNellieButton label={`Ask ${assistant.name} the first question`} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default async function NelliePage() {
  const stats = await getNellieStats();

  return (
    <>
      <Nav />
      <AutoRefresh seconds={60} />
      <main>
        <section className="relative overflow-hidden pt-28 sm:pt-32">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-40 -top-40 -z-10 size-[520px] rounded-full bg-sage opacity-70 blur-3xl"
          />
          <div className={wrap}>
            <div className={`flex flex-wrap items-center justify-between gap-4 ${label}`}>
              <Link href="/" className="rounded-full border border-line-strong px-4 py-1.5 transition-colors hover:bg-sage">
                ← Home
              </Link>
              {stats && (
                <span className="flex items-center gap-2.5">
                  <span className="size-1.5 rounded-full bg-acid animate-pulse-dot" />
                  Live · updated {nyTime(stats.generatedAt)} ET
                </span>
              )}
            </div>
            <div className="py-14 lg:py-20">
              <p className="text-sm font-medium text-acid">{assistant.name} analytics</p>
              <h1 className="mt-4 max-w-4xl font-serif text-[clamp(2.8rem,6.5vw,5rem)] leading-[1.04] tracking-tight">
                What people ask <em className="italic text-acid">{assistant.name}.</em>
              </h1>
              <p className="mt-6 max-w-2xl text-xl leading-relaxed text-fg/80">
                Live, anonymous stats from the AI chat on this site, refreshed every minute.
                {stats?.firstAt && <> Tracking since {nyTime(stats.firstAt).split(",")[0]}.</>}
              </p>
            </div>
          </div>
        </section>

        {!stats ? (
          <EmptyState title="Stats are taking a nap." body="The analytics database isn't reachable right now. Please check back in a minute." />
        ) : stats.totals.questions === 0 ? (
          <EmptyState
            title="No questions yet."
            body={`This page fills in as visitors chat with ${assistant.name}. Be the first: the chat button is in the bottom-right corner.`}
            cta
          />
        ) : (
          <Dashboard s={stats} />
        )}

        <section className="py-16">
          <div className={`${wrap} grid gap-6 text-sm leading-relaxed text-muted sm:grid-cols-3`}>
            <p>
              <span className="text-fg">Anonymous.</span> Visitors are counted with a salted hash, never an IP address. The
              questions themselves are not published.
            </p>
            <p>
              <span className="text-fg">Kept for 12 months,</span> then deleted. Topics come from simple keyword rules, so a few
              questions land in &ldquo;Other&rdquo;.
            </p>
            <p>
              <span className="text-fg">How it works:</span> Next.js, Postgres on Neon and a cached SQL rollup.{" "}
              <a href="https://github.com/OgyCan8163/ogy-site" className="underline underline-offset-2 hover:text-acid">
                Source on GitHub
              </a>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
