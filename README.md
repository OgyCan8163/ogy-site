# ogy-site: personal portfolio with an AI career assistant

**Live at [oguzcangoz.com](https://www.oguzcangoz.com)**

The personal site of **Ogy Cangoz**, Senior Analytics Engineer, most recently at Warner Bros. Discovery. It has a calm sage-and-cream design, six case studies, a home for side projects, and **Nellie**: an AI version of my golden retriever who answers visitors' questions about my career.

![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs)
![React 19](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![OpenRouter](https://img.shields.io/badge/LLM-OpenRouter-6566F1?style=flat-square)

![Home page hero](docs/hero.png)

## Highlights

- **Ask Nellie, an AI chat grounded in real data.** Answers stream in as they're written, and every fact comes from the same content file that renders the site. That means the assistant can't drift from what the page says, or invent details.
- **Guardrails on the chat.** A server-side route keeps the API key out of the browser. It also validates and size-caps input, drops any `system` messages a client tries to inject, and rate-limits each visitor. The prompt adds boundaries: no commitments on my behalf, no private details, and no changing role.
- **Six case studies from one dynamic route.** `/work/[slug]` pre-renders each project as static HTML at build time.
- **Content kept separate from code.** All copy lives in [`src/lib/content.ts`](src/lib/content.ts). To update the site, edit one file.
- **Polished motion that respects accessibility.** Scroll reveals, count-up stats, a text "decode" effect and an animated SVG data pipeline. The reveals, count-ups and decode effect honor `prefers-reduced-motion`.
- **Themeable design system.** Colors are CSS variables mapped into Tailwind. The live theme is sage and cream (Fraunces + Geist); the old presets (noir, sage, dusk, sand, mist) are still included, and one attribute switches between them.

| Nellie answering a question | A case-study page |
|---|---|
| ![Nellie chat](docs/chat.png) | ![Olli Answers case study](docs/case-study.png) |

## How the chat works

```
Browser (TwinChat.tsx)                 Server (api/chat/route.ts)                OpenRouter
───────────────────────                ───────────────────────────               ──────────
question + history  ── POST /api/chat ─▶ validate, cap, rate-limit
                                         + system prompt (twin.ts) ── stream ──▶ LLM
text appears live  ◀── plain-text stream ◀── SSE → text transform  ◀── tokens ──┘
```

1. [`src/lib/twin.ts`](src/lib/twin.ts) builds the system prompt: Nellie's persona and voice (she describes me in the third person), answer rules, boundaries, and a career brief: [`career-doc.ts`](src/lib/career-doc.ts), a public-safe edit of my master career document, plus roles, education and contact details from `content.ts`.
2. [`src/app/api/chat/route.ts`](src/app/api/chat/route.ts) is the only code that sees `OPENROUTER_API_KEY`. It turns OpenRouter's server-sent events into a plain text stream, closes as soon as the model signals it has finished, and cancels the upstream request if the visitor leaves.
3. [`src/components/TwinChat.tsx`](src/components/TwinChat.tsx) reads the stream chunk by chunk to render the answer as it arrives. Any button on the page can open it through a small custom event.

## Side projects

Future apps are listed from one array, `sideProjects` in [`src/lib/content.ts`](src/lib/content.ts). Each entry shows up on the home page, on [/projects](https://www.oguzcangoz.com/projects) and in Nellie's knowledge. Every app gets its own repo and subdomain (like `name.oguzcangoz.com`). See [docs/adding-a-project.md](docs/adding-a-project.md) for the step-by-step checklist.

## Chat analytics

Every question to Nellie is logged to Postgres (Neon) and summarized on a public, live dashboard at [/nellie](https://www.oguzcangoz.com/nellie).

- **Capture:** [`src/app/api/chat/route.ts`](src/app/api/chat/route.ts) records the question, answer, timing and token counts as the answer streams. It saves the row with Next.js `after()`, so logging never slows the chat or breaks it if the database is down.
- **Topics:** simple keyword rules in [`src/lib/analytics.ts`](src/lib/analytics.ts), so tagging costs no extra AI calls.
- **Dashboard:** [`src/app/nellie/page.tsx`](src/app/nellie/page.tsx) reads a cached SQL rollup ([`src/lib/stats.ts`](src/lib/stats.ts)) that refreshes about once a minute. It shows aggregates only, never raw questions.
- **Privacy:** visitors are counted with a salted hash, not their IP address. Rows are deleted after 12 months, and the chat tells visitors that questions are logged.
- **Schema:** SQL migrations in [`db/migrations/`](db/migrations). They run automatically before every build (`npm run db:migrate` runs them by hand).

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack, Cache Components) |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS 4 with CSS-variable design tokens |
| Fonts | Fraunces and Geist (served by the site via `next/font`) |
| AI | OpenRouter chat completions (`meta/muse-ember-1.1:free`), streamed |
| Data | Postgres on Neon (`@neondatabase/serverless`), cached with `use cache` |
| Linting | ESLint with `eslint-config-next` |

## Run it locally

You'll need Node.js 20.9 or newer and a free [OpenRouter](https://openrouter.ai) API key.

```bash
git clone https://github.com/OgyCan8163/ogy-site.git
cd ogy-site
npm install
cp .env.example .env        # paste your key into OPENROUTER_API_KEY (DATABASE_URL is optional)
npm run dev
```

Open http://localhost:3000. Everything except Nellie works without a key.

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (pre-renders every page) |
| `npm start` | Serves the production build |
| `npm run lint` | Runs ESLint |

## Project structure

```
src/
├── app/
│   ├── layout.tsx            # fonts, metadata, chat mounted on every page
│   ├── page.tsx              # home page: stacks the section components
│   ├── globals.css           # design tokens, theme presets, effects
│   ├── work/[slug]/page.tsx  # case-study pages
│   └── api/chat/route.ts     # streaming chat endpoint
├── components/               # Hero, Pipeline, Sections, TwinChat, motion helpers
└── lib/
    ├── career-doc.ts         # Nellie's career brief (from my master career doc)
    ├── content.ts            # all site copy and data
    └── twin.ts               # Nellie's system prompt
```

## Customize

- **Copy, stats, roles and projects:** edit [`src/lib/content.ts`](src/lib/content.ts). Roles, education and contact details flow into Nellie automatically; her deeper project knowledge lives in [`src/lib/career-doc.ts`](src/lib/career-doc.ts).
- **Theme:** add `data-theme="sand"` (or `sage`, `dusk`, `mist`) to the `<html>` tag in `src/app/layout.tsx`.
- **Model:** change `MODEL` in `src/app/api/chat/route.ts` to any OpenRouter model.

## Deploy

The live site runs on [Vercel](https://vercel.com) at [oguzcangoz.com](https://www.oguzcangoz.com), and every push to `main` redeploys it. To host your own copy, import the repo on [Vercel](https://vercel.com/new) and add `OPENROUTER_API_KEY` as an environment variable. The chat's rate limiter is in-memory, so for public traffic swap in a shared store such as Upstash Redis. See the improvement notes in the tutorial.

## Learn how it was built

[`tutorial.md`](tutorial.md) is a beginner-friendly walkthrough of this codebase. It covers the technology, a step-by-step build log, a code review with samples, the bugs hit along the way, and five planned improvements.

---

Built by **Ogy Cangoz**. Reach me on [LinkedIn](https://www.linkedin.com/in/ocangoz).
