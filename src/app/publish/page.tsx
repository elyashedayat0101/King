import Link from "next/link";
import { AlertTriangle, CheckCircle2, Cloud, Copy, Database, Globe, KeyRound, Link2, Rocket, ShieldCheck, Timer } from "lucide-react";
import { Logo } from "@/components/ui";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "انتشار عمومی نِست | ساخت لینک دائمی",
  description: "چرا لینک sandbox خطای 403 می‌دهد و چطور نِست را با یک لینک عمومی دائمی منتشر کنید.",
};

const steps = [
  { t: "کد را در GitHub بگذارید", d: "یک ریپوی جدید بسازید و همین پروژه را push کنید. ورسل از روی GitHub استقرار می‌کند.", code: "git init && git add . && git commit -m \"NEST\" && git push" },
  { t: "در Vercel ایمپورت کنید", d: "به vercel.com بروید، روی Add New → Project بزنید و ریپوی نِست را انتخاب کنید. فریم‌ورک به‌صورت خودکار Next.js تشخیص داده می‌شود." },
  { t: "دیتابیس را انتخاب کنید (اختیاری)", d: "دو راه دارید: بدون دیتابیس مستقر شوید تا حالت نمایشی عمومی فعال شود، یا یک Postgres رایگان در Neon یا Supabase بسازید و DATABASE_URL را در بخش Environment Variables ورسل وارد کنید." },
  { t: "Deploy را بزنید", d: "حدود دو دقیقه بعد یک آدرس دائمی مثل your-app.vercel.app می‌گیرید که همه می‌توانند باز کنند." },
  { t: "اگر دیتابیس دارید: ساخت جدول‌ها", d: "روی سیستم خودتان با همان DATABASE_URL نسخه واقعی، یک‌بار اسکیما را اعمال کنید.", code: "DATABASE_URL='...' npx drizzle-kit push --force" },
  { t: "لینک را به اشتراک بگذارید", d: "آدرس ورسل را در مرکز اشتراک، بایو اینستاگرام یا پیام‌ها بفرستید. برای لینک‌های تمیز، NEXT_PUBLIC_APP_URL را هم برابر همان آدرس بگذارید و دوباره Deploy کنید." },
];

const troubles = [
  { err: "403 Forbidden / Unable to resume sandbox", why: "لینک sandbox خصوصی و موقت است و با توکن جلسه شما قفل شده.", fix: "آن لینک را برای دیگران نفرستید. اپ را در Vercel منتشر کنید و آدرس vercel.app را به اشتراک بگذارید." },
  { err: "500 یا DATABASE_URL is required", why: "نسخه قدیمی بدون دیتابیس بالا نمی‌آمد.", fix: "این نسخه به‌صورت خودکار وارد حالت نمایشی می‌شود. دوباره Deploy کنید." },
  { err: "تغییرات ذخیره نمی‌شود", why: "در حالت نمایشی بدون دیتابیس، داده فقط در حافظه است و با هر استقرار تازه ریست می‌شود.", fix: "طبیعی است. برای ذخیره دائمی، یک DATABASE_URL واقعی (Neon/Supabase) اضافه کنید." },
  { err: "لینک اشتراک /s/TOKEN روی گوشی دیگر باز نمی‌شود", why: "در حالت نمایشی، لینک‌ها فقط روی همان نمونه سرور زنده‌اند.", fix: "برای لینک‌های اشتراکی واقعی و چندکاربره، حالت Live با دیتابیس لازم است." },
];

export default function PublishPage() {
  return (
    <main className="share-center">
      <header className="share-hero">
        <Link href="/admin">
          <Logo />
        </Link>
        <div className="share-hero-copy">
          <span className="badge badge-green">
            <Globe size={12} /> انتشار عمومی • Make it public
          </span>
          <h1>لینکی بسازید که همه بتوانند باز کنند</h1>
          <p>
            لینک sandbox موقت و خصوصی است — برای همین دیگران خطای 403 می‌گیرند. با استقرار رایگان در Vercel یک آدرس دائمی
            مثل <code dir="ltr">your-app.vercel.app</code> می‌گیرید که همه‌جا کار می‌کند.
          </p>
          <div className="flex gap-2" style={{ flexWrap: "wrap" }}>
            <Link href="/share" className="btn btn-primary">
              <Link2 size={16} /> مرکز اشتراک
            </Link>
            <Link href="/join" className="btn btn-secondary">
              مشاهده صفحه عضویت
            </Link>
          </div>
        </div>
      </header>

      <section className="card card-pad">
        <div className="flex gap-3 items-start" style={{ marginBottom: 16 }}>
          <div className="icon-tile rose">
            <AlertTriangle size={20} />
          </div>
          <div>
            <h2 className="section-title">چرا دیگران خطای 403 می‌بینند؟</h2>
            <p className="small muted" style={{ marginTop: 4 }}>Why the sandbox link fails for others</p>
          </div>
        </div>
        <div className="publish-why">
          <div>
            <KeyRound size={18} />
            <strong>قفل با اعتبار شماست</strong>
            <p>عبارت «with the credentials provided» یعنی فقط مرورگر/توکن شما اجازه ادامه دارد؛ بقیه اجازه ندارند.</p>
          </div>
          <div>
            <Timer size={18} />
            <strong>موقت و خواب‌آلود است</strong>
            <p>sandbox بعد از مدتی می‌خوابد یا resume نمی‌شود و آدرس قبلی می‌میرد.</p>
          </div>
          <div>
            <ShieldCheck size={18} />
            <strong>عمومی نیست</strong>
            <p>این آدرس‌ها برای توسعه‌اند، نه برای انتشار؛ ایندکس و اشتراک عمومی ندارند.</p>
          </div>
        </div>
      </section>

      <section className="card card-pad">
        <div className="flex gap-3 items-start" style={{ marginBottom: 18 }}>
          <div className="icon-tile green">
            <Rocket size={20} />
          </div>
          <div>
            <h2 className="section-title">مسیر پیشنهادی: استقرار رایگان در Vercel</h2>
            <p className="small muted" style={{ marginTop: 4 }}>حدود ۱۰ دقیقه • بدون کارت بانکی • آدرس دائمی https</p>
          </div>
        </div>
        <div className="publish-steps">
          {steps.map((s, i) => (
            <div key={s.t} className="publish-step">
              <span className="publish-num">{i + 1}</span>
              <div className="grow">
                <strong>{s.t}</strong>
                <p>{s.d}</p>
                {s.code && (
                  <pre dir="ltr" className="publish-code">
                    {s.code}
                  </pre>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="dashboard-grid equal">
        <div className="card card-pad">
          <div className="flex gap-3 items-center" style={{ marginBottom: 14 }}>
            <div className="icon-tile lilac">
              <Database size={19} />
            </div>
            <h2 className="section-title">متغیرهای محیطی (Environment)</h2>
          </div>
          <div className="info-list">
            <div className="info-row">
              <span>
                <code dir="ltr">DATABASE_URL</code>
                <br />
                <small className="muted">رشته اتصال Postgres — اگر خالی باشد حالت نمایشی فعال می‌شود</small>
              </span>
              <strong>اختیاری</strong>
            </div>
            <div className="info-row">
              <span>
                <code dir="ltr">NEXT_PUBLIC_APP_URL</code>
                <br />
                <small className="muted">مثل https://your-app.vercel.app — برای لینک‌های اشتراکی تمیز</small>
              </span>
              <strong>پیشنهادی</strong>
            </div>
          </div>
          <div className="share-safe" style={{ marginTop: 14 }}>
            <Cloud size={15} />
            <p>برای دیتابیس رایگان: Neon (neon.tech) یا Supabase (supabase.com) — هر دو پلن رایگان و رشته اتصال Postgres می‌دهند.</p>
          </div>
        </div>
        <div className="card card-pad">
          <div className="flex gap-3 items-center" style={{ marginBottom: 14 }}>
            <div className="icon-tile peach">
              <Copy size={18} />
            </div>
            <h2 className="section-title">نمایشی یا واقعی؟</h2>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>قابلیت</th>
                  <th>نمایشی (بدون DB)</th>
                  <th>واقعی (با DB)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>باز شدن برای همه</td>
                  <td>✅ بله</td>
                  <td>✅ بله</td>
                </tr>
                <tr>
                  <td>همه صفحه‌ها و دکمه‌ها</td>
                  <td>✅ بله</td>
                  <td>✅ بله</td>
                </tr>
                <tr>
                  <td>ذخیره دائمی تغییرات</td>
                  <td>❌ موقت</td>
                  <td>✅ دائمی</td>
                </tr>
                <tr>
                  <td>لینک اشتراک چندکاربره</td>
                  <td>❌ تک‌نمونه</td>
                  <td>✅ بله</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="card">
        <div className="table-toolbar">
          <div>
            <h2 className="section-title">عیب‌یابی خطاهای رایج</h2>
            <p className="tiny muted">Troubleshooting — اگر چیزی کار نکرد، اول اینجا را ببینید</p>
          </div>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>خطا</th>
                <th>علت</th>
                <th>راه‌حل</th>
              </tr>
            </thead>
            <tbody>
              {troubles.map((t) => (
                <tr key={t.err}>
                  <td>
                    <code dir="ltr" style={{ fontSize: 10 }}>
                      {t.err}
                    </code>
                  </td>
                  <td className="muted">{t.why}</td>
                  <td>{t.fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card card-pad">
        <h2 className="section-title" style={{ marginBottom: 12 }}>
          چک‌لیست قبل از ارسال لینک به دیگران
        </h2>
        <div className="publish-check">
          {[
            "آدرس vercel.app را در یک مرورگر مهمان (Incognito) باز کردم و بدون ورود کار کرد",
            "صفحه‌های /join و /share و /login را خودم یک‌بار باز کردم",
            "اگر دیتابیس واقعی می‌خواهم، DATABASE_URL را در Vercel ست و drizzle-kit push را اجرا کردم",
            "لینک کوتاه و تمیز را از مرکز اشتراک کپی کردم، نه لینک sandbox را",
          ].map((c) => (
            <div key={c} className="flex gap-2 items-start">
              <CheckCircle2 size={16} className="primary-text" style={{ marginTop: 3 }} />
              <span className="small">{c}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-2" style={{ marginTop: 18, flexWrap: "wrap" }}>
          <Link href="/share" className="btn btn-primary">
            رفتن به مرکز اشتراک
          </Link>
          <Link href="/admin" className="btn btn-secondary">
            بازگشت به پنل
          </Link>
        </div>
      </section>
    </main>
  );
}
