"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { profile } from "@/lib/content";
import { ScrollProgress } from "./Motion";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#stack", label: "Stack" },
  { href: "/#journey", label: "Journey" },
  { href: "/#work", label: "Work" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "border-b border-line bg-ink/75 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <ScrollProgress />
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link href="/#top" className="group flex items-center gap-3" aria-label="Home">
          <span className="grid size-8 place-items-center border border-line-strong font-mono text-[11px] font-semibold tracking-tight transition-colors group-hover:border-acid group-hover:bg-acid group-hover:text-on-acid">
            OC
          </span>
          <span className="hidden font-mono text-xs uppercase tracking-[0.2em] text-muted sm:block">
            {profile.firstName}
            <span className="text-acid">/</span>
            {profile.lastName}
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l, i) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="group px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-muted transition-colors hover:text-fg"
              >
                <span className="text-dim transition-colors group-hover:text-acid">0{i + 1}</span>{" "}
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            href="/#contact"
            className="hidden border border-line-strong px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] transition-all hover:border-acid hover:bg-acid hover:text-on-acid sm:block"
          >
            Get in touch
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center border border-line-strong md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 h-px w-4 bg-fg transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-px w-4 bg-fg transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line md:hidden">
          <ul className="mx-auto max-w-7xl px-6 py-4">
            {[...links, { href: "/#contact", label: "Contact" }].map((l, i) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 border-b border-line py-4 text-2xl font-medium tracking-tight last:border-0"
                >
                  <span className="font-mono text-xs text-acid">0{i + 1}</span>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
