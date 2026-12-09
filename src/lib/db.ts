import { neon } from "@neondatabase/serverless";

// Server-only Postgres client (Neon's HTTP driver). Null when no database is configured,
// so the site keeps working locally or on a fork without one.
const url = process.env.DATABASE_URL;
export const sql = url ? neon(url) : null;
