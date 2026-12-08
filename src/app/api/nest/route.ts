import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db, isDatabaseConfigured } from "@/db";
import * as s from "@/db/schema";
import { ensureSeeded } from "@/lib/seed";
import { memoryNestAction } from "@/lib/memory";
import { fa } from "@/lib/format";

export const dynamic = "force-dynamic";

type Payload = Record<string, unknown>;
const text = (value: unknown) => typeof value === "string" ? value.trim() : "";
const number = (value: unknown) => typeof value === "number" ? value : Number(value);

async function audit(action: string, detail: string, payload?: Payload) {
  await db.insert(s.auditLogs).values({ action, detail, payload });
}

async function childDayReport(childId: number) {
  const rows = await db.select().from(s.dailyReports).where(eq(s.dailyReports.childId, childId));
  const current = rows.find((row) => row.date === "۱۴۰۴/۰۹/۲۴");
  if (current) return current;
  const [created] = await db.insert(s.dailyReports).values({ childId, date: "۱۴۰۴/۰۹/۲۴", mood: "—", meal: "—", sleep: "—", hygiene: "—", activities: "—", note: "", teacher: "مریم رضایی", status: "draft" }).returning();
  return created;
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as Payload;
    if (!isDatabaseConfigured) {
      try {
        const message = memoryNestAction(body);
        return NextResponse.json({ ok: true, message, demo: true });
      } catch (error) {
        return NextResponse.json({ error: error instanceof Error ? error.message : "ذخیره اطلاعات انجام نشد. دوباره تلاش کنید." }, { status: 400 });
      }
    }
    await ensureSeeded();
    const action = text(body.action);
    let message = "تغییرات با موفقیت ذخیره شد";

    switch (action) {
      case "attendance": {
        const id = number(body.childId); const status = text(body.status);
        if (!id || !["present", "late", "absent"].includes(status)) return NextResponse.json({ error: "وضعیت حضور معتبر نیست" }, { status: 400 });
        const existing = await db.select().from(s.attendance).where(eq(s.attendance.childId, id));
        const current = existing.find((row) => row.date === "۱۴۰۴/۰۹/۲۴");
        if (current) await db.update(s.attendance).set({ status, checkIn: status === "absent" ? null : status === "late" ? "۰۸:۴۵" : "۰۷:۵۰" }).where(eq(s.attendance.id, current.id));
        else await db.insert(s.attendance).values({ childId: id, date: "۱۴۰۴/۰۹/۲۴", status, checkIn: status === "absent" ? null : "۰۷:۵۰" });
        message = "وضعیت حضور کودک به‌روزرسانی شد";
        await audit("attendance", message, body); break;
      }
      case "bulk-attendance": {
        const ids = Array.isArray(body.childIds) ? body.childIds.map(number) : [];
        const status = text(body.status);
        if (!["present", "late", "absent"].includes(status)) return NextResponse.json({ error: "وضعیت معتبر نیست" }, { status: 400 });
        for (const id of ids) {
          const existing = await db.select().from(s.attendance).where(eq(s.attendance.childId, id));
          const current = existing.find((row) => row.date === "۱۴۰۴/۰۹/۲۴");
          if (current) await db.update(s.attendance).set({ status, checkIn: status === "absent" ? null : "۰۷:۵۰" }).where(eq(s.attendance.id, current.id));
          else await db.insert(s.attendance).values({ childId: id, date: "۱۴۰۴/۰۹/۲۴", status, checkIn: status === "absent" ? null : "۰۷:۵۰" });
        }
        message = `وضعیت ${ids.length} کودک به‌روزرسانی شد`; await audit("bulk-attendance", message, body); break;
      }
      case "task": {
        const id = number(body.id); const done = Boolean(body.done);
        if (!id) return NextResponse.json({ error: "شناسه وظیفه معتبر نیست" }, { status: 400 });
        await db.update(s.tasks).set({ done }).where(eq(s.tasks.id, id));
        message = done ? "وظیفه تکمیل شد" : "وظیفه به حالت بازگشت"; break;
      }
      case "message": {
        const value = text(body.text); const role = text(body.role) || "parent";
        if (!value) return NextResponse.json({ error: "متن پیام نمی‌تواند خالی باشد" }, { status: 400 });
        const now = new Date(); const time = `${fa(now.getHours().toString().padStart(2, "0"))}:${fa(now.getMinutes().toString().padStart(2, "0"))}`;
        await db.insert(s.messages).values({ sender: role === "parent" ? "شما" : role === "manager" ? "شما" : "مریم رضایی", role, text: value, time, read: role !== "teacher" });
        message = "پیام ارسال شد"; await audit("message", message, body); break;
      }
      case "read-messages": {
        await db.update(s.messages).set({ read: true }); message = "اعلان‌ها خوانده شدند"; break;
      }
      case "invoice-pay": {
        const id = number(body.id);
        if (!id) return NextResponse.json({ error: "صورتحساب معتبر نیست" }, { status: 400 });
        await db.update(s.invoices).set({ status: "paid", paidAt: "۱۴۰۴/۰۹/۲۴" }).where(eq(s.invoices.id, id));
        message = "پرداخت با موفقیت ثبت شد"; await audit("payment", message, body); break;
      }
      case "report-status": {
        const id = number(body.id); const status = text(body.status);
        if (!id || !["published", "draft"].includes(status)) return NextResponse.json({ error: "وضعیت گزارش معتبر نیست" }, { status: 400 });
        await db.update(s.dailyReports).set({ status }).where(eq(s.dailyReports.id, id));
        message = status === "published" ? "گزارش برای والدین منتشر شد" : "گزارش به پیش‌نویس بازگشت"; break;
      }
      case "report-update": {
        const id = number(body.id);
        if (!id) return NextResponse.json({ error: "گزارش معتبر نیست" }, { status: 400 });
        await db.update(s.dailyReports).set({ mood: text(body.mood), meal: text(body.meal), sleep: text(body.sleep), hygiene: text(body.hygiene), activities: text(body.activities), note: text(body.note), status: text(body.status) === "published" ? "published" : "draft" }).where(eq(s.dailyReports.id, id));
        message = "گزارش روزانه ذخیره شد"; break;
      }
      case "enrollment": {
        const id = number(body.id); const status = text(body.status);
        if (!id || !["approved", "review", "new"].includes(status)) return NextResponse.json({ error: "وضعیت معتبر نیست" }, { status: 400 });
        await db.update(s.enrollmentRequests).set({ status }).where(eq(s.enrollmentRequests.id, id));
        message = status === "approved" ? "درخواست ثبت‌نام تأیید شد" : "وضعیت درخواست به‌روزرسانی شد"; break;
      }
      case "event-create": {
        const title = text(body.title); const date = text(body.date);
        if (!title || !date) return NextResponse.json({ error: "عنوان و تاریخ رویداد الزامی است" }, { status: 400 });
        await db.insert(s.events).values({ title, date, time: text(body.time) || "۱۰:۰۰", location: text(body.location) || "محوطه مهد", category: text(body.category) || "آموزشی", description: text(body.description), color: text(body.color) || "green" });
        message = "رویداد جدید ایجاد شد"; await audit("event", message, body); break;
      }
      case "child-create": {
        const name = text(body.name); const parentName = text(body.parentName); const phone = text(body.phone);
        if (!name || !parentName || !phone) return NextResponse.json({ error: "نام کودک، نام والد و شماره تماس الزامی است" }, { status: 400 });
        await db.insert(s.children).values({ name, family: text(body.family) || "—", age: number(body.age) || 4, classroom: text(body.classroom) || "آفتاب", branch: "شعبه سعادت‌آباد", parentName, phone, enrolledAt: "۱۴۰۴/۰۹/۲۴", status: "active", allergies: text(body.allergies) || null });
        message = "پرونده کودک جدید ایجاد شد"; await audit("child-create", message, body); break;
      }
      case "incident-create": {
        const title = text(body.title); const description = text(body.description);
        if (!title || !description) return NextResponse.json({ error: "عنوان و شرح حادثه الزامی است" }, { status: 400 });
        await db.insert(s.incidents).values({ childId: number(body.childId) || null, title, description, severity: text(body.severity) || "low", status: "open", time: "همین حالا" });
        message = "گزارش حادثه ثبت و برای مدیر ارسال شد"; await audit("incident", message, body); break;
      }
      case "incident-resolve": {
        const id = number(body.id); if (!id) return NextResponse.json({ error: "حادثه معتبر نیست" }, { status: 400 });
        await db.update(s.incidents).set({ status: "resolved" }).where(eq(s.incidents.id, id)); message = "حادثه رسیدگی‌شده علامت خورد"; break;
      }
      case "meal-record": {
        const id = number(body.childId); const meal = text(body.meal);
        if (!id || !meal) return NextResponse.json({ error: "کودک و مقدار غذا را انتخاب کنید" }, { status: 400 });
        const report = await childDayReport(id);
        await db.update(s.dailyReports).set({ meal }).where(eq(s.dailyReports.id, report.id));
        message = "وعده غذایی ثبت شد"; break;
      }
      case "quick-record": {
        const id = number(body.childId); const field = text(body.field); const value = text(body.value);
        if (!id || !["sleep", "hygiene", "activities"].includes(field) || !value) return NextResponse.json({ error: "اطلاعات ثبت سریع معتبر نیست" }, { status: 400 });
        const report = await childDayReport(id);
        await db.update(s.dailyReports).set({ [field]: value }).where(eq(s.dailyReports.id, report.id));
        message = field === "sleep" ? "خواب کودک ثبت شد" : field === "hygiene" ? "وضعیت بهداشت ثبت شد" : "فعالیت آموزشی ثبت شد";
        await audit("quick-record", message, body); break;
      }
      case "report-upsert": {
        const id = number(body.childId);
        if (!id) return NextResponse.json({ error: "کودک گزارش معتبر نیست" }, { status: 400 });
        const report = await childDayReport(id);
        await db.update(s.dailyReports).set({ mood: text(body.mood) || "—", meal: text(body.meal) || "—", sleep: text(body.sleep) || "—", hygiene: text(body.hygiene) || "—", activities: text(body.activities) || "—", note: text(body.note), status: text(body.status) === "published" ? "published" : "draft" }).where(eq(s.dailyReports.id, report.id));
        message = "گزارش روزانه کودک ذخیره شد"; break;
      }
      case "safe-pickup": {
        const code = text(body.code).replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)));
        if (code !== "4826") return NextResponse.json({ error: "کد تحویل معتبر نیست. کد نمونه: ۴۸۲۶" }, { status: 400 });
        message = "هویت تحویل‌گیرنده تأیید شد؛ تحویل کودک مجاز است"; await audit("safe-pickup", message, body); break;
      }
      case "enrollment-request": {
        const childName = text(body.childName); const parentName = text(body.parentName); const phone = text(body.phone);
        if (!childName || !parentName || !phone) return NextResponse.json({ error: "نام کودک، نام والد و شماره تماس الزامی است" }, { status: 400 });
        await db.insert(s.enrollmentRequests).values({ childName, parentName, phone, classroom: text(body.classroom) || "آفتاب", status: "new", date: "۱۴۰۴/۰۹/۲۴" });
        message = "درخواست ثبت‌نام شما با موفقیت ثبت شد. به‌زودی با شما تماس می‌گیریم"; await audit("enrollment-request", message, body); break;
      }
      case "settings": {
        message = "تنظیمات با موفقیت ذخیره شد"; await audit("settings", message, body); break;
      }
      default: return NextResponse.json({ error: "عملیات شناخته نشد" }, { status: 400 });
    }
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true, message });
  } catch (error) {
    console.error("NEST action failed", error);
    // If the database went away mid-request (expired sandbox), still serve the demo gracefully.
    try {
      const retryBody = (await request.clone().json().catch(() => null)) as Payload | null;
      if (retryBody) {
        const message = memoryNestAction(retryBody);
        return NextResponse.json({ ok: true, message, demo: true });
      }
    } catch {
      /* fall through */
    }
    return NextResponse.json({ error: "ذخیره اطلاعات انجام نشد. دوباره تلاش کنید." }, { status: 500 });
  }
}
