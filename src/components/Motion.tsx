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
