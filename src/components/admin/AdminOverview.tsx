"use client";

import { useMemo, useState } from "react";
import {
  Baby, CalendarCheck2, UserPlus, Wallet, Download, Plus, ArrowUpLeft,
  ArrowDownLeft, MoreHorizontal, ChevronLeft, Check, Clock3, Megaphone,
  MessageSquare, ClipboardCheck, Utensils, CalendarDays, BellRing,
  Sparkles, CircleDollarSign, UsersRound, School, CheckCircle2, FileBarChart,
  ImagePlus, Send, ShieldCheck, ClipboardList,
} from "lucide-react";
import { Avatar, Badge, Button, Donut, Field, IconTile, Modal, PageHeader, Sparkline, StatusBadge, Toast } from "@/components/ui";
import { useNestAction } from "@/lib/useNestAction";
import { fa, money, today } from "@/lib/format";
import type { NestData } from "@/lib/types";

const week = [
  { day: "شنبه", present: 88, absent: 8 }, { day: "یکشنبه", present: 93, absent: 5 },
  { day: "دوشنبه", present: 90, absent: 8 }, { day: "سه‌شنبه", present: 96, absent: 3 },
  { day: "چهارشنبه", present: 94, absent: 5 }, { day: "پنجشنبه", present: 91, absent: 7 },
  { day: "امروز", present: 94, absent: 4 },
];

export function AdminOverview({ data, navigate }: { data: NestData; navigate: (view: string) => void }) {
  const { mutate, busy, toast, setToast } = useNestAction();
  const [childModal, setChildModal] = useState(false);
  const [form, setForm] = useState({ name: "", family: "", age: "4", parentName: "", phone: "", classroom: "آفتاب", allergies: "" });
  const [error, setError] = useState("");
  const [selectedPeriod, setSelectedPeriod] = useState("این هفته");
  const currentAttendance = useMemo(() => data.attendance.filter((a) => a.date === today), [data.attendance]);
  const present = currentAttendance.filter((a) => a.status === "present" || a.status === "late").length;
  const openIncident = data.incidents.filter((i) => i.status === "open").length;
  const unpaid = data.invoices.filter((i) => i.status === "unpaid");

  const submitChild = async () => {
    setError("");
    if (!form.name.trim() || !form.parentName.trim() || !form.phone.trim()) { setError("نام کودک، نام والد و شماره تماس را کامل کنید."); return; }
    if (!/^[۰-۹0-9\s]{10,15}$/.test(form.phone)) { setError("شماره تماس معتبر وارد کنید."); return; }
    const ok = await mutate("child-create", { ...form, age: Number(form.age) });
    if (ok) { setChildModal(false); setForm({ name: "", family: "", age: "4", parentName: "", phone: "", classroom: "آفتاب", allergies: "" }); }
  };

  const exportReport = () => {
    const rows = [["نام کودک", "نام خانوادگی", "کلاس", "وضعیت حضور"], ...data.children.map((c) => [c.name, c.family, c.classroom, data.attendance.find((a) => a.childId === c.id && a.date === today)?.status || "—"])];
    const csv = "\uFEFF" + rows.map((r) => r.join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const a = document.createElement("a"); a.href = url; a.download = "nest-attendance-1404-09-24.csv"; a.click(); URL.revokeObjectURL(url);
    setToast("گزارش حضور و غیاب دانلود شد");
  };

  return <>
    <PageHeader title="صبح بخیر، سارا جان" description="این هماریک نگاهی به اتفاق‌های امروز مهد کودک شما." actions={<><Button variant="secondary" icon={Download} onClick={exportReport}>دریافت گزارش</Button><Button icon={Plus} onClick={() => setChildModal(true)}>افزودن کودک</Button></>} />

    <section className="stats-grid" aria-label="شاخص‌های کلیدی">
      <div className="card stat-card"><div className="stat-top"><div><div className="stat-label">کودکان فعال</div><div className="stat-value">۱۲۸ <small>کودک</small></div></div><IconTile icon={Baby} /></div><div className="stat-foot"><span className="trend-up"><ArrowUpLeft size={12} />۸.۲٪</span><span>نسبت به ماه گذشته</span></div><div className="stat-spark"><Sparkline values={[9, 12, 11, 15, 14, 18, 22]} /></div></div>
      <div className="card stat-card"><div className="stat-top"><div><div className="stat-label">حضور امروز</div><div className="stat-value">{fa(Math.round((present / data.children.length) * 100))}<small>درصد</small></div></div><IconTile icon={CalendarCheck2} tone="peach" /></div><div className="stat-foot"><span className="trend-up"><ArrowUpLeft size={12} />۲.۴٪</span><span>نسبت به دیروز</span></div><div className="stat-spark"><Sparkline values={[80, 90, 86, 93, 91, 95, 94]} color="#b79a65" /></div></div>
      <div className="card stat-card"><div className="stat-top"><div><div className="stat-label">درخواست‌های ثبت‌نام</div><div className="stat-value">{fa(data.enrollment.filter((e) => e.status === "new").length + 1)} <small>درخواست جدید</small></div></div><IconTile icon={UserPlus} tone="lilac" /></div><div className="stat-foot"><span className="badge badge-lilac">نیازمند بررسی</span><button className="link" style={{ border: 0, background: "none", padding: 0 }} onClick={() => navigate("enrollment")}>مشاهده <ChevronLeft size={11} /></button></div></div>
      <div className="card stat-card"><div className="stat-top"><div><div className="stat-label">درآمد این ماه</div><div className="stat-value" style={{ fontSize: 23 }}>۴۸۲ <small>میلیون تومان</small></div></div><IconTile icon={Wallet} tone="blue" /></div><div className="stat-foot"><span className="trend-up"><ArrowUpLeft size={12} />۱۲.۵٪</span><span>نسبت به مهر ماه</span></div><div className="stat-spark"><Sparkline values={[8, 10, 9, 13, 15, 14, 20]} color="#789aa8" /></div></div>
    </section>

    <section className="dashboard-grid">
      <div className="card card-pad">
        <div className="chart-head"><div><h2 className="section-title">روند حضور و غیاب</h2><p className="tiny muted" style={{ marginTop: 3 }}>مقایسه حضور کودکان در هفته جاری</p></div><div className="flex items-center gap-3"><div className="chart-legend"><span><i className="legend-dot" style={{ background: "#73917b" }} />حاضر</span><span><i className="legend-dot" style={{ background: "#e8e6ef" }} />غایب</span></div><select className="select" value={selectedPeriod} onChange={(e) => setSelectedPeriod(e.target.value)} style={{ width: 100, minHeight: 34, fontSize: 10 }}><option>این هفته</option><option>هفته گذشته</option><option>این ماه</option></select></div></div>
        <div className="week-bars">{week.map((item) => <div className="bar-column" key={item.day}><div className="bar-group"><div className="bar present" style={{ height: `${item.present}%`, opacity: item.day === "امروز" ? 1 : .8 }} title={`${fa(item.present)} کودک حاضر`} /><div className="bar absent" style={{ height: `${item.absent * 2.4}%` }} title={`${fa(item.absent)} کودک غایب`} /></div><div className="bar-label" style={{ color: item.day === "امروز" ? "#587866" : undefined, fontWeight: item.day === "امروز" ? 700 : 400 }}>{item.day}</div></div>)}</div>
        <div className="flex items-center justify-between" style={{ marginTop: 14 }}><div className="flex items-center gap-2 tiny muted"><span className="icon-tile green" style={{ width: 27, height: 27, borderRadius: 8 }}><CalendarCheck2 size={13} /></span>میانگین حضور این هفته <strong style={{ color: "#587866" }}>{fa(93.7)}٪</strong></div><button className="link" style={{ border: 0, background: "none" }} onClick={() => navigate("attendance")}>گزارش کامل <ChevronLeft size={12} /></button></div>
      </div>
      <div className="card card-pad"><div className="chart-head"><div><h2 className="section-title">ظرفیت کلاس‌ها</h2><p className="tiny muted" style={{ marginTop: 3 }}>توزیع کودکان در کلاس‌های فعال</p></div><button className="icon-btn plain" onClick={() => navigate("classrooms")} aria-label="مشاهده کلاس‌ها"><MoreHorizontal size={18} /></button></div><Donut value={86} total={100} label="اشغال کلاس‌ها" /><div className="donut-legend">{[{ name: "کلاس آفتاب", count: "۱۶ از ۱۸", percent: 89, color: "#75937b" }, { name: "کلاس شقایق", count: "۱۴ از ۱۸", percent: 78, color: "#b6c6a6" }, { name: "کلاس نیلوفر", count: "۱۲ از ۱۶", percent: 75, color: "#e2d8bf" }].map((c) => <div key={c.name}><div className="donut-legend-row"><i className="legend-dot" style={{ background: c.color, margin: 0 }} /><span className="grow">{c.name}</span><strong>{c.count}</strong></div><div style={{ margin: "6px 15px 0 0" }}><div className="progress-track" style={{ height: 4 }}><div className="progress-fill" style={{ width: `${c.percent}%`, background: c.color }} /></div></div></div>)}</div></div>
    </section>

    <section className="dashboard-grid equal">
      <div className="card" style={{ overflow: "hidden" }}>
        <div className="table-toolbar"><div><h2 className="section-title">درخواست‌های ثبت‌نام</h2><p className="tiny muted" style={{ marginTop: 2 }}>۳ درخواست در انتظار بررسی شما</p></div><button className="link" style={{ border: 0, background: "none" }} onClick={() => navigate("enrollment")}>مشاهده همه <ChevronLeft size={12} /></button></div>
        <div className="table-scroll"><table><thead><tr><th>کودک</th><th>کلاس موردنظر</th><th>تاریخ درخواست</th><th>وضعیت</th><th /></tr></thead><tbody>{data.enrollment.map((request) => <tr key={request.id}><td><div className="person-cell"><Avatar name={request.childName} size={34} /><div><div className="person-name">{request.childName}</div><div className="person-sub">والد: {request.parentName}</div></div></div></td><td>{request.classroom}</td><td className="muted">{request.date}</td><td><StatusBadge status={request.status} /></td><td>{request.status === "new" ? <button className="btn btn-soft btn-sm" onClick={() => mutate("enrollment", { id: request.id, status: "approved" })} disabled={busy}><Check size={12} />بررسی و تأیید</button> : <button className="icon-btn plain" style={{ width: 30, height: 30 }} aria-label="جزئیات"><MoreHorizontal size={16} /></button>}</td></tr>)}</tbody></table></div>
      </div>
      <div className="card card-pad">
        <div className="chart-head"><div><h2 className="section-title">رویدادهای پیش رو</h2><p className="tiny muted" style={{ marginTop: 3 }}>برنامه نزدیک مهد کودک</p></div><button className="icon-btn plain" onClick={() => navigate("events")} aria-label="تقویم"><CalendarDays size={17} /></button></div>
        <div className="activity-list">{data.events.slice(0, 3).map((event, i) => <button key={event.id} className="activity-item" style={{ background: "none", borderRight: 0, borderLeft: 0, textAlign: "right", width: "100%", cursor: "pointer" }} onClick={() => navigate("events")}><div className="activity-line"><div className={`icon-tile ${event.color === "peach" ? "peach" : event.color === "lilac" ? "lilac" : event.color === "blue" ? "blue" : "green"}`} style={{ width: 34, height: 34, borderRadius: 10 }}>{i === 0 ? <Sparkles size={16} /> : i === 1 ? <UsersRound size={16} /> : <BookIcon />}</div></div><div className="grow"><p>{event.title}</p><span>{event.date} · {event.time}</span></div><ChevronLeft size={14} className="muted" /></button>)}</div>
        <div style={{ background: "#f6f1e8", padding: "11px 13px", borderRadius: 12, marginTop: 12 }}><div className="flex gap-2 items-center"><BellRing size={15} style={{ color: "#a98d5e" }} /><p style={{ fontSize: 10, color: "#8b785e" }}>یادآوری: جشن پایان پاییز فردا برگزار می‌شود.</p></div></div>
      </div>
    </section>

    <section className="dashboard-grid equal">
      <div className="card card-pad"><div className="chart-head"><div><h2 className="section-title">آخرین فعالیت‌ها</h2><p className="tiny muted" style={{ marginTop: 3 }}>رویدادهای لحظه‌ای مهد</p></div><button className="link" style={{ border: 0, background: "none" }} onClick={() => navigate("analytics")}>گزارش فعالیت‌ها <ChevronLeft size={12} /></button></div><div className="activity-list">
        <div className="activity-item"><div className="activity-line"><div className="icon-tile green" style={{ width: 34, height: 34, borderRadius: 10 }}><CalendarCheck2 size={16} /></div></div><div className="grow"><p>حضور کلاس آفتاب ثبت شد</p><span>مریم رضایی · ۱۴ کودک حاضر · ۸ دقیقه پیش</span></div></div>
        <div className="activity-item"><div className="activity-line"><div className="icon-tile lilac" style={{ width: 34, height: 34, borderRadius: 10 }}><ClipboardCheck size={16} /></div></div><div className="grow"><p>گزارش روزانه آوا محمدی آماده بازبینی است</p><span>مریم رضایی · ۲۲ دقیقه پیش</span></div>{data.reports.some((r) => r.status === "draft") && <Button size="sm" variant="soft" onClick={() => mutate("report-status", { id: data.reports.find((r) => r.status === "draft")?.id, status: "published" })}>انتشار</Button>}</div>
        <div className="activity-item"><div className="activity-line"><div className="icon-tile rose" style={{ width: 34, height: 34, borderRadius: 10 }}><ShieldCheck size={16} /></div></div><div className="grow"><p>گزارش حادثه کوثر احمدی ثبت شد</p><span>الهام کریمی · ۱ ساعت پیش</span></div><Badge tone="rose">نیازمند بررسی</Badge></div>
        <div className="activity-item"><div className="activity-line"><div className="icon-tile peach" style={{ width: 34, height: 34, borderRadius: 10 }}><CircleDollarSign size={16} /></div></div><div className="grow"><p>پرداخت شهریه خانواده موسوی دریافت شد</p><span>۳.۸۰۰.۰۰۰ تومان · ۲ ساعت پیش</span></div></div>
      </div></div>
      <div className="card card-pad"><div className="chart-head"><div><h2 className="section-title">دسترسی سریع</h2><p className="tiny muted" style={{ marginTop: 3 }}>کارهای پرتکرار روزانه</p></div></div><div className="quick-actions">
        <button className="quick-action" onClick={() => navigate("attendance")}><IconTile icon={CalendarCheck2} /><span><strong>حضور و غیاب</strong><span>ثبت سریع کلاس</span></span></button>
        <button className="quick-action" onClick={() => navigate("reports")}><IconTile icon={ClipboardList} tone="lilac" /><span><strong>گزارش روزانه</strong><span>بازبینی و انتشار</span></span></button>
        <button className="quick-action" onClick={() => navigate("communication")}><IconTile icon={MessageSquare} tone="blue" /><span><strong>پیام به والدین</strong><span>ارتباط مستقیم</span></span></button>
        <button className="quick-action" onClick={() => navigate("events")}><IconTile icon={ImagePlus} tone="peach" /><span><strong>رویداد و گالری</strong><span>انتشار خاطره‌ها</span></span></button>
        <button className="quick-action" onClick={() => navigate("finance")}><IconTile icon={Wallet} tone="green" /><span><strong>صورتحساب‌ها</strong><span>{fa(unpaid.length)} پرداخت باز</span></span></button>
        <button className="quick-action" onClick={() => navigate("health")}><IconTile icon={Utensils} tone="rose" /><span><strong>تغذیه و سلامت</strong><span>پیگیری وعده‌ها</span></span></button>
      </div><div className="divider" /><div className="flex items-center gap-3"><div className="icon-tile green" style={{ width: 37, height: 37 }}><Megaphone size={17} /></div><div className="grow"><strong style={{ fontSize: 11 }}>اطلاعیه جدید منتشر کنید</strong><p className="tiny muted" style={{ marginTop: 2 }}>به همه خانواده‌های شعبه سعادت‌آباد اطلاع‌رسانی کنید.</p></div><Button variant="secondary" size="sm" icon={Send} onClick={() => navigate("communication")}>انتشار</Button></div></div>
    </section>

    <Modal open={childModal} onClose={() => setChildModal(false)} title="افزودن کودک جدید" description="پرونده کودک و اطلاعات خانواده را وارد کنید." footer={<><Button variant="secondary" onClick={() => setChildModal(false)}>انصراف</Button><Button onClick={submitChild} loading={busy} icon={Check}>ذخیره کودک</Button></>}><div className="form-grid"><Field label="نام کودک *"><input className={`input ${error && !form.name ? "error" : ""}`} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="مثلاً آوا" /></Field><Field label="نام خانوادگی"><input className="input" value={form.family} onChange={(e) => setForm({ ...form, family: e.target.value })} placeholder="مثلاً محمدی" /></Field><Field label="سن کودک"><select className="select" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })}><option value="3">۳ سال</option><option value="4">۴ سال</option><option value="5">۵ سال</option><option value="6">۶ سال</option></select></Field><Field label="کلاس"><select className="select" value={form.classroom} onChange={(e) => setForm({ ...form, classroom: e.target.value })}><option>آفتاب</option><option>شقایق</option><option>نیلوفر</option></select></Field><Field label="نام والد یا سرپرست *"><input className="input" value={form.parentName} onChange={(e) => setForm({ ...form, parentName: e.target.value })} placeholder="نام و نام خانوادگی" /></Field><Field label="شماره تماس *"><input className={`input ${error && !form.phone ? "error" : ""}`} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="۰۹۱۲ ۰۰۰ ۰۰۰۰" dir="ltr" /></Field><Field label="حساسیت‌ها یا نکات سلامت" className="span-2"><input className="input" value={form.allergies} onChange={(e) => setForm({ ...form, allergies: e.target.value })} placeholder="در صورت نبود، خالی بگذارید" /></Field>{error && <p className="field-error span-2">{error}</p>}</div></Modal>
    {toast && <Toast message={toast} onClose={() => setToast("")} />}
  </>;
}

function BookIcon() { return <FileBarChart size={16} />; }
