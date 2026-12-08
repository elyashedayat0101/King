import { db, isDatabaseConfigured } from "@/db";
import * as s from "@/db/schema";

const photos = [
  "https://images.pexels.com/photos/17889245/pexels-photo-17889245.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
  "https://images.pexels.com/photos/21967202/pexels-photo-21967202.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
  "https://images.pexels.com/photos/9521677/pexels-photo-9521677.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
  "https://images.pexels.com/photos/29790577/pexels-photo-29790577.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
  "https://images.pexels.com/photos/21967199/pexels-photo-21967199.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
  "https://images.pexels.com/photos/21967195/pexels-photo-21967195.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
];
const memories = [
  "https://images.pexels.com/photos/8535198/pexels-photo-8535198.jpeg?auto=compress&cs=tinysrgb&w=900",
  "https://images.pexels.com/photos/8422132/pexels-photo-8422132.jpeg?auto=compress&cs=tinysrgb&w=900",
  "https://images.pexels.com/photos/8364069/pexels-photo-8364069.jpeg?auto=compress&cs=tinysrgb&w=900",
  "https://images.pexels.com/photos/8363576/pexels-photo-8363576.jpeg?auto=compress&cs=tinysrgb&w=900",
  "https://images.pexels.com/photos/8441840/pexels-photo-8441840.jpeg?auto=compress&cs=tinysrgb&w=900",
  "https://images.pexels.com/photos/8422164/pexels-photo-8422164.jpeg?auto=compress&cs=tinysrgb&w=900",
];

let seeding: Promise<void> | null = null;

async function seed() {
  const existing = await db.select({ id: s.children.id }).from(s.children).limit(1);
  if (existing.length) return;

  const kids = await db.insert(s.children).values([
    { name: "آوا", family: "محمدی", age: 5, classroom: "آفتاب", branch: "شعبه سعادت‌آباد", parentName: "نگار محمدی", phone: "۰۹۱۲ ۴۴۵ ۸۸۲۱", allergies: "حساسیت به مغز گردو", enrolledAt: "۱۴۰۳/۰۶/۱۵", avatar: photos[0] },
    { name: "آرمان", family: "رضایی", age: 4, classroom: "آفتاب", branch: "شعبه سعادت‌آباد", parentName: "مریم رضایی", phone: "۰۹۱۹ ۲۱۰ ۳۴۷۸", enrolledAt: "۱۴۰۳/۰۷/۰۲", avatar: photos[1] },
    { name: "نیلوفر", family: "کریمی", age: 5, classroom: "شقایق", branch: "شعبه سعادت‌آباد", parentName: "الهام کریمی", phone: "۰۹۳۵ ۷۷۶ ۱۰۲۴", enrolledAt: "۱۴۰۳/۰۶/۱۰", avatar: photos[2] },
    { name: "کوثر", family: "احمدی", age: 3, classroom: "شقایق", branch: "شعبه سعادت‌آباد", parentName: "سمیه احمدی", phone: "۰۹۱۲ ۸۹۰ ۴۵۶۷", enrolledAt: "۱۴۰۴/۰۴/۲۰", avatar: photos[3] },
    { name: "دامون", family: "حسینی", age: 4, classroom: "نیلوفر", branch: "شعبه سعادت‌آباد", parentName: "پریسا حسینی", phone: "۰۹۳۸ ۲۲۰ ۹۹۱۱", enrolledAt: "۱۴۰۳/۰۸/۰۵", avatar: photos[4] },
    { name: "بنیامین", family: "موسوی", age: 5, classroom: "نیلوفر", branch: "شعبه سعادت‌آباد", parentName: "زهرا موسوی", phone: "۰۹۱۰ ۵۶۷ ۲۳۴۵", enrolledAt: "۱۴۰۳/۰۶/۲۲", avatar: photos[5] },
    { name: "هستی", family: "صادقی", age: 4, classroom: "آفتاب", branch: "شعبه سعادت‌آباد", parentName: "بهاره صادقی", phone: "۰۹۱۲ ۳۴۵ ۶۷۸۹", enrolledAt: "۱۴۰۳/۰۷/۱۸", avatar: photos[2] },
    { name: "رادین", family: "نوری", age: 3, classroom: "شقایق", branch: "شعبه سعادت‌آباد", parentName: "شادی نوری", phone: "۰۹۳۶ ۸۷۶ ۵۴۳۲", enrolledAt: "۱۴۰۴/۰۵/۰۱", avatar: photos[1] },
  ]).returning();

  await db.insert(s.attendance).values(kids.map((kid, i) => ({ childId: kid.id, date: "۱۴۰۴/۰۹/۲۴", status: i === 2 ? "absent" : i === 1 ? "late" : "present", checkIn: i === 2 ? null : i === 1 ? "۰۸:۴۵" : "۰۷:۵۰", checkOut: null })));
  await db.insert(s.attendance).values(kids.map((kid, i) => ({ childId: kid.id, date: "۱۴۰۴/۰۹/۲۳", status: "present", checkIn: "۰۷:۵۵", checkOut: "۱۶:۳۰" })));

  await db.insert(s.dailyReports).values([
    { childId: kids[0].id, date: "۱۴۰۴/۰۹/۲۳", mood: "شاد و پرانرژی", meal: "ناهار را کامل خورد", sleep: "۴۵ دقیقه خواب آرام", hygiene: "مستقل و بدون کمکی", activities: "کارگاه رنگ‌آمیزی، بازی بلوک، مطالعه قصه", note: "آوا امروز در فعالیت گروهی نقش رهبری داشت و به دیگران کمک کرد. اجرای حرکات هماهنگ را تمرین کنیم.", teacher: "مریم رضایی", status: "published" },
    { childId: kids[1].id, date: "۱۴۰۴/۰۹/۲۳", mood: "آرام", meal: "نصف ناهار", sleep: "۳۰ دقیقه", hygiene: "با یادآوری", activities: "بازی هماهنگی، کلاس موسیقی", note: "آرمان بیشتر وقت خود را با بلوک گذراند. پیاده‌روی بعد از ناهار را ادامه دهیم.", teacher: "مریم رضایی", status: "published" },
    { childId: kids[0].id, date: "۱۴۰۴/۰۹/۲۴", mood: "پرانرژی", meal: "صبحانه کامل", sleep: "—", hygiene: "—", activities: "فعالیت علمی «رشد گیاه»", note: "پیش‌نویس گزارش توسط معلم ثبت شده است.", teacher: "مریم رضایی", status: "draft" },
  ]);

  await db.insert(s.messages).values([
    { sender: "مریم رضایی", role: "teacher", text: "سلام خانم محمدی، آوا امروز خیلی خوب بود. در کارگاه رنگ‌آمیزی رنگ‌های ترکیبی را یاد گرفت و به بچه‌ها کمک کرد. 🌿", time: "۱۰:۳۲", read: true },
    { sender: "شما", role: "parent", text: "سلام ممنون از خانم رضایی، خیلی خوشحال شدم. شب بهش می‌گم.", time: "۱۰:۴۵", read: true },
    { sender: "مریم رضایی", role: "teacher", text: "عالیه! فردا جشن پایان پاییز هست، لطفاً لباس راحت بفرستید.", time: "۱۱:۰۲", read: false },
    { sender: "مدیر مهد", role: "manager", text: "گزارش عملکرد شهریور برای همه والدین در بخش اطلاعیه‌ها قرار گرفت.", time: "دیروز", read: true },
  ]);

  await db.insert(s.invoices).values([
    { childId: kids[0].id, title: "شهریه مهر ۱۴۰۴", amount: 4200000, dueDate: "۱۴۰۴/۰۹/۲۵", status: "unpaid" },
    { childId: kids[0].id, title: "شهریه شهریور ۱۴۰۴", amount: 4200000, dueDate: "۱۴۰۴/۰۸/۲۵", status: "paid", paidAt: "۱۴۰۴/۰۸/۲۱" },
    { childId: kids[1].id, title: "شهریه مهر ۱۴۰۴", amount: 3800000, dueDate: "۱۴۰۴/۰۹/۲۵", status: "unpaid" },
    { childId: kids[2].id, title: "شهریه مهر ۱۴۰۴", amount: 4200000, dueDate: "۱۴۰۴/۰۹/۲۵", status: "paid", paidAt: "۱۴۰۴/۰۹/۱۲" },
    { childId: kids[3].id, title: "شهریه مهر ۱۴۰۴", amount: 3500000, dueDate: "۱۴۰۴/۰۹/۲۵", status: "unpaid" },
    { childId: kids[4].id, title: "شهریه مهر ۱۴۰۴", amount: 3800000, dueDate: "۱۴۰۴/۰۹/۲۵", status: "paid", paidAt: "۱۴۰۴/۰۹/۱۰" },
  ]);

  await db.insert(s.events).values([
    { title: "جشن پایان پاییز", date: "۱۴۰۴/۰۹/۲۵", time: "۱۶:۰۰ تا ۱۸:۰۰", location: "محوطه مهد کودک نِست", category: "آموزشی", description: "یک عصر پر از بازی، موسیقی و نمایش بچه‌ها. حضور والدین همراه با لباس راحت و یک میان‌وعده خانگی ضروری است.", color: "peach" },
    { title: "دیدار مربیان با والدین", date: "۱۴۰۴/۰۹/۲۸", time: "۰۹:۰۰ تا ۱۳:۰۰", location: "شعبه سعادت‌آباد", category: "دیدار", description: "فرصت گفت‌وگوی فردی درباره روند رشد، یادگیری و برنامه ماه آینده هر کودک.", color: "lilac" },
    { title: "کارگاه علوم کوچک", date: "۱۴۰۴/۱۰/۰۲", time: "۱۰:۰۰ تا ۱۱:۳۰", location: "کلاس آفتاب", category: "آموزشی", description: "کشت نشا و شناخت مراحل رشد گیاهان با مواد طبیعی.", color: "green" },
    { title: "روز سالمندان", date: "۱۴۰۴/۱۰/۰۶", time: "۰۸:۳۰ تا ۱۰:۰۰", location: "سالن اصلی", category: "فرهنگی", description: "آماده‌سازی کارت‌های تبریک و اجرای سرود گروهی برای پدربزرگ‌ها و مادربزرگ‌ها.", color: "blue" },
  ]);

  await db.insert(s.tasks).values([
    { title: "ثبت حضور و غیاب کلاس آفتاب", subtitle: "۱۶ کودک · ۱۴ حاضر", time: "۰۸:۱۵", done: true, type: "attendance" },
    { title: "تکمیل گزارش روزانه آوا", subtitle: "پیش‌نویس ذخیره شده", time: "۱۵:۳۰", done: false, type: "report" },
    { title: "ثبت وعده ناهار", subtitle: "۲ کودک باقی‌مانده", time: "۱۲:۳۰", done: false, type: "meal" },
    { title: "بارگذاری عکس فعالیت علمی", subtitle: "۳ عکس آماده انتشار", time: "۱۴:۰۰", done: true, type: "photo" },
    { title: "بررسی برنامه هفته آینده", subtitle: "موضوع: پاییز و طبیعت", time: "۱۶:۰۰", done: false, type: "plan" },
  ]);

  await db.insert(s.announcements).values([
    { title: "جشن پایان پاییز، فردا!", body: "فردا از ساعت ۱۶ تا ۱۸ در محوطه مهد برگزار می‌شود. همراه با بچه‌ها شرکت کنید.", tag: "رویداد", time: "۱ ساعت پیش", important: true },
    { title: "برنامه غذایی ماه مهر", body: "منوی جدید با تمرکز بر محصولات فصل و کاهش قند منتشر شد.", tag: "تغذیه", time: "دیروز", important: false },
    { title: "گزارش ارزشیابی رشد", body: "گزارش تکمیل‌شده مهارت‌های کودک شما آماده مشاهده است.", tag: "آموزش", time: "۲ روز پیش", important: false },
  ]);

  await db.insert(s.milestones).values([
    { childId: kids[0].id, title: "اولین جمله‌های کامل", category: "زبان و گفتار", date: "۱۴۰۴/۰۶/۱۲", description: "آوا با اطمینان از خودش داستان کوتاه سه‌جمله‌ای تعریف کرد.", progress: 90 },
    { childId: kids[0].id, title: "همکاری در بازی گروهی", category: "مهارت اجتماعی", date: "۱۴۰۴/۰۷/۰۸", description: "در ساخت شهر بازی، نقش تقسیم کار را با دوستان به اشتراک گذاشت.", progress: 80 },
    { childId: kids[0].id, title: "شناسایی الگوهای پیچیده", category: "تفکر ریاضی", date: "۱۴۰۴/۰۸/۲۰", description: "آوا الگوی رنگ‌های سه‌مرحله‌ای را ساخت و ادامه داد.", progress: 75 },
    { childId: kids[0].id, title: "خودگردانی در تهیه وسایل", category: "استقلال", date: "۱۴۰۴/۰۹/۰۳", description: "کفش و ژاکت خود را بدون کمک پوشید و مرتب کرد.", progress: 95 },
    { childId: kids[0].id, title: "نوشتن حرف اول", category: "زبان و نوشتار", date: "۱۴۰۴/۰۹/۱۸", description: "حرف «آ» را با مداد رنگی و کمک کوچک معلم نوشت.", progress: 60 },
  ]);

  await db.insert(s.memories).values([
    { childId: kids[0].id, title: "رنگ‌های پاییز", date: "۱۴۰۴/۰۹/۲۳", image: memories[0], category: "فنون" },
    { childId: kids[0].id, title: "اولین نمایش", date: "۱۴۰۴/۰۹/۱۰", image: memories[3], category: "خاطره" },
    { childId: kids[0].id, title: "کلاس موسیقی", date: "۱۴۰۴/۰۸/۲۹", image: memories[1], category: "آموزش" },
    { childId: kids[0].id, title: "باغچه ما", date: "۱۴۰۴/۰۸/۱۴", image: memories[2], category: "طبیعت" },
    { childId: kids[0].id, title: "روز ورزش", date: "۱۴۰۴/۰۷/۲۴", image: memories[4], category: "فعالیت" },
    { childId: kids[0].id, title: "داستان و قصه", date: "۱۴۰۴/۰۷/۰۵", image: memories[5], category: "آموزش" },
  ]);

  await db.insert(s.incidents).values([
    { childId: kids[1].id, title: "حادثه جزئی در حیاط", description: "آرمان هنگام دویدن سکندست خورد. با یخ‌داقل و رسیدگی اولیه، وضعیت بهتر شد و والدین مطلع شدند.", severity: "low", status: "resolved", time: "امروز، ۱۱:۲۰" },
    { childId: kids[3].id, title: "حساسیت غذایی", description: "کوثر پس از مصرف میان‌وعده علائم خفيف قرمزی ابرو داشت. به مدیر و والدین اطلاع داده شد.", severity: "medium", status: "open", time: "دیروز، ۱۵:۱۰" },
  ]);

  await db.insert(s.staff).values([
    { name: "مریم رضایی", role: "معلم کلاس آفتاب", classroom: "آفتاب", status: "present", shift: "۰۷:۳۰ تا ۱۶:۰۰" },
    { name: "الهام کریمی", role: "معلم کلاس شقایق", classroom: "شقایق", status: "present", shift: "۰۷:۳۰ تا ۱۶:۰۰" },
    { name: "زهرا موسوی", role: "معلم کلاس نیلوفر", classroom: "نیلوفر", status: "present", shift: "۰۸:۰۰ تا ۱۶:۰۰" },
    { name: "سارا احمدی", role: "مدیر مهد", classroom: null, status: "present", shift: "۰۷:۰۰ تا ۱۷:۰۰" },
    { name: "رضا مرادی", role: "پشتیبان و نگهبان", classroom: null, status: "leave", shift: "۰۷:۰۰ تا ۱۵:۰۰" },
    { name: "نیلوفر صمدی", role: "آشپز", classroom: null, status: "present", shift: "۰۶:۳۰ تا ۱۵:۰۰" },
  ]);

  await db.insert(s.enrollmentRequests).values([
    { childName: "یاسمن مرادی", parentName: "فاطمه مرادی", phone: "۰۹۱۲ ۷۷۷ ۲۲۱۱", classroom: "شقایق", status: "new", date: "۱۴۰۴/۰۹/۲۳" },
    { childName: "سام رستمی", parentName: "کیان رستمی", phone: "۰۹۳۵ ۴۴۴ ۸۸۹۹", classroom: "آفتاب", status: "new", date: "۱۴۰۴/۰۹/۲۲" },
    { childName: "مهسا قاسمی", parentName: "مرجان قاسمی", phone: "۰۹۱۰ ۳۳۳ ۶۶۷۷", classroom: "نیلوفر", status: "review", date: "۱۴۰۴/۰۹/۲۰" },
  ]);
}

export function ensureSeeded() {
  if (!isDatabaseConfigured) return Promise.resolve();
  if (!seeding) seeding = seed().catch((error) => { seeding = null; throw error; });
  return seeding;
}
