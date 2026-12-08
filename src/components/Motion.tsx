"use client";

import { useEffect, useRef, useState } from "react";

const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Counts up to the numeric part of `value` (e.g. "$900K", "55%", "10K+") when scrolled into view. */
export function CountUp({ value }: { value: string }) {
  const match = value.match(/^(\D*)(\d[\d,]*)(.*)$/);
  const prefix = match ? match[1] : "";
  const target = match ? Number(match[2].replace(/,/g, "")) : 0;
  const suffix = match ? match[3] : value;
  const hasNumber = Boolean(match);
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !hasNumber) return;
    const duration = reduced() ? 1 : 1400;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / duration);
        setN(Math.round(target * (1 - Math.pow(1 - p, 4))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, hasNumber]);

  if (!match) return <span>{value}</span>;
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {n.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/<>_";

/** Decodes text from random glyphs on mount. */
export function Scramble({ text, className = "" }: { text: string; className?: string }) {
  const [out, setOut] = useState(text);

  useEffect(() => {
    if (reduced()) return;
    let frame = 0;
    let raf = 0;
    const total = 38;
    const loop = () => {
      frame++;
      const progress = frame / total;
      setOut(
        text
          .split("")
          .map((ch, i) => {
            if (ch === " " || i / text.length < progress) return ch;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join(""),
      );
      if (frame < total) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [text]);

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden>{out}</span>
    </span>
  );
}

/** Thin bar showing page scroll progress. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      if (ref.current) ref.current.style.transform = `scaleX(${p})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      ref={ref}
      className="absolute bottom-[-1px] left-0 h-px w-full origin-left bg-acid"
      style={{ transform: "scaleX(0)" }}
      aria-hidden
    />
  );
}

/** Vertical rail that fills as its parent section scrolls past. */
export function TimelineRail() {
  const ref = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el || !fill.current) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
      fill.current.style.transform = `scaleY(${p})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div ref={ref} className="pointer-events-none absolute inset-y-0 left-0 hidden w-px bg-line lg:block" aria-hidden>
      <div ref={fill} style={{ transform: "scaleY(0)" }} className="h-full w-full origin-top bg-acid shadow-[0_0_12px_rgb(var(--accent-rgb)/0.6)]" />
    </div>
  );
}
