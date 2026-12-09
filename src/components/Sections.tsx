import {
  about,
  assistant,
  certifications,
  education,
  journey,
  languages,
  marquee,
  origins,
  profile,
  projects,
  stack,
  stats,
} from "@/lib/content";
import Link from "next/link";
import { CountUp, TimelineRail } from "./Motion";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const wrap = "mx-auto max-w-7xl px-6 lg:px-10";

/** Highlights numbers (e.g. ~$900K, 55%, 90 → 40, 10,056, 150+) in acid. */
export function Emphasize({ text }: { text: string }) {
  const re = /(~?\$?\d[\d,.]*(?:\s?→\s?\d+)?\s?(?:%|K\b|\+|×)?)/g;
  return (
    <>
      {text.split(re).map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="font-medium text-acid">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function Ticker() {
  const items = [...marquee, ...marquee];
  return (
    <div className="relative overflow-hidden border-b border-line bg-ink-2 py-5" aria-hidden>
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {items.map((m, i) => (
          <span key={i} className="flex items-center gap-10 font-mono text-sm uppercase tracking-[0.2em] text-muted">
            {m}
            <span className="text-acid">✦</span>
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink-2 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink-2 to-transparent" />
    </div>
  );
}

export function Stats() {
  return (
    <section className="border-b border-line" aria-label="At a glance">
      <div className={`${wrap} grid grid-cols-2 lg:grid-cols-4`}>
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 90}
            className={`group py-10 pr-6 sm:py-14 ${i % 2 === 1 ? "pl-6 border-l border-line" : ""} ${
              i >= 2 ? "border-t border-line lg:border-t-0" : ""
            } ${i === 2 ? "lg:border-l lg:pl-6" : ""}`}
          >
            <div className="text-[clamp(3rem,6vw,5rem)] font-semibold leading-none tracking-[-0.06em] transition-colors group-hover:text-acid">
              <CountUp value={s.value} />
            </div>
            <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{s.label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="border-b border-line py-24 sm:py-32">
      <div className={wrap}>
        <SectionHeading
          index="01"
          kicker="About"
          title="Data is only valuable when people"
          accent="trust it."
        />

        <div className="grid gap-12 pt-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6 lg:col-start-4">
            <p className="text-2xl leading-snug tracking-tight text-fg sm:text-[1.7rem]">{about.lead}</p>
            {about.body.map((p) => (
              <p key={p.slice(0, 20)} className="mt-6 text-base leading-relaxed text-muted">
                {p}
              </p>
            ))}
          </Reveal>
          <Reveal delay={120} className="lg:col-span-3">
            <div className="border-l border-line pl-6 font-mono text-xs uppercase leading-loose tracking-[0.16em] text-muted">
              <p className="text-dim">Languages</p>
              <p className="mt-1 text-fg">{languages.join(" / ")}</p>
              <p className="mt-6 text-dim">Education</p>
              <p className="mt-1 text-fg">{education.school}</p>
              <p className="text-fg">{education.degree}</p>
              <p className="mt-6 text-dim">Based in</p>
              <p className="mt-1 text-fg">{profile.location}</p>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 grid border-t border-line md:grid-cols-3">
          {about.pillars.map((p, i) => (
            <Reveal
              key={p.code}
              delay={i * 110}
              className={`group relative py-10 md:px-8 md:py-12 ${i > 0 ? "border-t border-line md:border-l md:border-t-0" : "md:pl-0"}`}
            >
              <span className="absolute left-0 top-0 h-px w-0 bg-acid transition-all duration-700 group-hover:w-full" />
              <p className="font-mono text-xs text-acid">{p.code}</p>
              <h3 className="mt-8 text-2xl font-medium tracking-tight">{p.title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section id="stack" className="border-b border-line bg-ink-2 py-24 sm:py-32">
      <div className={wrap}>
        <SectionHeading
          index="02"
          kicker="Capabilities"
          title="The modern data"
          accent="stack."
          aside="From raw events to executive decisions. The tools and practices I use to build analytics that hold up at enterprise scale."
        />
        <div className="grid gap-px border border-line bg-line mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((g, i) => (
            <Reveal key={g.group} delay={i * 90} className="group bg-ink-2 p-7 transition-colors hover:bg-ink-3">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{g.group}</p>
                <span className="font-mono text-[11px] text-dim transition-colors group-hover:text-acid">
                  {String(g.items.length).padStart(2, "0")}
                </span>
              </div>
              <ul className="mt-10 space-y-3">
                {g.items.map((it) => (
                  <li key={it} className="flex items-center gap-3 text-lg tracking-tight">
                    <span className="h-px w-3 bg-line-strong transition-all group-hover:w-5 group-hover:bg-acid" />
                    {it}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Journey() {
  return (
    <section id="journey" className="border-b border-line py-24 sm:py-32">
      <div className={wrap}>
        <SectionHeading
          index="03"
          kicker="Career journey"
          title="From the dish pit to the"
          accent="data platform."
          aside="Every role taught something. The through-line: curiosity, rigor and a bias for building things that work."
        />

        <ol className="relative mt-6 lg:pl-12">
          <TimelineRail />
          {journey.map((r, i) => (
            <Reveal as="li" key={r.company} delay={i * 60} className="group relative grid gap-6 border-b border-line py-10 lg:grid-cols-12 lg:gap-8">
              <span
                aria-hidden
                className={`absolute -left-12 top-[2.85rem] hidden size-2.5 -translate-x-1/2 border transition-colors lg:block ${
                  r.current ? "border-acid bg-acid" : "border-line-strong bg-ink group-hover:border-acid group-hover:bg-acid"
                }`}
              />
              <div className="lg:col-span-3">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                  {r.start} — <span className={r.current ? "text-acid" : ""}>{r.end}</span>
                </p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-dim">{r.duration}</p>
              </div>
              <div className="lg:col-span-9">
                <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
                  <div>
                    <h3 className="text-3xl font-semibold tracking-[-0.035em] transition-colors group-hover:text-acid sm:text-4xl">
                      {r.company}
                    </h3>
                    <p className="mt-2 text-lg text-fg/80">
                      {r.title}
                      {r.current && (
                        <span className="ml-3 inline-flex translate-y-[-2px] items-center gap-1.5 border border-acid/40 bg-acid-dim px-2 py-0.5 align-middle font-mono text-[10px] uppercase tracking-[0.16em] text-acid">
                          <span className="size-1 rounded-full bg-acid animate-pulse-dot" />
                          Now
                        </span>
                      )}
                    </p>
                  </div>
                  {r.location && (
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">{r.location}</p>
                  )}
                </div>
                <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-muted">{r.summary}</p>
                {r.highlights && (
                  <ul className="mt-7 divide-y divide-line border-y border-line">
                    {r.highlights.map((h, j) => (
                      <li key={j} className="grid grid-cols-[2.5rem_1fr] gap-2 py-3.5 text-[15px] leading-relaxed text-fg/85">
                        <span className="pt-0.5 font-mono text-[11px] text-dim">{String(j + 1).padStart(2, "0")}</span>
                        <span>
                          <Emphasize text={h} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                <ul className="mt-6 flex flex-wrap gap-2">
                  {r.tags.map((t) => (
                    <li key={t} className="border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>

        {/* education + origins */}
        <div className="mt-16 grid gap-px border border-line bg-line lg:grid-cols-12">
          <Reveal className="bg-ink p-8 lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-acid">Foundation</p>
            <h3 className="mt-6 text-3xl font-semibold tracking-[-0.035em]">{education.school}</h3>
            <p className="mt-2 text-lg text-fg/80">{education.degree}</p>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-dim">{education.years}</p>
          </Reveal>
          <Reveal delay={100} className="bg-ink p-8 lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Origin story · Where the work ethic came from</p>
            <ul className="mt-6 divide-y divide-line">
              {origins.map((o) => (
                <li key={o.company} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3">
                  <span className="text-fg/90">
                    {o.title} <span className="text-dim">·</span> <span className="text-muted">{o.company}</span>
                  </span>
                  <span className="font-mono text-xs text-dim">{o.years}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Credentials() {
  return (
    <section className="border-b border-line bg-ink-2 py-20" aria-label="Certifications">
      <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
        <Reveal className="lg:col-span-3">
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
            <span className="text-acid">[04]</span>
            Certifications
          </p>
        </Reveal>
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:col-span-9">
          {certifications.map((c, i) => (
            <Reveal key={c.name} delay={i * 70} className="group flex items-start justify-between gap-6 bg-ink-2 p-6 transition-colors hover:bg-ink-3">
              <div>
                <p className="text-base font-medium leading-snug tracking-tight">{c.name}</p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-dim">{c.issuer}</p>
              </div>
              <span className="mt-1 font-mono text-xs text-dim transition-colors group-hover:text-acid">✓</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" className="border-b border-line py-24 sm:py-32">
      <div className={wrap}>
        <SectionHeading
          index="05"
          kicker="Selected work"
          title="Shipped to production,"
          accent="at scale."
          aside="Case studies from the ad tech and data platform work behind the numbers. Pick one to read the full story."
        />
        <div className="mt-14 grid gap-px border border-line bg-line md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 100}>
              <Link
                href={`/work/${p.slug}`}
                className="group relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden bg-ink p-8 transition-colors hover:bg-ink-3"
              >
                <div className="bg-grid pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-60" />
                <div className="relative flex items-start justify-between gap-6">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                    {String(i + 1).padStart(2, "0")} / {p.category}
                  </span>
                  <span className="border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-dim transition-colors group-hover:border-acid/50 group-hover:text-acid">
                    Case study →
                  </span>
                </div>
                <div className="relative mt-12">
                  <h3 className="text-3xl font-semibold tracking-[-0.035em] transition-colors group-hover:text-acid sm:text-4xl">
                    {p.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{p.summary}</p>
                  <dl className="mt-8 grid grid-cols-2 gap-px border-t border-line pt-5">
                    {p.metrics.slice(0, 2).map((m) => (
                      <div key={m.label}>
                        <dt className="sr-only">{m.label}</dt>
                        <dd className="text-3xl font-semibold tracking-[-0.04em] text-fg">{m.value}</dd>
                        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-dim">{m.label}</p>
                      </div>
                    ))}
                  </dl>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="relative isolate overflow-hidden py-28 sm:py-40">
      <div className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_bottom,black_20%,transparent_70%)]" />
      <div className={wrap}>
        <Reveal>
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
            <span className="text-acid">[06]</span>
            Contact
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-10 text-[clamp(3rem,9vw,8.5rem)] font-semibold leading-[0.88] tracking-[-0.055em]">
            Let&apos;s build
            <br />
            something <em className="font-serif font-normal italic tracking-[-0.02em] text-acid">intelligent.</em>
          </h2>
        </Reveal>
        <Reveal delay={160} className="mt-14 flex flex-col gap-px border border-line bg-line sm:flex-row">
          <a
            href={`mailto:${profile.email}`}
            className="group flex flex-1 items-center justify-between gap-6 bg-ink p-7 transition-colors hover:bg-acid hover:text-on-acid"
          >
            <span>
              <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-muted group-hover:text-on-acid/60">Email</span>
              <span className="mt-2 block text-xl tracking-tight sm:text-2xl">{profile.email}</span>
            </span>
            <span className="text-2xl transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-1 items-center justify-between gap-6 bg-ink p-7 transition-colors hover:bg-acid hover:text-on-acid"
          >
            <span>
              <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-muted group-hover:text-on-acid/60">LinkedIn</span>
              <span className="mt-2 block text-xl tracking-tight sm:text-2xl">in/ocangoz</span>
            </span>
            <span className="text-2xl transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className={`${wrap} flex flex-col gap-4 py-8 font-mono text-[11px] uppercase tracking-[0.18em] text-dim sm:flex-row sm:items-center sm:justify-between`}>
        <span>
          © 2026 {profile.name} <span className="text-acid">/</span> All rights reserved
        </span>
        <span>
          Built with Next.js · {profile.location} ·{" "}
          <Link href="/nellie" className="transition-colors hover:text-acid">
            {assistant.name} stats
          </Link>
        </span>
        <a href="#top" className="transition-colors hover:text-acid">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
