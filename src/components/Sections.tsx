import {
  about,
  assistant,
  certifications,
  education,
  journey,
  languages,
  origins,
  profile,
  projects,
  stack,
  stats,
} from "@/lib/content";
import Link from "next/link";
import { CountUp } from "./Motion";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const wrap = "mx-auto max-w-6xl px-6 lg:px-10";

/** Highlights numbers (e.g. 10,000+, 0.0001%, 90 → 40, 150+) in sage. */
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

export function Stats() {
  return (
    <section aria-label="At a glance" className="pt-6">
      <div className={`${wrap} grid grid-cols-2 gap-3 lg:grid-cols-4`}>
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 90} className="rounded-3xl bg-sage/70 p-6 sm:p-7">
            <div className="font-serif text-[clamp(2.4rem,5vw,3.5rem)] leading-none tracking-tight">
              <CountUp value={s.value} />
            </div>
            <div className="mt-3 text-sm leading-snug text-muted">{s.label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="py-24 sm:py-28">
      <div className={wrap}>
        <SectionHeading kicker="About" title="Data is only useful when people" accent="trust it." />

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <p className="font-serif text-2xl leading-snug tracking-tight sm:text-[1.75rem]">{about.lead}</p>
            {about.body.map((p) => (
              <p key={p.slice(0, 20)} className="mt-5 text-[17px] leading-relaxed text-muted">
                {p}
              </p>
            ))}
          </Reveal>
          <Reveal delay={120} className="lg:col-span-4">
            <dl className="space-y-5 rounded-3xl border border-line bg-card p-6 text-sm">
              <div>
                <dt className="text-dim">Based in</dt>
                <dd className="mt-1 text-fg">{profile.location}</dd>
              </div>
              <div>
                <dt className="text-dim">Education</dt>
                <dd className="mt-1 text-fg">
                  {education.degree}, {education.school}
                </dd>
              </div>
              <div>
                <dt className="text-dim">Languages</dt>
                <dd className="mt-1 text-fg">{languages.join(" and ")}</dd>
              </div>
              <div>
                <dt className="text-dim">Best friend</dt>
                <dd className="mt-1 text-fg">{assistant.name}, a golden retriever</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {about.pillars.map((p, i) => (
            <Reveal key={p.code} delay={i * 110} className="rounded-3xl bg-sage/60 p-7">
              <p className="grid size-9 place-items-center rounded-full bg-card text-sm font-medium text-acid">
                {i + 1}
              </p>
              <h3 className="mt-6 font-serif text-2xl tracking-tight">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" className="bg-ink-2 py-24 sm:py-28">
      <div className={wrap}>
        <SectionHeading
          kicker="Work"
          title="Things I built at"
          accent="Warner Bros. Discovery."
          aside="Case studies from the ad tech and data work I did for almost seven years. Pick one to read the full story."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 100}>
              <Link
                href={`/work/${p.slug}`}
                className="group flex h-full flex-col justify-between rounded-3xl border border-line bg-card p-7 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-16px_rgb(36_56_45/0.3)] sm:p-8"
              >
                <div className="flex items-start justify-between gap-6">
                  <span className="rounded-full bg-sage px-3 py-1 text-xs font-medium text-acid">{p.category}</span>
                  <span className="text-sm text-dim transition-transform group-hover:translate-x-1 group-hover:text-acid">
                    Read →
                  </span>
                </div>
                <div className="mt-10">
                  <h3 className="font-serif text-3xl tracking-tight">{p.title}</h3>
                  <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">{p.summary}</p>
                  <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-line pt-5">
                    {p.metrics.slice(0, 2).map((m) => (
                      <div key={m.label}>
                        <dd className="font-serif text-3xl tracking-tight">{m.value}</dd>
                        <dt className="mt-1 text-xs text-muted">{m.label}</dt>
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

export function Stack() {
  return (
    <section id="stack" className="py-24 sm:py-28">
      <div className={wrap}>
        <SectionHeading
          kicker="Toolbox"
          title="What I work"
          accent="with."
          aside="The tools and practices behind the work, from pipelines to AI assistants."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((g, i) => (
            <Reveal key={g.group} delay={i * 80} className="rounded-3xl border border-line bg-card p-6">
              <h3 className="font-serif text-xl tracking-tight">{g.group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <li key={it} className="rounded-full bg-sage/70 px-3 py-1 text-sm text-fg/85">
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
    <section id="journey" className="bg-ink-2 py-24 sm:py-28">
      <div className={wrap}>
        <SectionHeading
          kicker="Journey"
          title="From the dish pit to"
          accent="data and AI."
          aside="Every job taught me something. The through-line: curiosity, care, and building things that work."
        />

        <ol className="mt-12 space-y-4">
          {journey.map((r, i) => (
            <Reveal as="li" key={r.company} delay={i * 60} className="rounded-3xl border border-line bg-card p-7 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
                <div>
                  <h3 className="font-serif text-3xl tracking-tight">{r.company}</h3>
                  <p className="mt-1 text-lg text-fg/80">{r.title}</p>
                </div>
                <p className="text-sm text-muted">
                  {r.start} – {r.end} · {r.duration}
                </p>
              </div>
              <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-muted">{r.summary}</p>
              {r.highlights && (
                <ul className="mt-6 space-y-3">
                  {r.highlights.map((h, j) => (
                    <li key={j} className="flex gap-3 text-[15px] leading-relaxed text-fg/85">
                      <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-acid" />
                      <span>
                        <Emphasize text={h} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              <ul className="mt-6 flex flex-wrap gap-2">
                {r.tags.map((t) => (
                  <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>

        <div className="mt-4 grid gap-4 lg:grid-cols-12">
          <Reveal className="rounded-3xl bg-sage/70 p-7 lg:col-span-5">
            <p className="text-sm font-medium text-acid">Education</p>
            <h3 className="mt-4 font-serif text-2xl tracking-tight">{education.school}</h3>
            <p className="mt-1 text-fg/80">{education.degree}</p>
            <p className="mt-1 text-sm text-muted">{education.years}</p>
            <p className="mt-7 text-sm font-medium text-acid">Certifications</p>
            <ul className="mt-3 space-y-1.5 text-sm text-fg/85">
              {certifications.map((c) => (
                <li key={c.name}>
                  {c.name} <span className="text-dim">· {c.issuer}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100} className="rounded-3xl border border-line bg-card p-7 lg:col-span-7">
            <p className="text-sm font-medium text-acid">Where the work ethic came from</p>
            <ul className="mt-4 divide-y divide-line">
              {origins.map((o) => (
                <li key={o.company} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3">
                  <span className="text-fg/90">
                    {o.title} <span className="text-muted">· {o.company}</span>
                  </span>
                  <span className="text-sm text-dim">{o.years}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-28">
      <div className={wrap}>
        <Reveal className="rounded-[2.5rem] bg-fg px-7 py-14 text-ink sm:px-14 sm:py-20">
          <p className="text-sm font-medium text-sun">Say hi</p>
          <h2 className="mt-3 max-w-3xl font-serif text-4xl leading-[1.08] tracking-tight sm:text-6xl">
            Want to build something <em className="italic text-sun">together?</em>
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/75">
            I&apos;m open to new roles and always happy to talk data, AI or dogs. The fastest way to reach me is email.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-sun px-6 py-3.5 text-sm font-medium text-fg transition-transform hover:-translate-y-0.5"
            >
              {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-ink/30 px-6 py-3.5 text-sm font-medium transition-colors hover:bg-ink/10"
            >
              LinkedIn ↗
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className={`${wrap} flex flex-col gap-3 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between`}>
        <span>© 2026 {profile.name}</span>
        <span className="flex flex-wrap gap-x-5 gap-y-1">
          <Link href="/projects" className="hover:text-fg">
            Projects
          </Link>
          <Link href="/nellie" className="hover:text-fg">
            {assistant.name} stats
          </Link>
          <a href="https://github.com/OgyCan8163/ogy-site" target="_blank" rel="noreferrer" className="hover:text-fg">
            Source
          </a>
        </span>
        <span>{profile.location}</span>
      </div>
    </footer>
  );
}
