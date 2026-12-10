"use client";

import Image from "next/image";
import { assistant, profile } from "@/lib/content";
import { openTwinChat } from "./TwinChat";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      {/* soft sage glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 -z-10 size-[560px] rounded-full bg-sage opacity-70 blur-3xl"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-16 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:pb-24">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full bg-sage px-3.5 py-1.5 text-sm text-acid">
            <span className="size-1.5 rounded-full bg-acid animate-pulse-dot" />
            {profile.status}
          </p>
          <h1 className="mt-6 font-serif text-[clamp(3rem,7vw,5.25rem)] leading-[1.02] tracking-tight">
            Hey, I&apos;m <span className="squiggle">{profile.firstName}</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg/85 sm:text-xl">
            {profile.intro}
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
            Got a question about my work? Ask {assistant.name}, my golden retriever. Well, an AI version of her.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => openTwinChat()}
              className="group inline-flex items-center gap-3 rounded-full bg-fg py-2 pl-2 pr-6 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              <Image
                src={assistant.avatar}
                alt=""
                width={32}
                height={32}
                className="size-8 rounded-full object-cover"
              />
              Ask {assistant.name}
            </button>
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-medium transition-colors hover:bg-sage"
            >
              See my work
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-3 text-sm font-medium text-acid underline-offset-4 hover:underline"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <figure className="relative mx-auto max-w-sm lg:max-w-none">
            <div className="overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] border-[6px] border-card shadow-[0_30px_60px_-30px_rgb(36_56_45/0.45)]">
              <Image
                src="/ogy-nellie.jpg"
                alt={`${profile.firstName} crouching on a park path next to ${assistant.name}, a smiling golden retriever`}
                width={768}
                height={1024}
                priority
                sizes="(min-width: 1024px) 420px, 90vw"
                className="aspect-[4/5] w-full object-cover object-[50%_45%]"
              />
            </div>
            <figcaption className="absolute -bottom-5 left-4 right-4 rounded-2xl bg-card px-4 py-3 text-sm leading-snug text-muted shadow-[0_12px_30px_-12px_rgb(36_56_45/0.3)] sm:left-auto sm:right-[-1rem] sm:max-w-[15rem]">
              <span className="font-medium text-fg">That&apos;s {assistant.name}</span> on the right. She knows my
              whole career history.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
