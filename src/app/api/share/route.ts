import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { db, isDatabaseConfigured } from "@/db";
import * as s from "@/db/schema";
import { ensureSeeded } from "@/lib/seed";
import { getMemoryLinks, memoryShareCreate, memoryShareRevoke } from "@/lib/memory";

export const dynamic = "force-dynamic";

type Payload = Record<string, unknown>;
const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const number = (v: unknown) => (typeof v === "number" ? v : Number(v));

function makeToken(length = 10): string {
  const alphabet = "abcdefghjkmnpqrstuvwxyz23456789";
  let out = "";
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  for (let i = 0; i < length; i++) out += alphabet[bytes[i] % alphabet.length];
  return out;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const resourceType = text(searchParams.get("resourceType"));
  const resourceId = Number(searchParams.get("resourceId") || 0);
  if (!isDatabaseConfigured) {
    let links = getMemoryLinks();
    if (resourceType) links = links.filter((r) => r.resourceType === resourceType && (!resourceId || r.resourceId === resourceId));
    return NextResponse.json({ ok: true, links, demo: true });
  }
  try {
    await ensureSeeded();
    let rows = await db.select().from(s.sharedLinks).orderBy(desc(s.sharedLinks.id)).limit(100);
    if (resourceType) rows = rows.filter((r) => r.resourceType === resourceType && (!resourceId || r.resourceId === resourceId));
    return NextResponse.json({ ok: true, links: rows });
  } catch (e) {
    console.error("share list failed, serving demo links", e);
    return NextResponse.json({ ok: true, links: getMemoryLinks(), demo: true });
  }
}

export async function POST(request: Request) {
  const body = (await request.json()) as Payload;
  const action = text(body.action);

  if (!isDatabaseConfigured) {
    if (action === "revoke") {
      const token = text(body.token);
      if (!token) return NextResponse.json({ error: "توکن معتبر نیست" }, { status: 400 });
      memoryShareRevoke(token);
      return NextResponse.json({ ok: true, message: "لینک اشتراک‌گذاری غیرفعال شد", demo: true });
    }
    if (action === "create") {
      const resourceType = text(body.resourceType);
      const resourceId = number(body.resourceId);
      if (!["report", "memory", "event", "enrollment", "app"].includes(resourceType)) {
        return NextResponse.json({ error: "نوع محتوا برای اشتراک معتبر نیست" }, { status: 400 });
      }
      if (!resourceId || Number.isNaN(resourceId)) {
        return NextResponse.json({ error: "محتوای انتخاب‌شده معتبر نیست" }, { status: 400 });
      }
      const link = memoryShareCreate({
        resourceType, resourceId,
        title: text(body.title) || "پیوند نِست",
        createdBy: text(body.createdBy) || "مدیر مهد",
        expiresInDays: text(body.expiresInDays || body.expiresIn || "7"),
      });
      return NextResponse.json({ ok: true, message: "لینک امن اشتراک‌گذاری ساخته شد", link, demo: true });
    }
    return NextResponse.json({ error: "عملیات شناخته نشد" }, { status: 400 });
  }

  try {
    await ensureSeeded();
    if (action === "revoke") {
      const token = text(body.token);
      if (!token) return NextResponse.json({ error: "توکن معتبر نیست" }, { status: 400 });
      memoryShareRevoke(token);
      await db.update(s.sharedLinks).set({ active: false }).where(eq(s.sharedLinks.token, token));
      return NextResponse.json({ ok: true, message: "لینک اشتراک‌گذاری غیرفعال شد" });
    }

    if (action === "create") {
      const resourceType = text(body.resourceType);
      const resourceId = number(body.resourceId);
      const title = text(body.title) || "پیوند نِست";
      const createdBy = text(body.createdBy) || "مدیر مهد";
      const expiresIn = text(body.expiresInDays || body.expiresIn || "7");
      if (!["report", "memory", "event", "enrollment", "app"].includes(resourceType)) {
        return NextResponse.json({ error: "نوع محتوا برای اشتراک معتبر نیست" }, { status: 400 });
      }
      if (!resourceId || Number.isNaN(resourceId)) {
        return NextResponse.json({ error: "محتوای انتخاب‌شده معتبر نیست" }, { status: 400 });
      }
      const existing = await db.select().from(s.sharedLinks).orderBy(desc(s.sharedLinks.id)).limit(50);
      const reuse = existing.find((r) => r.active && r.resourceType === resourceType && r.resourceId === resourceId && !r.expiresAt && expiresIn === "never");
      if (reuse) return NextResponse.json({ ok: true, message: "لینک امن موجود بازیابی شد", link: reuse, reused: true });

      let expiresAt: Date | null = null;
      if (expiresIn !== "never") {
        const days = Math.max(1, Math.min(90, Number(expiresIn) || 7));
        expiresAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
      }
      const token = makeToken(10);
      const [link] = await db
        .insert(s.sharedLinks)
        .values({ resourceType, resourceId, token, title: title.slice(0, 120), createdBy: createdBy.slice(0, 60), expiresAt, active: true, viewCount: 0 })
        .returning();
      await db.insert(s.auditLogs).values({ action: "share-create", detail: `ساخت لینک اشتراک ${resourceType} ${resourceId}`, payload: { token } });
      return NextResponse.json({ ok: true, message: "لینک امن اشتراک‌گذاری ساخته شد", link });
    }

    return NextResponse.json({ error: "عملیات شناخته نشد" }, { status: 400 });
  } catch (e) {
    console.error("share action failed", e);
    // Graceful demo fallback so shared-link creation never hard-fails on a dead DB.
    if (action === "create") {
      const resourceType = text(body.resourceType);
      const resourceId = number(body.resourceId);
      if (["report", "memory", "event", "enrollment", "app"].includes(resourceType) && resourceId && !Number.isNaN(resourceId)) {
        const link = memoryShareCreate({
          resourceType, resourceId,
          title: text(body.title) || "پیوند نِست",
          createdBy: text(body.createdBy) || "مدیر مهد",
          expiresInDays: text(body.expiresInDays || body.expiresIn || "7"),
        });
        return NextResponse.json({ ok: true, message: "لینک امن اشتراک‌گذاری ساخته شد", link, demo: true });
      }
    }
    return NextResponse.json({ error: "ساخت لینک انجام نشد. دوباره تلاش کنید." }, { status: 500 });
  }
}
