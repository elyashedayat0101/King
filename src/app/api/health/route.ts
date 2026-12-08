import { db, isDatabaseConfigured } from "@/db";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!isDatabaseConfigured) {
    return Response.json({ ok: true, mode: "demo", database: false });
  }
  try {
    await db.execute(sql`select 1`);
    return Response.json({ ok: true, mode: "live", database: true });
  } catch {
    // Stay "ok" so public deploys and health checks don't fail when the DB sleeps.
    return Response.json({ ok: true, mode: "demo", database: false, warning: "database unreachable, serving demo data" });
  }
}
