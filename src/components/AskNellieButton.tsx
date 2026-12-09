"use client";

import { assistant } from "@/lib/content";
import { openTwinChat } from "./TwinChat";

export function AskNellieButton({ label = `Ask ${assistant.name}` }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => openTwinChat()}
      className="inline-flex items-center gap-3 bg-acid px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.2em] text-on-acid transition-transform hover:-translate-y-0.5"
    >
      {label} <span aria-hidden>→</span>
    </button>
  );
}
