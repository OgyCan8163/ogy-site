# Ogy Cangoz — Personal Site

Next.js 16 + Tailwind CSS 4. Dark, "enterprise meets edgy" portfolio.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit content

All copy lives in `src/lib/content.ts`: profile, stats, about, stack, career journey, certifications and portfolio projects.

- **Add a portfolio project:** set `status: "live"` and an `href` on an entry in `projects`.
- **Role descriptions:** replace the `summary` lines in `journey` with real wins and numbers.
- **Hide the origin story strip:** empty the `origins` array.

## Structure

- `src/app/` — layout, page, global styles, favicon
- `src/components/` — Nav, Hero, Pipeline graphic, Sections, motion helpers
