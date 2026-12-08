import { desc, eq } from "drizzle-orm";
import { db, isDatabaseConfigured } from "@/db";
import * as s from "@/db/schema";
import { ensureSeeded } from "@/lib/seed";
import { getMemoryData, getMemoryLinks, memoryGetLink, memoryTouchLink } from "@/lib/memory";
import type { NestData, SharedLink } from "@/lib/types";

/** Returns true when the app is serving demo data instead of Postgres. */
export function isDemoMode(): boolean {
  return !isDatabaseConfigured;
}

export async function getNestData(): Promise<NestData> {
  if (!isDatabaseConfigured) return getMemoryData();
  try {
    await ensureSeeded();
    const [children, attendance, reports, messages, invoices, events, tasks, announcements, milestones, memories, incidents, staff, enrollment] = await Promise.all([
      db.select().from(s.children).orderBy(s.children.id),
      db.select().from(s.attendance).orderBy(s.attendance.id),
      db.select().from(s.dailyReports).orderBy(s.dailyReports.id),
      db.select().from(s.messages).orderBy(s.messages.id),
      db.select().from(s.invoices).orderBy(s.invoices.id),
      db.select().from(s.events).orderBy(s.events.id),
      db.select().from(s.tasks).orderBy(s.tasks.id),
      db.select().from(s.announcements).orderBy(s.announcements.id),
      db.select().from(s.milestones).orderBy(s.milestones.id),
      db.select().from(s.memories).orderBy(s.memories.id),
      db.select().from(s.incidents).orderBy(s.incidents.id),
      db.select().from(s.staff).orderBy(s.staff.id),
      db.select().from(s.enrollmentRequests).orderBy(s.enrollmentRequests.id),
    ]);
    return { children, attendance, reports, messages, invoices, events, tasks, announcements, milestones, memories, incidents, staff, enrollment };
  } catch (error) {
    // Database unreachable (e.g. expired sandbox) — serve demo data instead of a 500.
    console.error("Database unavailable, serving demo data", error);
    return getMemoryData();
  }
}

export async function getSharedLinks(): Promise<SharedLink[]> {
  if (!isDatabaseConfigured) return getMemoryLinks();
  try {
    await ensureSeeded();
    const rows = await db.select().from(s.sharedLinks).orderBy(desc(s.sharedLinks.id)).limit(100);
    return rows as SharedLink[];
  } catch {
    return getMemoryLinks();
  }
}

export async function getSharedLinkByToken(token: string): Promise<SharedLink | null> {
  if (!isDatabaseConfigured) return memoryGetLink(token);
  try {
    await ensureSeeded();
    const rows = await db.select().from(s.sharedLinks).where(eq(s.sharedLinks.token, token)).limit(1);
    return (rows[0] as SharedLink | undefined) || memoryGetLink(token);
  } catch {
    return memoryGetLink(token);
  }
}

export async function touchSharedLink(token: string): Promise<void> {
  if (!isDatabaseConfigured) {
    memoryTouchLink(token);
    return;
  }
  try {
    const current = await getSharedLinkByToken(token);
    if (!current) return;
    memoryTouchLink(token);
    await db.update(s.sharedLinks).set({ viewCount: (current.viewCount || 0) + 1 }).where(eq(s.sharedLinks.token, token));
  } catch {
    memoryTouchLink(token);
  }
}
