import { Reveal } from "./Reveal";

export function SectionHeading({
  index,
  kicker,
  title,
  accent,
  aside,
}: {
  index: string;
  kicker: string;
  title: string;
  accent?: string;
  aside?: React.ReactNode;
}) {
  return (
    <div className="grid gap-8 border-b border-line pb-12 lg:grid-cols-12">
      <Reveal className="lg:col-span-3">
        <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
          <span className="text-acid">[{index}]</span>
          {kicker}
        </p>
      </Reveal>
      <Reveal delay={80} className="lg:col-span-6">
        <h2 className="text-[clamp(2.4rem,5.5vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
          {title}
          {accent && (
            <>
              {" "}
              <em className="font-serif font-normal italic tracking-[-0.02em] text-acid">{accent}</em>
            </>
          )}
        </h2>
      </Reveal>
      {aside && (
        <Reveal delay={160} className="self-end text-sm leading-relaxed text-muted lg:col-span-3">
          {aside}
        </Reveal>
      )}
    </div>
  );
}
