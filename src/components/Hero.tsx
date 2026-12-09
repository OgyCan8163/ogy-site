"use client";

import { useRef } from "react";
import Image from "next/image";
import { assistant, profile } from "@/lib/content";
import { Scramble } from "./Motion";
import { openTwinChat } from "./TwinChat";
import { Pipeline } from "./Pipeline";

const meta = [
  { k: "Seeking", v: "Staff-level roles" },
  { k: "Previously", v: profile.previousCompany },
  { k: "Base", v: profile.location },
  { k: "Focus", v: "AI · Ad Tech · Data Platforms" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={onMove}
      className="relative isolate overflow-hidden border-b border-line pt-16"
      style={{ "--mx": "70%", "--my": "30%" } as React.CSSProperties}
    >
      {/* grid + spotlight */}
      <div className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />
      <div
        className="pointer-events-none absolute inset-0 -z-10 transition-opacity"
        style={{
          background:
            "radial-gradient(520px circle at var(--mx) var(--my), rgb(var(--accent-rgb) / 0.09), transparent 60%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* status bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line py-5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          <span className="flex items-center gap-2.5">
            <span className="size-1.5 rounded-full bg-acid animate-pulse-dot" />
            {profile.status}
          </span>
          <span className="hidden sm:block">Portfolio / v1.0 / 2026</span>
        </div>

        <div className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-24">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-acid">
              <Scramble text="Data Science & Analytics Engineering" />
            </p>
            <h1 className="mt-6 text-[clamp(3.6rem,11vw,9.5rem)] font-semibold leading-[0.86] tracking-[-0.055em]">
              <span className="block">{profile.firstName}</span>
              <span className="block">
                {profile.lastName}
                <span className="text-acid">.</span>
              </span>
            </h1>
            <p className="mt-10 max-w-xl text-2xl leading-snug tracking-tight text-fg/90 sm:text-[1.75rem]">
              Building <em className="font-serif text-[1.15em] font-normal italic text-acid">AI-powered</em>{" "}
              analytics that scale.
            </p>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">{profile.intro}</p>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#journey"
                className="group inline-flex items-center gap-3 bg-acid px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-on-acid transition-transform hover:-translate-y-0.5"
              >
                View my journey
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
              <button
                type="button"
                onClick={() => openTwinChat()}
                className="group inline-flex items-center gap-3 border border-acid/40 bg-acid-dim py-2.5 pl-3 pr-6 font-mono text-xs uppercase tracking-[0.16em] text-acid transition-colors hover:border-acid"
              >
                <Image src={assistant.avatar} alt="" width={22} height={22} className="size-[22px] rounded-full object-cover" />
                Ask {assistant.name}, my dog
              </button>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 border border-line-strong px-6 py-3.5 font-mono text-xs uppercase tracking-[0.16em] transition-colors hover:border-fg"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 lg:pl-6">
            <div className="relative border border-line bg-ink-2/80 backdrop-blur">
              <div className="flex items-center justify-between border-b border-line px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
                <span className="flex gap-1.5">
                  <span className="size-2 bg-line-strong" />
                  <span className="size-2 bg-line-strong" />
                  <span className="size-2 bg-acid" />
                </span>
                <span>pipeline.live</span>
              </div>
              <div className="px-3 py-6 sm:px-5">
                <Pipeline />
              </div>
              <dl className="grid grid-cols-2 border-t border-line">
                {meta.map((m, i) => (
                  <div
                    key={m.k}
                    className={`px-4 py-4 ${i % 2 === 0 ? "border-r border-line" : ""} ${i < 2 ? "border-b border-line" : ""}`}
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">{m.k}</dt>
                    <dd className="mt-1.5 text-sm leading-snug text-fg/90">{m.v}</dd>
                  </div>
                ))}
              </dl>
              {/* corner ticks */}
              <span className="absolute -left-px -top-px size-3 border-l border-t border-acid" />
              <span className="absolute -bottom-px -right-px size-3 border-b border-r border-acid" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
