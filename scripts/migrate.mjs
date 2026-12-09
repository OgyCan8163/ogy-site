// Applies db/migrations/*.sql in order, once each. Runs before `next build`
// (locally against your dev database, on Vercel against that environment's database).
// Skips quietly when no database is configured, so the site still builds without one.
import { readdir, readFile } from "node:fs/promises";
import { neon } from "@neondatabase/serverless";

// Load a local .env if there is one (Vercel injects env vars directly; real env vars win).
try {
  process.loadEnvFile(".env");
} catch {
  // no .env file: fine
}

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!url) {
  console.log("[migrate] No DATABASE_URL set: skipping migrations.");
  process.exit(0);
}

const sql = neon(url);
const dir = new URL("../db/migrations/", import.meta.url);

await sql`create table if not exists schema_migrations (
  name text primary key,
  applied_at timestamptz not null default now()
)`;
const applied = new Set((await sql`select name from schema_migrations`).map((r) => r.name));

const files = (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort();
for (const file of files) {
  if (applied.has(file)) continue;
  const text = await readFile(new URL(file, dir), "utf8");
  // Strip comments, then run each statement (they're separated by semicolons at line ends).
  const statements = text
    .replace(/--.*$/gm, "")
    .split(/;\s*$/m)
    .map((s) => s.trim())
    .filter(Boolean);
  await sql.transaction([
    ...statements.map((s) => sql.query(s)),
    sql`insert into schema_migrations (name) values (${file})`,
  ]);
  console.log(`[migrate] Applied ${file}`);
}
console.log("[migrate] Database is up to date.");
