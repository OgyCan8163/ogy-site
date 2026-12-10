import { Reveal } from "./Reveal";

export function SectionHeading({
  kicker,
  title,
  accent,
  aside,
}: {
  kicker?: string;
  title: string;
  accent?: string;
  aside?: React.ReactNode;
}) {
  return (
    <div className="grid items-end gap-6 lg:grid-cols-12">
      <Reveal className="lg:col-span-8">
        {kicker && <p className="mb-2 text-sm font-medium text-acid">{kicker}</p>}
        <h2 className="font-serif text-4xl leading-[1.08] tracking-tight sm:text-5xl">
          {title}
          {accent && (
            <>
              {" "}
              <em className="italic text-acid">{accent}</em>
            </>
          )}
        </h2>
      </Reveal>
      {aside && (
        <Reveal delay={120} className="text-base leading-relaxed text-muted lg:col-span-4">
          {aside}
        </Reveal>
      )}
    </div>
  );
}
