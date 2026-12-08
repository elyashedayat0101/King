import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Images, ClipboardList, MapPin, ShieldCheck, UserPlus, Heart, Moon, Utensils, Sparkles, EyeOff, TimerOff } from "lucide-react";
import { getNestData, getSharedLinkByToken, touchSharedLink } from "@/lib/data";
import { Logo } from "@/components/ui";

export const dynamic = "force-dynamic";

function isExpired(expiresAt: string | Date | null): boolean {
  if (!expiresAt) return false;
  return new Date(expiresAt).getTime() < Date.now();
}

export default async function SharedPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const link = await getSharedLinkByToken(token);
  if (!link) notFound();

  const expired = isExpired(link.expiresAt);
  const revoked = !link.active;
  if (!expired && !revoked) await touchSharedLink(token);

  const data = await getNestData();
  const child = data.children.find((c) => {
    if (link.resourceType === "report") return c.id === data.reports.find((r) => r.id === link.resourceId)?.childId;
    if (link.resourceType === "memory") return c.id === data.memories.find((m) => m.id === link.resourceId)?.childId;
    return false;
  });
  const report = data.reports.find((r) => r.id === link.resourceId);
  const memory = data.memories.find((m) => m.id === link.resourceId);
  const event = data.events.find((e) => e.id === link.resourceId);

  return (
    <main className="public-stage">
      <div className="public-card">
        <div className="flex justify-between items-center">
          <Logo />
          <span className="badge badge-green">پیوند امن نِست</span>
        </div>

        {(expired || revoked) && (
          <div className="empty-state" style={{ padding: "44px 10px" }}>
            <div className="empty-state-icon">{expired ? <TimerOff size={27} /> : <EyeOff size={27} />}</div>
            <h3>{expired ? "این لینک منقضی شده است" : "این لینک لغو شده است"}</h3>
            <p>{expired ? "اعتبار این پیوند به پایان رسیده. از فرستنده بخواهید لینک تازه بسازد." : "فرستنده دسترسی این پیوند را بسته است. برای لینک تازه با مهد در تماس باشید."}</p>
            <Link href="/join" className="btn btn-secondary btn-sm" style={{ marginTop: 10 }}>
              رفتن به صفحه عضویت نِست
            </Link>
          </div>
        )}

        {!expired && !revoked && link.resourceType === "report" && report && (
          <article>
            <div className="public-tag">
              <ClipboardList size={15} /> گزارش روزانه • {report.date}
            </div>
            <h1>
              گزارش {child?.name} {child?.family}
            </h1>
            <p className="muted small">کلاس {child?.classroom} • معلم {report.teacher}</p>
            <div className="public-facts">
              <div><Heart size={15} /><span>حال</span><strong>{report.mood}</strong></div>
              <div><Utensils size={15} /><span>غذا</span><strong>{report.meal}</strong></div>
              <div><Moon size={15} /><span>خواب</span><strong>{report.sleep}</strong></div>
            </div>
            <div className="public-note">
              <strong>فعالیت‌ها</strong>
              <p>{report.activities}</p>
            </div>
            {report.note && (
              <div className="public-note soft">
                <strong>یادداشت معلم</strong>
                <p>{report.note}</p>
              </div>
            )}
          </article>
        )}

        {!expired && !revoked && link.resourceType === "memory" && memory && (
          <article>
            <div className="public-tag">
              <Images size={15} /> {memory.category} • {memory.date}
            </div>
            <h1>{memory.title}</h1>
            <p className="muted small">
              خاطره‌ای از {child?.name} {child?.family} در مهد کودک نِست
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={memory.image} alt={memory.title} className="public-photo" />
          </article>
        )}

        {!expired && !revoked && link.resourceType === "event" && event && (
          <article>
            <div className="public-tag">
              <CalendarDays size={15} /> {event.category} • دعوت رسمی
            </div>
            <h1>{event.title}</h1>
            <p className="muted small">
              {event.date} • {event.time}
            </p>
            <div className="public-location">
              <MapPin size={16} />
              <span>{event.location}</span>
            </div>
            <p className="public-desc">{event.description}</p>
            <Link href="/join" className="btn btn-primary full-width">
              ثبت‌نام و همراه شدن با نِست
            </Link>
          </article>
        )}

        {!expired && !revoked && (link.resourceType === "enrollment" || link.resourceType === "app") && (
          <article className="public-invite">
            <div className="public-tag">
              {link.resourceType === "enrollment" ? <UserPlus size={15} /> : <Sparkles size={15} />} {link.title}
            </div>
            <h1>به خانواده نِست دعوت شده‌اید</h1>
            <p className="muted small" style={{ lineHeight: 2.1 }}>
              {link.resourceType === "enrollment"
                ? "این دعوت‌نامه شخصی برای ثبت‌نام کودک شماست. فرم کوتاه عضویت را پر کنید تا کارشناس مهد با شما تماس بگیرد."
                : "نِست همراه رشد هر کودک است؛ گزارش روزانه، دفتر خاطره، ارتباط مستقیم با معلم و مدیریت امن مهد در یک‌جا."}
            </p>
            <div className="grid gap-2">
              <Link href={`/join?ref=${link.token}`} className="btn btn-primary btn-lg full-width">
                شروع ثبت‌نام
              </Link>
              <Link href="/login" className="btn btn-secondary full-width">
                ورود به حساب نِست
              </Link>
            </div>
          </article>
        )}

        <div className="public-foot">
          <ShieldCheck size={14} />
          <span>این صفحه فقط با همین لینک باز می‌شود. لطفاً آن را فقط برای افراد مورد اعتماد بفرستید.</span>
        </div>
      </div>
    </main>
  );
}
