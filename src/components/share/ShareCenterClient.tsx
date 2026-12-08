"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, Check, Copy, ExternalLink, Eye, Globe, Link2, Plus, QrCode, Send, ShieldCheck, Timer, Trash2 } from "lucide-react";
import { Avatar, Badge, Button, EmptyState, Field, IconTile, Logo, Modal, Toast } from "@/components/ui";
import { appPathLink, appShareLinks, copyText, expiryOptions, qrImage, shareTokenLink, socialLinks, type ShareResourceType } from "@/lib/share";
import type { NestData, SharedLink } from "@/lib/types";
import { fa } from "@/lib/format";

function expiryLabel(link: SharedLink): string {
  if (!link.active) return "لغو شده";
  if (!link.expiresAt) return "بدون انقضا";
  const t = new Date(link.expiresAt).getTime();
  if (t < Date.now()) return "منقضی شده";
  const days = Math.ceil((t - Date.now()) / 86400000);
  return `${fa(days)} روز مانده`;
}

export function ShareCenterClient({ data, initialLinks }: { data: NestData; initialLinks: SharedLink[] }) {
  const [links, setLinks] = useState<SharedLink[]>(initialLinks);
  const [toast, setToast] = useState("");
  const [busy, setBusy] = useState(false);
  const [resourceType, setResourceType] = useState<ShareResourceType>("event");
  const [resourceId, setResourceId] = useState<number>(data.events[0]?.id || 1);
  const [expiry, setExpiry] = useState("7");
  const [createdBy, setCreatedBy] = useState("مدیر مهد");
  const [result, setResult] = useState<SharedLink | null>(null);
  const [qr, setQr] = useState<string | null>(null);

  const resourceOptions = useMemo(() => {
    if (resourceType === "event") return data.events.map((e) => ({ id: e.id, label: `${e.title} • ${e.date}` }));
    if (resourceType === "memory") {
      return data.memories.map((m) => {
        const c = data.children.find((k) => k.id === m.childId);
        return { id: m.id, label: `${m.title} • ${c?.name || ""}` };
      });
    }
    if (resourceType === "report") {
      return data.reports.map((r) => {
        const c = data.children.find((k) => k.id === r.childId);
        return { id: r.id, label: `گزارش ${c?.name || ""} • ${r.date}` };
      });
    }
    if (resourceType === "enrollment") return [{ id: 1, label: "دعوت‌نامه عمومی ثبت‌نام مهد" }];
    return [{ id: 1, label: "دعوت عمومی به اپ نِست" }];
  }, [resourceType, data]);

  const refresh = async () => {
    const res = await fetch("/api/share", { cache: "no-store" });
    const json = await res.json();
    if (json.ok) setLinks(json.links);
  };

  const copyAppLink = async (path: string, title: string) => {
    const ok = await copyText(appPathLink(path));
    setToast(ok ? `لینک «${title}» کپی شد` : "کپی انجام نشد");
  };

  const create = async () => {
    setBusy(true);
    setResult(null);
    try {
      const label = resourceOptions.find((o) => o.id === resourceId)?.label || "پیوند نِست";
      const res = await fetch("/api/share", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "create", resourceType, resourceId, title: label, createdBy, expiresInDays: expiry }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "ساخت لینک انجام نشد");
      setResult(json.link);
      setToast(json.message);
      await refresh();
    } catch (e) {
      setToast(e instanceof Error ? e.message : "خطایی رخ داد");
    } finally {
      setBusy(false);
    }
  };

  const revoke = async (token: string) => {
    const res = await fetch("/api/share", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "revoke", token }) });
    const json = await res.json();
    setToast(json.message || "انجام شد");
    await refresh();
    if (result?.token === token) setResult({ ...result, active: false });
  };

  const copyLink = async (token: string) => {
    const ok = await copyText(shareTokenLink(token));
    setToast(ok ? "لینک امن کپی شد" : "کپی انجام نشد");
  };

  return (
    <main className="share-center">
      <header className="share-hero">
        <Link href="/admin"><Logo /></Link>
        <div className="share-hero-copy">
          <Badge tone="green">مرکز اشتراک نِست</Badge>
          <h1>هر چیزی را در یک دقیقه با دیگران به اشتراک بگذارید</h1>
          <p>لینک اپ، دعوت ثبت‌نام، رویداد، خاطره یا گزارش روزانه را کپی کنید و در واتساپ، تلگرام، پیامک یا اینستاگرام بفرستید. لینک‌های امن تاریخ انقضا دارند و هر وقت بخواهید لغو می‌شوند.</p>
          <div className="flex gap-2" style={{ flexWrap: "wrap" }}>
            <Link href="/join" className="btn btn-primary"><Plus size={16} /> مشاهده صفحه عضویت</Link>
            <Link href="/publish" className="btn btn-secondary"><Globe size={15} /> ساخت لینک عمومی دائمی</Link>
            <Link href="/admin" className="btn btn-secondary">بازگشت به پنل <ArrowLeft size={15} /></Link>
          </div>
          <div className="share-403-note">
            <AlertTriangle size={14} />
            <p>دیگران با لینک sandbox خطای 403 می‌گیرند؟ آن لینک خصوصی است — از صفحه <Link href="/publish">انتشار عمومی</Link> یک آدرس دائمی بسازید.</p>
          </div>
        </div>
        <div className="share-hero-steps">
          {["لینک را انتخاب کنید", "کپی یا QR بگیرید", "در هر پیام‌رسانی بفرستید", "بازدید و لغو را مدیریت کنید"].map((s, i) => (
            <div key={s} className="share-step"><span>{fa(i + 1)}</span><p>{s}</p></div>
          ))}
        </div>
      </header>

      <section className="card card-pad">
        <div className="flex justify-between items-start" style={{ marginBottom: 16 }}>
          <div>
            <h2 className="section-title">۱ • اشتراک کل اپ نِست</h2>
            <p className="small muted" style={{ marginTop: 4 }}>این لینک‌ها مستقیم‌اند و برای معرفی کلی محصول استفاده می‌شوند.</p>
          </div>
          <IconTile icon={Send} />
        </div>
        <div className="share-app-grid">
          {appShareLinks.map((l) => (
            <div key={l.key} className="share-app-row">
              <div className="grow">
                <strong>{l.title}</strong>
                <p className="tiny muted">{l.desc}</p>
                <code dir="ltr" className="share-path">{l.path}</code>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="soft" icon={Copy} onClick={() => copyAppLink(l.path, l.title)}>کپی</Button>
                <Link href={l.path} className="btn btn-secondary btn-sm"><ExternalLink size={13} /> باز کردن</Link>
                <button className="icon-btn" aria-label={`QR ${l.title}`} onClick={() => setQr(appPathLink(l.path))}><QrCode size={16} /></button>
              </div>
            </div>
          ))}
        </div>
        <div className="share-safe" style={{ marginTop: 16 }}>
          <ShieldCheck size={16} />
          <p>نکته مهم: آدرس بالای مرورگر شما همان لینک قابل اشتراک است. اگر روی پیش‌نمایش موقت هستید، برای لینک دائمی، اپ را روی دامنه خودتان منتشر کنید.</p>
        </div>
      </section>

      <section className="card card-pad">
        <div className="flex justify-between items-start" style={{ marginBottom: 16 }}>
          <div>
            <h2 className="section-title">۲ • ساخت لینک امن برای یک محتوا</h2>
            <p className="small muted" style={{ marginTop: 4 }}>برای گزارش، خاطره، رویداد یا دعوت ثبت‌نام؛ با انقضا و قابلیت لغو.</p>
          </div>
          <IconTile icon={Link2} tone="lilac" />
        </div>
        <div className="form-grid">
          <Field label="نوع محتوا">
            <select className="select" value={resourceType} onChange={(e) => { const t = e.target.value as ShareResourceType; setResourceType(t); setResult(null); setResourceId(t === "event" ? data.events[0]?.id || 1 : t === "memory" ? data.memories[0]?.id || 1 : t === "report" ? data.reports[0]?.id || 1 : 1); }}>
              <option value="event">رویداد</option>
              <option value="memory">خاطره کودک</option>
              <option value="report">گزارش روزانه</option>
              <option value="enrollment">دعوت ثبت‌نام</option>
              <option value="app">دعوت به نِست</option>
            </select>
          </Field>
          <Field label="انتخاب محتوا">
            <select className="select" value={resourceId} onChange={(e) => setResourceId(Number(e.target.value))}>
              {resourceOptions.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
            </select>
          </Field>
          <Field label="سازنده لینک">
            <input className="input" value={createdBy} onChange={(e) => setCreatedBy(e.target.value)} placeholder="مثلاً مدیر مهد" />
          </Field>
          <Field label="مدت اعتبار">
            <div className="flex gap-2" style={{ flexWrap: "wrap" }}>
              {expiryOptions.map((o) => <button key={o.value} className={`btn btn-sm ${expiry === o.value ? "btn-primary" : "btn-secondary"}`} onClick={() => setExpiry(o.value)}>{o.label}</button>)}
            </div>
          </Field>
        </div>
        <Button icon={Link2} loading={busy} onClick={create} style={{ marginTop: 16 }}>ساخت لینک امن</Button>
        {result && (
          <div className="share-result">
            <div className="flex justify-between items-center">
              <strong className="small">لینک آماده است</strong>
              <Badge tone={result.active ? "green" : "rose"}>{result.active ? "فعال" : "لغو شده"}</Badge>
            </div>
            <div className="share-link-row" style={{ marginTop: 10 }}>
              <code dir="ltr">{shareTokenLink(result.token)}</code>
              <button className="icon-btn active" aria-label="کپی" onClick={() => copyLink(result.token)}><Copy size={15} /></button>
            </div>
            <div className="flex gap-2" style={{ marginTop: 12, flexWrap: "wrap" }}>
              <a className="btn btn-secondary btn-sm" href={socialLinks(shareTokenLink(result.token), result.title).whatsapp} target="_blank" rel="noreferrer">واتساپ</a>
              <a className="btn btn-secondary btn-sm" href={socialLinks(shareTokenLink(result.token), result.title).telegram} target="_blank" rel="noreferrer">تلگرام</a>
              <a className="btn btn-secondary btn-sm" href={socialLinks(shareTokenLink(result.token), result.title).sms}>پیامک</a>
              <button className="btn btn-soft btn-sm" onClick={() => setQr(shareTokenLink(result.token))}><QrCode size={14} /> نمایش QR</button>
              <Link className="btn btn-ghost btn-sm" href={`/s/${result.token}`} target="_blank">پیش‌نمایش <ExternalLink size={12} /></Link>
            </div>
          </div>
        )}
      </section>

      <section className="card">
        <div className="table-toolbar">
          <div>
            <h2 className="section-title">۳ • مدیریت لینک‌های ساخته‌شده</h2>
            <p className="tiny muted">{fa(links.length)} لینک • بازدیدها و وضعیت هر لینک را ببینید و در صورت نیاز لغو کنید.</p>
          </div>
          <Button size="sm" variant="secondary" onClick={refresh}>به‌روزرسانی</Button>
        </div>
        {links.length === 0 && <EmptyState icon={Link2} title="هنوز لینکی ساخته نشده" description="از بخش بالا اولین لینک امن خود را بسازید." />}
        {links.length > 0 && (
          <div className="table-scroll">
            <table>
              <thead><tr><th>عنوان</th><th>نوع</th><th>سازنده</th><th>وضعیت</th><th>بازدید</th><th>اقدام</th></tr></thead>
              <tbody>
                {links.map((l) => (
                  <tr key={l.id}>
                    <td><strong>{l.title}</strong><div className="tiny muted" dir="ltr" style={{ textAlign: "right" }}>/s/{l.token}</div></td>
                    <td><Badge tone={l.resourceType === "event" ? "lilac" : l.resourceType === "memory" ? "peach" : l.resourceType === "report" ? "green" : "blue"}>{l.resourceType === "event" ? "رویداد" : l.resourceType === "memory" ? "خاطره" : l.resourceType === "report" ? "گزارش" : l.resourceType === "enrollment" ? "ثبت‌نام" : "دعوت"}</Badge></td>
                    <td className="muted">{l.createdBy}</td>
                    <td><Badge tone={!l.active ? "rose" : !l.expiresAt || new Date(l.expiresAt).getTime() > Date.now() ? "green" : "peach"}>{expiryLabel(l)}</Badge></td>
                    <td><span className="flex items-center gap-1"><Eye size={13} /> {fa(l.viewCount)}</span></td>
                    <td>
                      <div className="flex gap-1">
                        <button className="icon-btn" style={{ width: 30, height: 30 }} aria-label="کپی" onClick={() => copyLink(l.token)}><Copy size={14} /></button>
                        <Link className="icon-btn" style={{ width: 30, height: 30 }} aria-label="باز کردن" href={`/s/${l.token}`} target="_blank"><ExternalLink size={14} /></Link>
                        {l.active && <button className="icon-btn" style={{ width: 30, height: 30, color: "#b66d6d" }} aria-label="لغو" onClick={() => revoke(l.token)}><Trash2 size={14} /></button>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="dashboard-grid equal">
        <div className="card card-pad">
          <h2 className="section-title" style={{ marginBottom: 12 }}>چطور برای دیگران بفرستم؟</h2>
          {[
            { t: "واتساپ و تلگرام", d: "لینک را کپی کنید و مستقیم در چت خانواده یا کانال مهد بفرستید." },
            { t: "پیامک", d: "برای والدینی که پیام‌رسان ندارند، لینک کوتاه امن بهترین گزینه است." },
            { t: "اینستاگرام", d: "لینک عضویت /join را در بایو بگذارید و لینک رویداد را استوری کنید." },
            { t: "چاپ و پوستر", d: "از دکمه QR برای پوستر ورودی مهد یا اطلاعیه استفاده کنید." },
          ].map((i, idx) => (
            <div key={i.t} className="activity-item"><span className="icon-tile green" style={{ width: 30, height: 30 }}>{fa(idx + 1)}</span><div><p>{i.t}</p><span>{i.d}</span></div></div>
          ))}
        </div>
        <div className="card card-pad">
          <h2 className="section-title" style={{ marginBottom: 12 }}>امنیت و حریم خصوصی</h2>
          <div className="share-safe"><Timer size={15} /><p>لینک گزارش و خاطره فقط برای افراد مورد اعتماد است. انقضای کوتاه انتخاب کنید.</p></div>
          <div className="share-safe" style={{ marginTop: 10 }}><ShieldCheck size={15} /><p>لینک فاش شد؟ از جدول بالا «لغو» را بزنید؛ دسترسی بلافاصله بسته می‌شود.</p></div>
          <div className="divider" />
          <div className="flex items-center gap-3">
            <Avatar name="خانواده نِست" size={44} />
            <div className="grow"><strong className="small">پیشنهاد برای شروع</strong><p className="tiny muted">اول لینک /join را برای ۳ خانواده بفرستید و نتیجه را در بخش ثبت‌نام ببینید.</p></div>
          </div>
          <div className="flex gap-2" style={{ marginTop: 14 }}>
            <Button size="sm" icon={Copy} onClick={() => copyAppLink("/join", "صفحه عضویت")}>کپی لینک عضویت</Button>
            <Link href="/join" className="btn btn-secondary btn-sm">مشاهده صفحه</Link>
          </div>
        </div>
      </section>

      <Modal open={Boolean(qr)} onClose={() => setQr(null)} title="کد QR اشتراک" description="با دوربین گوشی اسکن کنید یا تصویر را ذخیره و چاپ کنید.">
        {qr && (
          <div style={{ textAlign: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={qrImage(qr, 220)} alt="QR اشتراک" width={220} height={220} style={{ margin: "0 auto", borderRadius: 12, border: "1px solid #eee" }} />
            <code dir="ltr" style={{ display: "block", marginTop: 12, fontSize: 11, wordBreak: "break-all" }}>{qr}</code>
            <div className="flex gap-2" style={{ marginTop: 14, justifyContent: "center" }}>
              <Button size="sm" icon={Copy} onClick={() => copyText(qr).then(() => setToast("لینک کپی شد"))}>کپی لینک</Button>
              <a className="btn btn-secondary btn-sm" href={qrImage(qr, 600)} download="nest-qr.png" target="_blank" rel="noreferrer">دانلود QR</a>
            </div>
          </div>
        )}
      </Modal>
      {toast && <Toast message={toast} onClose={() => setToast("")} />}
    </main>
  );
}
