import type { NestData, SharedLink } from "@/lib/types";

/**
 * In-memory demo dataset.
 * Used when DATABASE_URL is not configured (public demo deploys)
 * or when the database is unreachable, so the app never shows a 500/403
 * to someone opening a shared link.
 */

const photos = [
  "https://images.pexels.com/photos/17889245/pexels-photo-17889245.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
  "https://images.pexels.com/photos/21967202/pexels-photo-21967202.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
  "https://images.pexels.com/photos/9521677/pexels-photo-9521677.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
  "https://images.pexels.com/photos/29790577/pexels-photo-29790577.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
  "https://images.pexels.com/photos/21967199/pexels-photo-21967199.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
  "https://images.pexels.com/photos/21967195/pexels-photo-21967195.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
];
const memoryImages = [
  "https://images.pexels.com/photos/8535198/pexels-photo-8535198.jpeg?auto=compress&cs=tinysrgb&w=900",
  "https://images.pexels.com/photos/8422132/pexels-photo-8422132.jpeg?auto=compress&cs=tinysrgb&w=900",
  "https://images.pexels.com/photos/8364069/pexels-photo-8364069.jpeg?auto=compress&cs=tinysrgb&w=900",
  "https://images.pexels.com/photos/8363576/pexels-photo-8363576.jpeg?auto=compress&cs=tinysrgb&w=900",
  "https://images.pexels.com/photos/8441840/pexels-photo-8441840.jpeg?auto=compress&cs=tinysrgb&w=900",
  "https://images.pexels.com/photos/8422164/pexels-photo-8422164.jpeg?auto=compress&cs=tinysrgb&w=900",
];

function buildSeed(): NestData {
  return {
    children: [
      { id: 1, name: "آوا", family: "محمدی", age: 5, classroom: "آفتاب", branch: "شعبه سعادت‌آباد", status: "active", avatar: photos[0], parentName: "نگار محمدی", phone: "۰۹۱۲ ۴۴۵ ۸۸۲۱", allergies: "حساسیت به مغز گردو", enrolledAt: "۱۴۰۳/۰۶/۱۵" },
      { id: 2, name: "آرمان", family: "رضایی", age: 4, classroom: "آفتاب", branch: "شعبه سعادت‌آباد", status: "active", avatar: photos[1], parentName: "مریم رضایی", phone: "۰۹۱۹ ۲۱۰ ۳۴۷۸", allergies: null, enrolledAt: "۱۴۰۳/۰۷/۰۲" },
      { id: 3, name: "نیلوفر", family: "کریمی", age: 5, classroom: "شقایق", branch: "شعبه سعادت‌آباد", status: "active", avatar: photos[2], parentName: "الهام کریمی", phone: "۰۹۳۵ ۷۷۶ ۱۰۲۴", allergies: null, enrolledAt: "۱۴۰۳/۰۶/۱۰" },
      { id: 4, name: "کوثر", family: "احمدی", age: 3, classroom: "شقایق", branch: "شعبه سعادت‌آباد", status: "active", avatar: photos[3], parentName: "سمیه احمدی", phone: "۰۹۱۲ ۸۹۰ ۴۵۶۷", allergies: null, enrolledAt: "۱۴۰۴/۰۴/۲۰" },
      { id: 5, name: "دامون", family: "حسینی", age: 4, classroom: "نیلوفر", branch: "شعبه سعادت‌آباد", status: "active", avatar: photos[4], parentName: "پریسا حسینی", phone: "۰۹۳۸ ۲۲۰ ۹۹۱۱", allergies: null, enrolledAt: "۱۴۰۳/۰۸/۰۵" },
      { id: 6, name: "بنیامین", family: "موسوی", age: 5, classroom: "نیلوفر", branch: "شعبه سعادت‌آباد", status: "active", avatar: photos[5], parentName: "زهرا موسوی", phone: "۰۹۱۰ ۵۶۷ ۲۳۴۵", allergies: null, enrolledAt: "۱۴۰۳/۰۶/۲۲" },
      { id: 7, name: "هستی", family: "صادقی", age: 4, classroom: "آفتاب", branch: "شعبه سعادت‌آباد", status: "active", avatar: photos[2], parentName: "بهاره صادقی", phone: "۰۹۱۲ ۳۴۵ ۶۷۸۹", allergies: null, enrolledAt: "۱۴۰۳/۰۷/۱۸" },
      { id: 8, name: "رادین", family: "نوری", age: 3, classroom: "شقایق", branch: "شعبه سعادت‌آباد", status: "active", avatar: photos[1], parentName: "شادی نوری", phone: "۰۹۳۶ ۸۷۶ ۵۴۳۲", allergies: null, enrolledAt: "۱۴۰۴/۰۵/۰۱" },
    ],
    attendance: [
      ...[1, 2, 3, 4, 5, 6, 7, 8].map((childId, i) => ({
        id: i + 1, childId, date: "۱۴۰۴/۰۹/۲۴",
        status: i === 2 ? "absent" : i === 1 ? "late" : "present",
        checkIn: i === 2 ? null : i === 1 ? "۰۸:۴۵" : "۰۷:۵۰", checkOut: null as string | null,
      })),
      ...[1, 2, 3, 4, 5, 6, 7, 8].map((childId, i) => ({
        id: i + 9, childId, date: "۱۴۰۴/۰۹/۲۳", status: "present", checkIn: "۰۷:۵۵" as string | null, checkOut: "۱۶:۳۰" as string | null,
      })),
    ],
    reports: [
      { id: 1, childId: 1, date: "۱۴۰۴/۰۹/۲۳", mood: "شاد و پرانرژی", meal: "ناهار را کامل خورد", sleep: "۴۵ دقیقه خواب آرام", hygiene: "مستقل و بدون کمکی", activities: "کارگاه رنگ‌آمیزی، بازی بلوک، مطالعه قصه", note: "آوا امروز در فعالیت گروهی نقش رهبری داشت و به دیگران کمک کرد. اجرای حرکات هماهنگ را تمرین کنیم.", teacher: "مریم رضایی", status: "published" },
      { id: 2, childId: 2, date: "۱۴۰۴/۰۹/۲۳", mood: "آرام", meal: "نصف ناهار", sleep: "۳۰ دقیقه", hygiene: "با یادآوری", activities: "بازی هماهنگی، کلاس موسیقی", note: "آرمان بیشتر وقت خود را با بلوک گذراند. پیاده‌روی بعد از ناهار را ادامه دهیم.", teacher: "مریم رضایی", status: "published" },
      { id: 3, childId: 1, date: "۱۴۰۴/۰۹/۲۴", mood: "پرانرژی", meal: "صبحانه کامل", sleep: "—", hygiene: "—", activities: "فعالیت علمی «رشد گیاه»", note: "پیش‌نویس گزارش توسط معلم ثبت شده است.", teacher: "مریم رضایی", status: "draft" },
    ],
    messages: [
      { id: 1, sender: "مریم رضایی", role: "teacher", text: "سلام خانم محمدی، آوا امروز خیلی خوب بود. در کارگاه رنگ‌آمیزی رنگ‌های ترکیبی را یاد گرفت و به بچه‌ها کمک کرد. 🌿", time: "۱۰:۳۲", read: true },
      { id: 2, sender: "شما", role: "parent", text: "سلام ممنون از خانم رضایی، خیلی خوشحال شدم. شب بهش می‌گم.", time: "۱۰:۴۵", read: true },
      { id: 3, sender: "مریم رضایی", role: "teacher", text: "عالیه! فردا جشن پایان پاییز هست، لطفاً لباس راحت بفرستید.", time: "۱۱:۰۲", read: false },
      { id: 4, sender: "مدیر مهد", role: "manager", text: "گزارش عملکرد شهریور برای همه والدین در بخش اطلاعیه‌ها قرار گرفت.", time: "دیروز", read: true },
    ],
    invoices: [
      { id: 1, childId: 1, title: "شهریه مهر ۱۴۰۴", amount: 4200000, dueDate: "۱۴۰۴/۰۹/۲۵", status: "unpaid", paidAt: null },
      { id: 2, childId: 1, title: "شهریه شهریور ۱۴۰۴", amount: 4200000, dueDate: "۱۴۰۴/۰۸/۲۵", status: "paid", paidAt: "۱۴۰۴/۰۸/۲۱" },
      { id: 3, childId: 2, title: "شهریه مهر ۱۴۰۴", amount: 3800000, dueDate: "۱۴۰۴/۰۹/۲۵", status: "unpaid", paidAt: null },
      { id: 4, childId: 3, title: "شهریه مهر ۱۴۰۴", amount: 4200000, dueDate: "۱۴۰۴/۰۹/۲۵", status: "paid", paidAt: "۱۴۰۴/۰۹/۱۲" },
      { id: 5, childId: 4, title: "شهریه مهر ۱۴۰۴", amount: 3500000, dueDate: "۱۴۰۴/۰۹/۲۵", status: "unpaid", paidAt: null },
      { id: 6, childId: 5, title: "شهریه مهر ۱۴۰۴", amount: 3800000, dueDate: "۱۴۰۴/۰۹/۲۵", status: "paid", paidAt: "۱۴۰۴/۰۹/۱۰" },
    ],
    events: [
      { id: 1, title: "جشن پایان پاییز", date: "۱۴۰۴/۰۹/۲۵", time: "۱۶:۰۰ تا ۱۸:۰۰", location: "محوطه مهد کودک نِست", category: "آموزشی", description: "یک عصر پر از بازی، موسیقی و نمایش بچه‌ها. حضور والدین همراه با لباس راحت و یک میان‌وعده خانگی ضروری است.", color: "peach" },
      { id: 2, title: "دیدار مربیان با والدین", date: "۱۴۰۴/۰۹/۲۸", time: "۰۹:۰۰ تا ۱۳:۰۰", location: "شعبه سعادت‌آباد", category: "دیدار", description: "فرصت گفت‌وگوی فردی درباره روند رشد، یادگیری و برنامه ماه آینده هر کودک.", color: "lilac" },
      { id: 3, title: "کارگاه علوم کوچک", date: "۱۴۰۴/۱۰/۰۲", time: "۱۰:۰۰ تا ۱۱:۳۰", location: "کلاس آفتاب", category: "آموزشی", description: "کشت نشا و شناخت مراحل رشد گیاهان با مواد طبیعی.", color: "green" },
      { id: 4, title: "روز سالمندان", date: "۱۴۰۴/۱۰/۰۶", time: "۰۸:۳۰ تا ۱۰:۰۰", location: "سالن اصلی", category: "فرهنگی", description: "آماده‌سازی کارت‌های تبریک و اجرای سرود گروهی برای پدربزرگ‌ها و مادربزرگ‌ها.", color: "blue" },
    ],
    tasks: [
      { id: 1, title: "ثبت حضور و غیاب کلاس آفتاب", subtitle: "۱۶ کودک · ۱۴ حاضر", time: "۰۸:۱۵", done: true, type: "attendance" },
      { id: 2, title: "تکمیل گزارش روزانه آوا", subtitle: "پیش‌نویس ذخیره شده", time: "۱۵:۳۰", done: false, type: "report" },
      { id: 3, title: "ثبت وعده ناهار", subtitle: "۲ کودک باقی‌مانده", time: "۱۲:۳۰", done: false, type: "meal" },
      { id: 4, title: "بارگذاری عکس فعالیت علمی", subtitle: "۳ عکس آماده انتشار", time: "۱۴:۰۰", done: true, type: "photo" },
      { id: 5, title: "بررسی برنامه هفته آینده", subtitle: "موضوع: پاییز و طبیعت", time: "۱۶:۰۰", done: false, type: "plan" },
    ],
    announcements: [
      { id: 1, title: "جشن پایان پاییز، فردا!", body: "فردا از ساعت ۱۶ تا ۱۸ در محوطه مهد برگزار می‌شود. همراه با بچه‌ها شرکت کنید.", tag: "رویداد", time: "۱ ساعت پیش", important: true },
      { id: 2, title: "برنامه غذایی ماه مهر", body: "منوی جدید با تمرکز بر محصولات فصل و کاهش قند منتشر شد.", tag: "تغذیه", time: "دیروز", important: false },
      { id: 3, title: "گزارش ارزشیابی رشد", body: "گزارش تکمیل‌شده مهارت‌های کودک شما آماده مشاهده است.", tag: "آموزش", time: "۲ روز پیش", important: false },
    ],
    milestones: [
      { id: 1, childId: 1, title: "اولین جمله‌های کامل", category: "زبان و گفتار", date: "۱۴۰۴/۰۶/۱۲", description: "آوا با اطمینان از خودش داستان کوتاه سه‌جمله‌ای تعریف کرد.", progress: 90 },
      { id: 2, childId: 1, title: "همکاری در بازی گروهی", category: "مهارت اجتماعی", date: "۱۴۰۴/۰۷/۰۸", description: "در ساخت شهر بازی، نقش تقسیم کار را با دوستان به اشتراک گذاشت.", progress: 80 },
      { id: 3, childId: 1, title: "شناسایی الگوهای پیچیده", category: "تفکر ریاضی", date: "۱۴۰۴/۰۸/۲۰", description: "آوا الگوی رنگ‌های سه‌مرحله‌ای را ساخت و ادامه داد.", progress: 75 },
      { id: 4, childId: 1, title: "خودگردانی در تهیه وسایل", category: "استقلال", date: "۱۴۰۴/۰۹/۰۳", description: "کفش و ژاکت خود را بدون کمک پوشید و مرتب کرد.", progress: 95 },
      { id: 5, childId: 1, title: "نوشتن حرف اول", category: "زبان و نوشتار", date: "۱۴۰۴/۰۹/۱۸", description: "حرف «آ» را با مداد رنگی و کمک کوچک معلم نوشت.", progress: 60 },
    ],
    memories: [
      { id: 1, childId: 1, title: "رنگ‌های پاییز", date: "۱۴۰۴/۰۹/۲۳", image: memoryImages[0], category: "فنون" },
      { id: 2, childId: 1, title: "اولین نمایش", date: "۱۴۰۴/۰۹/۱۰", image: memoryImages[3], category: "خاطره" },
      { id: 3, childId: 1, title: "کلاس موسیقی", date: "۱۴۰۴/۰۸/۲۹", image: memoryImages[1], category: "آموزش" },
      { id: 4, childId: 1, title: "باغچه ما", date: "۱۴۰۴/۰۸/۱۴", image: memoryImages[2], category: "طبیعت" },
      { id: 5, childId: 1, title: "روز ورزش", date: "۱۴۰۴/۰۷/۲۴", image: memoryImages[4], category: "فعالیت" },
      { id: 6, childId: 1, title: "داستان و قصه", date: "۱۴۰۴/۰۷/۰۵", image: memoryImages[5], category: "آموزش" },
    ],
    incidents: [
      { id: 1, childId: 2, title: "حادثه جزئی در حیاط", description: "آرمان هنگام دویدن سکندست خورد. با یخ‌داقل و رسیدگی اولیه، وضعیت بهتر شد و والدین مطلع شدند.", severity: "low", status: "resolved", time: "امروز، ۱۱:۲۰" },
      { id: 2, childId: 4, title: "حساسیت غذایی", description: "کوثر پس از مصرف میان‌وعده علائم خفيف قرمزی ابرو داشت. به مدیر و والدین اطلاع داده شد.", severity: "medium", status: "open", time: "دیروز، ۱۵:۱۰" },
    ],
    staff: [
      { id: 1, name: "مریم رضایی", role: "معلم کلاس آفتاب", classroom: "آفتاب", status: "present", shift: "۰۷:۳۰ تا ۱۶:۰۰" },
      { id: 2, name: "الهام کریمی", role: "معلم کلاس شقایق", classroom: "شقایق", status: "present", shift: "۰۷:۳۰ تا ۱۶:۰۰" },
      { id: 3, name: "زهرا موسوی", role: "معلم کلاس نیلوفر", classroom: "نیلوفر", status: "present", shift: "۰۸:۰۰ تا ۱۶:۰۰" },
      { id: 4, name: "سارا احمدی", role: "مدیر مهد", classroom: null, status: "present", shift: "۰۷:۰۰ تا ۱۷:۰۰" },
      { id: 5, name: "رضا مرادی", role: "پشتیبان و نگهبان", classroom: null, status: "leave", shift: "۰۷:۰۰ تا ۱۵:۰۰" },
      { id: 6, name: "نیلوفر صمدی", role: "آشپز", classroom: null, status: "present", shift: "۰۶:۳۰ تا ۱۵:۰۰" },
    ],
    enrollment: [
      { id: 1, childName: "یاسمن مرادی", parentName: "فاطمه مرادی", phone: "۰۹۱۲ ۷۷۷ ۲۲۱۱", classroom: "شقایق", status: "new", date: "۱۴۰۴/۰۹/۲۳" },
      { id: 2, childName: "سام رستمی", parentName: "کیان رستمی", phone: "۰۹۳۵ ۴۴۴ ۸۸۹۹", classroom: "آفتاب", status: "new", date: "۱۴۰۴/۰۹/۲۲" },
      { id: 3, childName: "مهسا قاسمی", parentName: "مرجان قاسمی", phone: "۰۹۱۰ ۳۳۳ ۶۶۷۷", classroom: "نیلوفر", status: "review", date: "۱۴۰۴/۰۹/۲۰" },
    ],
  };
}

type MemoryStore = { data: NestData; links: SharedLink[]; seq: Record<string, number> };

const globalStore = globalThis as typeof globalThis & { __nestMemory?: MemoryStore };

function getStore(): MemoryStore {
  if (!globalStore.__nestMemory) {
    globalStore.__nestMemory = {
      data: buildSeed(),
      links: [],
      seq: { child: 100, attendance: 100, report: 100, message: 100, invoice: 100, event: 100, task: 100, incident: 100, enrollment: 100, link: 1 },
    };
  }
  return globalStore.__nestMemory;
}

export function getMemoryData(): NestData {
  return getStore().data;
}

export function getMemoryLinks(): SharedLink[] {
  return [...getStore().links].reverse();
}

function nextId(key: string): number {
  const store = getStore();
  store.seq[key] = (store.seq[key] || 100) + 1;
  return store.seq[key];
}

/* ---------- shared links (demo) ---------- */

export function memoryShareCreate(input: { resourceType: string; resourceId: number; title: string; createdBy: string; expiresInDays: string }): SharedLink {
  const store = getStore();
  if (input.expiresInDays === "never") {
    const reuse = store.links.find((l) => l.active && l.resourceType === input.resourceType && l.resourceId === input.resourceId && !l.expiresAt);
    if (reuse) return reuse;
  }
  const alphabet = "abcdefghjkmnpqrstuvwxyz23456789";
  let token = "";
  const bytes = new Uint8Array(10);
  crypto.getRandomValues(bytes);
  for (let i = 0; i < 10; i++) token += alphabet[bytes[i] % alphabet.length];
  let expiresAt: Date | null = null;
  if (input.expiresInDays !== "never") {
    const days = Math.max(1, Math.min(90, Number(input.expiresInDays) || 7));
    expiresAt = new Date(Date.now() + days * 86400000);
  }
  const link: SharedLink = {
    id: nextId("link"), resourceType: input.resourceType, resourceId: input.resourceId, token,
    title: input.title.slice(0, 120), createdBy: input.createdBy.slice(0, 60) || "مدیر مهد",
    expiresAt, active: true, viewCount: 0, createdAt: new Date(),
  };
  store.links.push(link);
  return link;
}

export function memoryShareRevoke(token: string): void {
  const link = getStore().links.find((l) => l.token === token);
  if (link) link.active = false;
}

export function memoryGetLink(token: string): SharedLink | null {
  return getStore().links.find((l) => l.token === token) || null;
}

export function memoryTouchLink(token: string): void {
  const link = memoryGetLink(token);
  if (link) link.viewCount += 1;
}

/* ---------- NEST actions (demo) ---------- */

type Payload = Record<string, unknown>;
const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const num = (v: unknown) => (typeof v === "number" ? v : Number(v));
const TODAY = "۱۴۰۴/۰۹/۲۴";

function memoryChildDayReport(childId: number) {
  const data = getStore().data;
  const found = data.reports.find((r) => r.childId === childId && r.date === TODAY);
  if (found) return found;
  const created = { id: nextId("report"), childId, date: TODAY, mood: "—", meal: "—", sleep: "—", hygiene: "—", activities: "—", note: "", teacher: "مریم رضایی", status: "draft" };
  data.reports.push(created);
  return created;
}

function setAttendance(childId: number, status: string) {
  const data = getStore().data;
  const found = data.attendance.find((a) => a.childId === childId && a.date === TODAY);
  const checkIn = status === "absent" ? null : status === "late" ? "۰۸:۴۵" : "۰۷:۵۰";
  if (found) { found.status = status; found.checkIn = checkIn; }
  else data.attendance.push({ id: nextId("attendance"), childId, date: TODAY, status, checkIn, checkOut: null });
}

export function memoryNestAction(body: Payload): string {
  const data = getStore().data;
  const action = text(body.action);
  switch (action) {
    case "attendance": {
      const id = num(body.childId); const status = text(body.status);
      if (!id || !["present", "late", "absent"].includes(status)) throw new Error("وضعیت حضور معتبر نیست");
      setAttendance(id, status);
      return "وضعیت حضور کودک به‌روزرسانی شد";
    }
    case "bulk-attendance": {
      const ids = Array.isArray(body.childIds) ? body.childIds.map(num) : [];
      const status = text(body.status);
      if (!["present", "late", "absent"].includes(status)) throw new Error("وضعیت معتبر نیست");
      ids.forEach((id) => setAttendance(id, status));
      return `وضعیت ${ids.length} کودک به‌روزرسانی شد`;
    }
    case "task": {
      const id = num(body.id); const done = Boolean(body.done);
      const task = data.tasks.find((t) => t.id === id);
      if (!task) throw new Error("شناسه وظیفه معتبر نیست");
      task.done = done;
      return done ? "وظیفه تکمیل شد" : "وظیفه به حالت بازگشت";
    }
    case "message": {
      const value = text(body.text); const role = text(body.role) || "parent";
      if (!value) throw new Error("متن پیام نمی‌تواند خالی باشد");
      data.messages.push({ id: nextId("message"), sender: role === "teacher" ? "مریم رضایی" : "شما", role, text: value, time: "همین حالا", read: role !== "teacher" });
      return "پیام ارسال شد";
    }
    case "read-messages": {
      data.messages.forEach((m) => { m.read = true; });
      return "اعلان‌ها خوانده شدند";
    }
    case "invoice-pay": {
      const invoice = data.invoices.find((i) => i.id === num(body.id));
      if (!invoice) throw new Error("صورتحساب معتبر نیست");
      invoice.status = "paid"; invoice.paidAt = TODAY;
      return "پرداخت با موفقیت ثبت شد";
    }
    case "report-status": {
      const report = data.reports.find((r) => r.id === num(body.id));
      const status = text(body.status);
      if (!report || !["published", "draft"].includes(status)) throw new Error("وضعیت گزارش معتبر نیست");
      report.status = status;
      return status === "published" ? "گزارش برای والدین منتشر شد" : "گزارش به پیش‌نویس بازگشت";
    }
    case "report-update": {
      const report = data.reports.find((r) => r.id === num(body.id));
      if (!report) throw new Error("گزارش معتبر نیست");
      report.mood = text(body.mood); report.meal = text(body.meal); report.sleep = text(body.sleep);
      report.hygiene = text(body.hygiene); report.activities = text(body.activities); report.note = text(body.note);
      report.status = text(body.status) === "published" ? "published" : "draft";
      return "گزارش روزانه ذخیره شد";
    }
    case "enrollment": {
      const req = data.enrollment.find((e) => e.id === num(body.id));
      const status = text(body.status);
      if (!req || !["approved", "review", "new"].includes(status)) throw new Error("وضعیت معتبر نیست");
      req.status = status;
      return status === "approved" ? "درخواست ثبت‌نام تأیید شد" : "وضعیت درخواست به‌روزرسانی شد";
    }
    case "event-create": {
      const title = text(body.title); const date = text(body.date);
      if (!title || !date) throw new Error("عنوان و تاریخ رویداد الزامی است");
      data.events.push({ id: nextId("event"), title, date, time: text(body.time) || "۱۰:۰۰", location: text(body.location) || "محوطه مهد", category: text(body.category) || "آموزشی", description: text(body.description), color: text(body.color) || "green" });
      return "رویداد جدید ایجاد شد";
    }
    case "child-create": {
      const name = text(body.name); const parentName = text(body.parentName); const phone = text(body.phone);
      if (!name || !parentName || !phone) throw new Error("نام کودک، نام والد و شماره تماس الزامی است");
      data.children.push({ id: nextId("child"), name, family: text(body.family) || "—", age: num(body.age) || 4, classroom: text(body.classroom) || "آفتاب", branch: "شعبه سعادت‌آباد", status: "active", avatar: null, parentName, phone, allergies: text(body.allergies) || null, enrolledAt: TODAY });
      return "پرونده کودک جدید ایجاد شد";
    }
    case "incident-create": {
      const title = text(body.title); const description = text(body.description);
      if (!title || !description) throw new Error("عنوان و شرح حادثه الزامی است");
      data.incidents.push({ id: nextId("incident"), childId: num(body.childId) || null, title, description, severity: text(body.severity) || "low", status: "open", time: "همین حالا" });
      return "گزارش حادثه ثبت و برای مدیر ارسال شد";
    }
    case "incident-resolve": {
      const incident = data.incidents.find((i) => i.id === num(body.id));
      if (!incident) throw new Error("حادثه معتبر نیست");
      incident.status = "resolved";
      return "حادثه رسیدگی‌شده علامت خورد";
    }
    case "meal-record": {
      const id = num(body.childId); const meal = text(body.meal);
      if (!id || !meal) throw new Error("کودک و مقدار غذا را انتخاب کنید");
      memoryChildDayReport(id).meal = meal;
      return "وعده غذایی ثبت شد";
    }
    case "quick-record": {
      const id = num(body.childId); const field = text(body.field); const value = text(body.value);
      if (!id || !["sleep", "hygiene", "activities"].includes(field) || !value) throw new Error("اطلاعات ثبت سریع معتبر نیست");
      const report = memoryChildDayReport(id);
      (report as unknown as Record<string, string>)[field] = value;
      return field === "sleep" ? "خواب کودک ثبت شد" : field === "hygiene" ? "وضعیت بهداشت ثبت شد" : "فعالیت آموزشی ثبت شد";
    }
    case "report-upsert": {
      const id = num(body.childId);
      if (!id) throw new Error("کودک گزارش معتبر نیست");
      const report = memoryChildDayReport(id);
      report.mood = text(body.mood) || "—"; report.meal = text(body.meal) || "—"; report.sleep = text(body.sleep) || "—";
      report.hygiene = text(body.hygiene) || "—"; report.activities = text(body.activities) || "—"; report.note = text(body.note);
      report.status = text(body.status) === "published" ? "published" : "draft";
      return "گزارش روزانه کودک ذخیره شد";
    }
    case "safe-pickup": {
      const code = text(body.code).replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)));
      if (code !== "4826") throw new Error("کد تحویل معتبر نیست. کد نمونه: ۴۸۲۶");
      return "هویت تحویل‌گیرنده تأیید شد؛ تحویل کودک مجاز است";
    }
    case "enrollment-request": {
      const childName = text(body.childName); const parentName = text(body.parentName); const phone = text(body.phone);
      if (!childName || !parentName || !phone) throw new Error("نام کودک، نام والد و شماره تماس الزامی است");
      data.enrollment.push({ id: nextId("enrollment"), childName, parentName, phone, classroom: text(body.classroom) || "آفتاب", status: "new", date: TODAY });
      return "درخواست ثبت‌نام شما با موفقیت ثبت شد. به‌زودی با شما تماس می‌گیریم";
    }
    case "settings":
      return "تنظیمات با موفقیت ذخیره شد";
    default:
      throw new Error("عملیات شناخته نشد");
  }
}
