import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Reveal } from "@/components/Reveal";
import { Footer } from "@/components/Sections";
import { ProjectCard } from "@/components/SideProjects";
import { profile, sideProjects, type SideProject } from "@/lib/content";

export const metadata: Metadata = {
  title: `Projects | ${profile.name}`,
  description: "Side projects Ogy is building: live apps, works in progress and ideas.",
};

const groups: { status: SideProject["status"]; title: string; note: string }[] = [
  { status: "live", title: "Live", note: "Up and running. Go try them." },
  { status: "building", title: "Building", note: "In progress right now." },
  { status: "idea", title: "On the list", note: "Ideas I plan to build next." },
];

export default function ProjectsPage() {
  return (
    <>
      <Nav />
      <main className="pt-28 sm:pt-32">
        <section className="mx-auto max-w-6xl px-6 lg:px-10">
          <Reveal>
            <p className="text-sm font-medium text-acid">Projects</p>
            <h1 className="mt-3 max-w-3xl font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">
              Things I&apos;m building <em className="italic text-acid">on the side.</em>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              Small apps and experiments, mostly around data and AI. Each one lives in its own repo and, once
              it&apos;s live, on its own address.
            </p>
          </Reveal>

          {groups.map((g) => {
            const items = sideProjects.filter((p) => p.status === g.status);
            if (items.length === 0) return null;
            return (
              <div key={g.status} className="mt-16">
                <Reveal className="flex items-baseline gap-4 border-b border-line pb-4">
                  <h2 className="font-serif text-3xl tracking-tight">{g.title}</h2>
                  <p className="text-sm text-muted">{g.note}</p>
                </Reveal>
                <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((p, i) => (
                    <Reveal key={p.slug} delay={i * 80}>
                      <ProjectCard p={p} detailed />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </section>
        <div className="h-24" />
      </main>
      <Footer />
    </>
  );
}
