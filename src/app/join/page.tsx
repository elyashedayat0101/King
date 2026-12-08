import Link from "next/link";
import { Baby, CalendarCheck2, ClipboardList, Images, MessageCircle, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/ui";
import { JoinForm } from "@/components/share/JoinForm";

export const metadata = {
  title: "عضویت در نِست | مهد کودک هوشمند",
  description: "فرم ثبت‌نام و بازدید مهد کودک نِست؛ گزارش روزانه، دفتر خاطره و همراهی امن خانواده.",
};

export default async function JoinPage({ searchParams }: { searchParams: Promise<{ ref?: string }> }) {
  const params = await searchParams;
  return (
    <main className="public-stage join-stage">
      <div className="join-grid">
        <section className="join-hero">
          <Link href="/join">
            <Logo />
          </Link>
          <span className="badge badge-green" style={{ marginTop: 18 }}>
            پذیرش سال تحصیلی جدید
          </span>
          <h1>جایی که هر روز کودک شما دیده می‌شود</h1>
          <p>نِست مهد کودکی است که خانواده را در هر لحظه همراه می‌کند؛ از لحظه ورود تا گزارش پایان روز.</p>
          <div className="join-points">
            <div><ClipboardList size={18} /><div><strong>گزارش روزانه شفاف</strong><span>غذا، خواب، حال و فعالیت‌های هر روز</span></div></div>
            <div><Images size={18} /><div><strong>دفتر خاطره دیجیتال</strong><span>عکس‌ها و لحظه‌های ارزشمند کودک</span></div></div>
            <div><MessageCircle size={18} /><div><strong>ارتباط مستقیم با معلم</strong><span>بدون واسطه، سریع و امن</span></div></div>
            <div><ShieldCheck size={18} /><div><strong>تحویل امن</strong><span>فقط به افراد مجاز با احراز هویت</span></div></div>
          </div>
          <div className="join-meta">
            <span><Baby size={14} /> ۳ تا ۶ سال</span>
            <span><CalendarCheck2 size={14} /> شنبه تا پنجشنبه</span>
            <span>شعبه سعادت‌آباد تهران</span>
          </div>
        </section>
        <section className="card card-pad join-form-card">
          <h2>فرم درخواست بازدید</h2>
          <p className="small muted" style={{ margin: "6px 0 20px" }}>
            کمتر از یک دقیقه طول می‌کشد. {params.ref ? "شما با دعوت‌نامه شخصی وارد شده‌اید." : "پس از ثبت، برای هماهنگی بازدید تماس می‌گیریم."}
          </p>
          <JoinForm refToken={params.ref} />
          <div className="divider" />
          <p className="tiny muted" style={{ textAlign: "center" }}>
            خانواده نِست هستید؟ <Link href="/login" className="link">وارد شوید</Link>
          </p>
        </section>
      </div>
    </main>
  );
}
