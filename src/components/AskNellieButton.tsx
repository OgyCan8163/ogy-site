"use client";

import { assistant } from "@/lib/content";
import { openTwinChat } from "./TwinChat";

export function AskNellieButton({ label = `Ask ${assistant.name}` }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => openTwinChat()}
      className="inline-flex items-center gap-3 rounded-full bg-fg px-6 py-3 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
    >
      {label} <span aria-hidden>→</span>
    </button>
  );
}
