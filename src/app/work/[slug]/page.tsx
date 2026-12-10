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

const wrap = "mx-auto max-w-6xl px-6 lg:px-10";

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
        <section className="relative overflow-hidden pt-28 sm:pt-32">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-40 -top-40 -z-10 size-[520px] rounded-full bg-sage opacity-70 blur-3xl"
          />
          <div className={wrap}>
            <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
              <Link href="/#work" className="rounded-full border border-line-strong px-4 py-1.5 transition-colors hover:bg-sage">
                ← All work
              </Link>
              <span>
                Case study {index + 1} of {projects.length}
              </span>
            </div>

            <div className="py-14 lg:py-20">
              <Reveal>
                <span className="rounded-full bg-sage px-3 py-1 text-sm font-medium text-acid">{p.category}</span>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="mt-6 max-w-4xl font-serif text-[clamp(2.8rem,6.5vw,5rem)] leading-[1.04] tracking-tight">
                  {p.title}
                </h1>
              </Reveal>
              <Reveal delay={160}>
                <p className="mt-6 max-w-2xl text-xl leading-relaxed text-fg/80">{p.summary}</p>
              </Reveal>
            </div>

            <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {p.metrics.map((m, i) => (
                <Reveal key={m.label} delay={i * 80} className="rounded-3xl bg-sage/70 p-6">
                  <dd className="font-serif text-[clamp(2rem,4vw,3rem)] leading-none tracking-tight">{m.value}</dd>
                  <dt className="mt-3 text-sm leading-snug text-muted">{m.label}</dt>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className={`${wrap} grid gap-x-14 gap-y-16 lg:grid-cols-12`}>
            <Reveal className="lg:col-span-3">
              <h2 className="font-serif text-2xl tracking-tight">The problem</h2>
            </Reveal>
            <Reveal delay={80} className="lg:col-span-9">
              <p className="font-serif text-2xl leading-snug tracking-tight text-fg/90 sm:text-[1.65rem]">{p.overview}</p>
            </Reveal>

            <Reveal className="lg:col-span-3">
              <h2 className="font-serif text-2xl tracking-tight">What I built</h2>
            </Reveal>
            <ul className="space-y-3 lg:col-span-9">
              {p.built.map((b, i) => (
                <Reveal
                  as="li"
                  key={i}
                  delay={i * 60}
                  className="flex gap-4 rounded-2xl border border-line bg-card p-5 text-base leading-relaxed text-fg/85"
                >
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-sage text-xs font-medium text-acid">
                    {i + 1}
                  </span>
                  <span>
                    <Emphasize text={b} />
                  </span>
                </Reveal>
              ))}
            </ul>

            <Reveal className="lg:col-span-3">
              <h2 className="font-serif text-2xl tracking-tight">What changed</h2>
            </Reveal>
            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-9">
              {p.impact.map((b, i) => (
                <Reveal
                  key={i}
                  delay={i * 70}
                  className="rounded-2xl bg-sage/60 p-6 text-base leading-relaxed text-fg/90 sm:last:odd:col-span-2"
                >
                  <Emphasize text={b} />
                </Reveal>
              ))}
            </div>

            <Reveal className="lg:col-span-3">
              <h2 className="font-serif text-2xl tracking-tight">Tools</h2>
            </Reveal>
            <Reveal delay={80} className="lg:col-span-9">
              <ul className="flex flex-wrap gap-2">
                {p.stack.map((t) => (
                  <li key={t} className="rounded-full border border-line-strong px-3.5 py-1.5 text-sm text-fg/85">
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <div className={wrap}>
          <Link
            href={`/work/${next.slug}`}
            className="group flex items-end justify-between gap-8 rounded-[2.5rem] border border-line bg-card p-8 transition-all hover:-translate-y-0.5 hover:bg-sage/60 sm:p-12"
          >
            <div>
              <p className="text-sm text-muted">Next case study</p>
              <p className="mt-3 font-serif text-[clamp(2rem,5vw,3.75rem)] leading-none tracking-tight">{next.title}</p>
            </div>
            <span className="text-3xl text-acid transition-transform group-hover:translate-x-2 sm:text-5xl">→</span>
          </Link>
        </div>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
