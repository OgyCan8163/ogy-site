# Adding a side project

Each side project lives in **its own GitHub repo and Vercel project**, at its own address like
`name.oguzcangoz.com`. This site only lists and links it, so one app can never break another.

## 1. List it on the site (works on day one)

Add an entry to `sideProjects` in [`src/lib/content.ts`](../src/lib/content.ts):

```ts
{
  slug: "habit-tracker",            // unique id, lowercase-with-dashes
  name: "Habit tracker",
  tagline: "One short sentence about what it does.",
  description: "Two or three sentences for the /projects page.",
  status: "idea",                   // "idea" → "building" → "live"
  url: "https://habits.oguzcangoz.com", // leave out until there is something to visit
  repo: "https://github.com/OgyCan8163/habit-tracker",
  tags: ["Next.js", "Postgres"],
},
```

It shows up on the home page ("What I'm building"), on `/projects`, and in Nellie's knowledge automatically.
Ideas appear as dashed cards with no link.

## 2. Build it in its own repo

Create a new repo on GitHub and build the app there.

## 3. Put it online

1. In Vercel: **Add New → Project**, then import the new repo. You get a free `*.vercel.app` address right away.
2. In the new Vercel project: **Settings → Domains → Add**, then type `name.oguzcangoz.com`.
3. In GoDaddy DNS for `oguzcangoz.com`: **Add record**
   - Type: `CNAME`
   - Name: `name` (just the subdomain part)
   - Value: the target Vercel shows you (looks like `xxxx.vercel-dns-017.com`)
   - TTL: 600 seconds
4. Wait a few minutes until Vercel shows the domain as **Valid Configuration**.

## 4. Mark it live

Set `status: "live"` and add the `url` in `content.ts`, then open a pull request.
