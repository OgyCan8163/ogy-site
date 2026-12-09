"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { assistant, profile } from "@/lib/content";

type Message = { role: "user" | "assistant"; content: string };

export const OPEN_TWIN_EVENT = "open-twin-chat";

/** Opens the chat panel from anywhere on the page. */
export function openTwinChat(question?: string) {
  window.dispatchEvent(new CustomEvent(OPEN_TWIN_EVENT, { detail: { question } }));
}

function Avatar({ size, className = "" }: { size: number; className?: string }) {
  return (
    <Image
      src={assistant.avatar}
      alt={`${assistant.name}, ${assistant.description}`}
      width={size}
      height={size}
      className={`shrink-0 rounded-full object-cover ring-1 ring-acid/60 ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

/** Renders **bold** and "- " bullet lines from the model as simple formatted text. */
function FormattedText({ text }: { text: string }) {
  const bold = (line: string) =>
    line.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith("**") && part.endsWith("**") ? (
        <strong key={i} className="font-semibold text-acid">
          {part.slice(2, -2)}
        </strong>
      ) : (
        <Fragment key={i}>{part}</Fragment>
      ),
    );
  const blocks = text.split(/\n{2,}/);
  return (
    <>
      {blocks.map((block, bi) => {
        const lines = block.split("\n").filter((l) => l.trim());
        const isList = lines.length > 0 && lines.every((l) => /^\s*[-•*]\s+/.test(l));
        if (isList) {
          return (
            <ul key={bi} className="my-2 space-y-1.5">
              {lines.map((l, li) => (
                <li key={li} className="flex gap-2">
                  <span className="mt-[0.6em] h-px w-2.5 shrink-0 bg-acid" />
                  <span>{bold(l.replace(/^\s*[-•*]\s+/, ""))}</span>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={bi} className="my-2 first:mt-0 last:mb-0">
            {lines.map((l, li) => (
              <Fragment key={li}>
                {li > 0 && <br />}
                {bold(l)}
              </Fragment>
            ))}
          </p>
        );
      })}
    </>
  );
}

export function TwinChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  // Random id for this chat session, so the stats page can count conversations (not people).
  const conversationRef = useRef<string | null>(null);

  const send = useCallback(
    async (text: string, source: "typed" | "suggestion" = "typed") => {
      const question = text.trim();
      if (!question || busy) return;
      setError(null);
      setInput("");
      const history: Message[] = [...messages, { role: "user", content: question }];
      setMessages([...history, { role: "assistant", content: "" }]);
      setBusy(true);

      const controller = new AbortController();
      abortRef.current = controller;
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: history,
            meta: {
              conversationId: (conversationRef.current ??= crypto.randomUUID()),
              turnIndex: history.filter((m) => m.role === "user").length,
              source,
              page: window.location.pathname,
            },
          }),
          signal: controller.signal,
        });
        if (!res.ok || !res.body) {
          const data = await res.json().catch(() => null);
          throw new Error(data?.error ?? "Something went wrong. Please try again.");
        }
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let answer = "";
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          answer += decoder.decode(value, { stream: true });
          setMessages([...history, { role: "assistant", content: answer }]);
        }
        if (!answer.trim()) throw new Error("I didn't get an answer back. Please try again.");
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setMessages(history);
        setError((err as Error).message);
      } finally {
        setBusy(false);
        abortRef.current = null;
      }
    },
    [busy, messages],
  );

  // Open from other components (e.g. the hero button), optionally with a question.
  useEffect(() => {
    const onOpen = (e: Event) => {
      setOpen(true);
      const q = (e as CustomEvent<{ question?: string }>).detail?.question;
      if (q) void send(q);
    };
    window.addEventListener(OPEN_TWIN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_TWIN_EVENT, onOpen);
  }, [send]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, busy]);

  useEffect(() => () => abortRef.current?.abort(), []);

  const reset = () => {
    abortRef.current?.abort();
    conversationRef.current = null;
    setMessages([]);
    setError(null);
    setBusy(false);
  };

  const last = messages[messages.length - 1];
  const thinking = busy && last?.role === "assistant" && !last.content;

  return (
    <>
      {/* Launcher */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="twin-chat"
        className={`group fixed bottom-5 right-5 z-[70] flex items-center gap-3 border border-line-strong bg-ink-2/90 py-3 pl-4 pr-5 font-mono text-[11px] uppercase tracking-[0.18em] text-fg shadow-[0_10px_40px_rgb(0_0_0/0.45)] backdrop-blur-xl transition-all hover:border-acid sm:bottom-6 sm:right-6 ${
          open ? "pointer-events-none translate-y-2 opacity-0" : "opacity-100"
        }`}
      >
        <span className="relative">
          <Avatar size={30} />
          <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-ink-2 bg-acid animate-pulse-dot" />
        </span>
        <span>
          Ask <span className="text-acid">{assistant.name}</span>
        </span>
      </button>

      {/* Panel */}
      <section
        id="twin-chat"
        role="dialog"
        aria-label={`Chat with ${assistant.name}, ${assistant.description}`}
        inert={!open}
        className={`fixed inset-x-3 bottom-3 z-[70] flex max-h-[min(640px,calc(100dvh-1.5rem))] flex-col border border-line-strong bg-ink-2/95 shadow-[0_24px_80px_rgb(0_0_0/0.55)] backdrop-blur-xl transition-all duration-300 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[420px] ${
          open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <span className="absolute -left-px -top-px size-3 border-l border-t border-acid" />
        <span className="absolute -bottom-px -right-px size-3 border-b border-r border-acid" />

        {/* Header */}
        <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-3.5">
          <div className="flex items-center gap-3">
            <Avatar size={40} />
            <div>
              <p className="text-sm font-medium tracking-tight">{assistant.name}</p>
              <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                <span className="size-1.5 rounded-full bg-acid animate-pulse-dot" />
                {assistant.description} · AI
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {messages.length > 0 && (
              <button
                type="button"
                onClick={reset}
                className="px-2 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-dim transition-colors hover:text-fg"
              >
                Reset
              </button>
            )}
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="grid size-8 place-items-center text-muted transition-colors hover:text-fg"
            >
              <span className="relative block size-3">
                <span className="absolute left-0 top-1.5 h-px w-3 rotate-45 bg-current" />
                <span className="absolute left-0 top-1.5 h-px w-3 -rotate-45 bg-current" />
              </span>
            </button>
          </div>
        </header>

        {/* Messages */}
        <div ref={scrollRef} className="min-h-[260px] flex-1 overflow-y-auto px-4 py-5" aria-live="polite">
          {messages.length === 0 ? (
            <div>
              <div className="flex items-start gap-3">
                <Avatar size={56} />
                <p className="text-[15px] leading-relaxed text-fg/90">
                  Hi! I&apos;m {assistant.name}, {profile.firstName}&apos;s golden retriever (well, an AI version). Ask me
                  anything about my human&apos;s experience, projects and skills.
                </p>
              </div>
              <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-dim">Try asking</p>
              <ul className="mt-3 space-y-2">
                {assistant.suggestions.map((s) => (
                  <li key={s}>
                    <button
                      type="button"
                      onClick={() => send(s, "suggestion")}
                      className="group flex w-full items-center justify-between gap-3 border border-line px-3.5 py-2.5 text-left text-sm text-fg/85 transition-colors hover:border-acid/50 hover:bg-acid-dim hover:text-fg"
                    >
                      {s}
                      <span className="text-dim transition-colors group-hover:text-acid">→</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <ol className="space-y-5">
              {messages.map((m, i) =>
                m.role === "user" ? (
                  <li key={i} className="flex justify-end">
                    <p className="max-w-[85%] whitespace-pre-wrap border border-acid/25 bg-acid-dim px-3.5 py-2.5 text-sm leading-relaxed text-fg">
                      {m.content}
                    </p>
                  </li>
                ) : (
                  <li key={i} className="max-w-[95%]">
                    <p className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
                      <Avatar size={20} className="ring-line-strong" />
                      {assistant.name}
                    </p>
                    {m.content ? (
                      <div className="text-sm leading-relaxed text-fg/90">
                        <FormattedText text={m.content} />
                      </div>
                    ) : (
                      thinking && (
                        <span className="flex items-center gap-2 py-1 text-sm text-muted" aria-label="Thinking">
                          {assistant.name} is fetching an answer
                          <span className="flex gap-1">
                            {[0, 1, 2].map((d) => (
                              <span
                                key={d}
                                className="size-1 animate-pulse rounded-full bg-acid"
                                style={{ animationDelay: `${d * 160}ms` }}
                              />
                            ))}
                          </span>
                        </span>
                      )
                    )}
                  </li>
                ),
              )}
            </ol>
          )}
          {error && (
            <p role="alert" className="mt-4 border border-line-strong px-3.5 py-2.5 text-sm text-muted">
              {error}
            </p>
          )}
        </div>

        {/* Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void send(input);
          }}
          className="border-t border-line p-3"
        >
          <div className="flex items-end gap-2 border border-line-strong bg-ink px-3 py-2 transition-colors focus-within:border-acid/60">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value.slice(0, 1000))}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void send(input);
                }
              }}
              rows={1}
              placeholder={`Ask ${assistant.name} about ${profile.firstName}…`}
              aria-label="Your question"
              className="max-h-32 min-h-[24px] flex-1 resize-none bg-transparent py-1 text-sm text-fg placeholder:text-dim focus:outline-none"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label="Send"
              className="grid size-8 shrink-0 place-items-center bg-acid font-mono text-sm text-on-acid transition-opacity disabled:opacity-30"
            >
              ↑
            </button>
          </div>
          <p className="mt-2 px-1 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.14em] text-dim">
            An AI {assistant.name}, built from {profile.firstName}&apos;s career history. It can make mistakes.
            Questions are logged anonymously to improve answers.{" "}
            <Link href="/nellie" className="text-muted underline underline-offset-2 hover:text-acid">
              See the stats
            </Link>
          </p>
        </form>
      </section>
    </>
  );
}
