import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const databaseUrl = process.env.DATABASE_URL;

/** True when a Postgres connection string is configured. Otherwise the app runs in public demo mode (in-memory data). */
export const isDatabaseConfigured = Boolean(databaseUrl);

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

export const pool: Pool | null = databaseUrl
  ? globalForDb.__arenaNextJsPostgresqlPool ??
    new Pool({
      connectionString: databaseUrl,
    })
  : null;

if (pool && process.env.NODE_ENV !== "production") {
  globalForDb.__arenaNextJsPostgresqlPool = pool;
}

/**
 * Drizzle client. Only usable when `isDatabaseConfigured` is true.
 * Callers must check `isDatabaseConfigured` first and fall back to
 * the in-memory demo store (`@/lib/memory`) otherwise.
 */
export const db = (pool ? drizzle(pool) : null) as unknown as ReturnType<typeof drizzle>;
