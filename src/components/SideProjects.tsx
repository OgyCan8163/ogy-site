import Link from "next/link";
import { type SideProject } from "@/lib/content";

const statusLabel: Record<SideProject["status"], string> = {
  live: "Live",
  building: "Building",
  idea: "Idea",
};

const statusStyle: Record<SideProject["status"], string> = {
  live: "bg-sage text-acid",
  building: "bg-sun/35 text-[#6b5212]",
  idea: "bg-line text-muted",
};

export function StatusBadge({ status }: { status: SideProject["status"] }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyle[status]}`}>
      {status === "live" && <span className="size-1.5 rounded-full bg-acid animate-pulse-dot" />}
      {statusLabel[status]}
    </span>
  );
}

function CardBody({ p, detailed }: { p: SideProject; detailed: boolean }) {
  const external = p.url?.startsWith("http");
  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <StatusBadge status={p.status} />
        {p.url && (
          <span className="text-sm text-dim transition-transform group-hover:translate-x-0.5 group-hover:text-acid">
            {external ? "↗" : "→"}
          </span>
        )}
      </div>
      <h3 className="mt-5 font-serif text-2xl tracking-tight">{p.name}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.tagline}</p>
      {detailed && <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>}
      {detailed && (
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <li key={t} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">
              {t}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export function ProjectCard({ p, detailed = false }: { p: SideProject; detailed?: boolean }) {
  const base = "group flex h-full flex-col rounded-3xl p-6 transition-all duration-300";
  const look =
    p.status === "idea"
      ? "border border-dashed border-line-strong"
      : "border border-line bg-card hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-12px_rgb(36_56_45/0.25)]";
  const className = `${base} ${look}`;

  if (!p.url) {
    return (
      <div className={className}>
        <CardBody p={p} detailed={detailed} />
      </div>
    );
  }
  if (p.url.startsWith("http")) {
    return (
      <a href={p.url} target="_blank" rel="noreferrer" className={className}>
        <CardBody p={p} detailed={detailed} />
      </a>
    );
  }
  return (
    <Link href={p.url} className={className}>
      <CardBody p={p} detailed={detailed} />
    </Link>
  );
}
