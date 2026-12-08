import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Reveal } from "@/components/Reveal";
import { Contact, Emphasize, Footer } from "@/components/Sections";
import { profile, projects } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

// Every case study is prerendered via generateStaticParams, so navigations
// load a static page; opt out of the instant-navigation shell check.
export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: `${p.title} | ${profile.name}`, description: p.summary };
}

const wrap = "mx-auto max-w-7xl px-6 lg:px-10";

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <Nav />
      <main>
        <section className="relative isolate overflow-hidden border-b border-line pt-16">
          <div className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_75%)]" />
          <div className={wrap}>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line py-5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              <Link href="/#work" className="transition-colors hover:text-acid">
                ← All work
              </Link>
              <span>
                Case study <span className="text-acid">{String(index + 1).padStart(2, "0")}</span> /{" "}
                {String(projects.length).padStart(2, "0")}
              </span>
            </div>

            <div className="py-16 lg:py-24">
              <Reveal>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-acid">{p.category}</p>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="mt-6 max-w-5xl text-[clamp(3rem,8vw,7rem)] font-semibold leading-[0.9] tracking-[-0.055em]">
                  {p.title}
                  <span className="text-acid">.</span>
                </h1>
              </Reveal>
              <Reveal delay={160}>
                <p className="mt-8 max-w-2xl text-xl leading-snug tracking-tight text-fg/85 sm:text-2xl">{p.summary}</p>
              </Reveal>
            </div>
          </div>

          <div className="border-t border-line bg-ink-2/60">
            <dl className={`${wrap} grid grid-cols-2 lg:grid-cols-4`}>
              {p.metrics.map((m, i) => (
                <Reveal
                  key={m.label}
                  delay={i * 80}
                  className={`py-10 pr-6 ${i % 2 === 1 ? "border-l border-line pl-6" : ""} ${
                    i >= 2 ? "border-t border-line lg:border-t-0" : ""
                  } ${i === 2 ? "lg:border-l lg:pl-6" : ""}`}
                >
                  <dd className="text-[clamp(2.2rem,4.5vw,3.75rem)] font-semibold leading-none tracking-[-0.05em]">
                    {m.value}
                  </dd>
                  <dt className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{m.label}</dt>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        <section className="border-b border-line py-20 sm:py-28">
          <div className={`${wrap} grid gap-14 lg:grid-cols-12`}>
            <Reveal className="lg:col-span-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                <span className="text-acid">[A]</span> Context
              </p>
            </Reveal>
            <Reveal delay={80} className="lg:col-span-8">
              <p className="text-2xl leading-snug tracking-tight text-fg sm:text-[1.65rem]">{p.overview}</p>
            </Reveal>

            <Reveal className="lg:col-span-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                <span className="text-acid">[B]</span> What I built
              </p>
            </Reveal>
            <div className="lg:col-span-8">
              <ul className="divide-y divide-line border-y border-line">
                {p.built.map((b, i) => (
                  <Reveal as="li" key={i} delay={i * 60} className="grid grid-cols-[3rem_1fr] gap-2 py-5 text-base leading-relaxed text-fg/85">
                    <span className="font-mono text-xs text-dim">{String(i + 1).padStart(2, "0")}</span>
                    <span>
                      <Emphasize text={b} />
                    </span>
                  </Reveal>
                ))}
              </ul>
            </div>

            <Reveal className="lg:col-span-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                <span className="text-acid">[C]</span> Impact
              </p>
            </Reveal>
            <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:col-span-8">
              {p.impact.map((b, i) => (
                <Reveal key={i} delay={i * 70} className="bg-ink p-6 text-base leading-relaxed text-fg/90 sm:last:odd:col-span-2">
                  <span className="mb-4 block h-px w-6 bg-acid" />
                  <Emphasize text={b} />
                </Reveal>
              ))}
            </div>

            <Reveal className="lg:col-span-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                <span className="text-acid">[D]</span> Stack
              </p>
            </Reveal>
            <Reveal delay={80} className="lg:col-span-8">
              <ul className="flex flex-wrap gap-2">
                {p.stack.map((t) => (
                  <li key={t} className="border border-line-strong px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-fg/85">
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <Link
          href={`/work/${next.slug}`}
          className="group block border-b border-line transition-colors hover:bg-acid hover:text-on-acid"
        >
          <div className={`${wrap} flex items-end justify-between gap-8 py-14 sm:py-20`}>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted group-hover:text-on-acid/60">
                Next case study
              </p>
              <p className="mt-4 text-[clamp(2.2rem,6vw,5rem)] font-semibold leading-none tracking-[-0.05em]">
                {next.title}
              </p>
            </div>
            <span className="text-4xl transition-transform group-hover:translate-x-2 sm:text-6xl">→</span>
          </div>
        </Link>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
