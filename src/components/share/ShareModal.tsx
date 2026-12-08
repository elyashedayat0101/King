"use client";

import { useState } from "react";
import { Check, Copy, Link2, Mail, MessageCircle, Send, Share2, ShieldCheck, Timer } from "lucide-react";
import { Button, Field, Modal, Toast } from "@/components/ui";
import { copyText, expiryOptions, nativeShare, qrImage, resourceLabels, shareTokenLink, socialLinks, type ShareResourceType } from "@/lib/share";

export function ShareModal({
  open,
  onClose,
  resourceType,
  resourceId,
  title,
  createdBy = "مدیر مهد",
}: {
  open: boolean;
  onClose: () => void;
  resourceType: ShareResourceType;
  resourceId: number;
  title: string;
  createdBy?: string;
}) {
  const [expiry, setExpiry] = useState("7");
  const [busy, setBusy] = useState(false);
  const [token, setToken] = useState("");
  const [toast, setToast] = useState("");
  const url = token ? shareTokenLink(token) : "";
  const social = url ? socialLinks(url, `${title} • نِست`) : null;

  const create = async () => {
    setBusy(true);
    try {
      const res = await fetch("/api/share", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "create", resourceType, resourceId, title, createdBy, expiresInDays: expiry }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "ساخت لینک انجام نشد");
      setToken(data.link.token);
      setToast(data.message || "لینک ساخته شد");
    } catch (e) {
      setToast(e instanceof Error ? e.message : "خطایی رخ داد");
    } finally {
      setBusy(false);
    }
  };

  const copy = async () => {
    if (!url) return;
    const ok = await copyText(url);
    setToast(ok ? "لینک کپی شد؛ حالا می‌توانید ارسال کنید" : "کپی انجام نشد؛ لینک را دستی انتخاب کنید");
  };

  const systemShare = async () => {
    if (!url) return;
    const result = await nativeShare("نِست", `${title}`, url);
    if (result === "unsupported") {
      const ok = await copyText(url);
      setToast(ok ? "اشتراک‌گذاری سیستمی پشتیبانی نشد؛ لینک کپی شد" : "لینک را کپی و ارسال کنید");
    }
  };

  return (
    <>
      <Modal
        open={open}
        onClose={() => {
          setToken("");
          onClose();
        }}
        title={`اشتراک ${resourceLabels[resourceType]}`}
        description="یک لینک امن و قابل لغو بسازید و در هر پیام‌رسانی ارسال کنید."
        footer={
          !token ? (
            <>
              <Button variant="secondary" onClick={onClose}>
                انصراف
              </Button>
              <Button icon={Link2} loading={busy} onClick={create}>
                ساخت لینک امن
              </Button>
            </>
          ) : (
            <>
              <Button variant="secondary" onClick={onClose}>
                بستن
              </Button>
              <Button icon={Copy} onClick={copy}>
                کپی لینک
              </Button>
            </>
          )
        }
      >
        {!token ? (
          <div className="grid gap-4">
            <div className="share-preview">
              <span className="share-preview-icon">
                <Share2 size={18} />
              </span>
              <div>
                <strong>{title}</strong>
                <p>دسترسی فقط با این لینک؛ بدون نیاز به ورود به نِست.</p>
              </div>
            </div>
            <Field label="مدت اعتبار لینک">
              <div className="flex gap-2" style={{ flexWrap: "wrap" }}>
                {expiryOptions.map((o) => (
                  <button key={o.value} className={`btn ${expiry === o.value ? "btn-primary" : "btn-secondary"} btn-sm`} onClick={() => setExpiry(o.value)}>
                    {o.label}
                  </button>
                ))}
              </div>
            </Field>
            <div className="share-safe">
              <ShieldCheck size={16} />
              <p>هر زمان بخواهید می‌توانید لینک را از «مرکز اشتراک» غیرفعال کنید. بازدیدها شمارش می‌شوند.</p>
            </div>
          </div>
        ) : (
          <div className="grid gap-4">
            <Field label="لینک امن شما آماده است">
              <div className="share-link-row">
                <code dir="ltr">{url}</code>
                <button className="icon-btn active" onClick={copy} aria-label="کپی لینک">
                  {toast.includes("کپی شد") ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
            </Field>
            <div className="share-grid">
              <a className="share-channel" href={social?.whatsapp} target="_blank" rel="noreferrer">
                <MessageCircle size={18} />
                <span>واتساپ</span>
              </a>
              <a className="share-channel" href={social?.telegram} target="_blank" rel="noreferrer">
                <Send size={18} />
                <span>تلگرام</span>
              </a>
              <a className="share-channel" href={social?.sms}>
                <MessageCircle size={18} />
                <span>پیامک</span>
              </a>
              <a className="share-channel" href={social?.email}>
                <Mail size={18} />
                <span>ایمیل</span>
              </a>
            </div>
            <Button variant="soft" icon={Share2} onClick={systemShare} className="full-width">
              اشتراک با برنامه‌های گوشی
            </Button>
            <div className="share-qr">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={qrImage(url)} alt="کیوآر لینک اشتراک" width={132} height={132} loading="lazy" />
              <div>
                <strong>
                  <Timer size={13} style={{ display: "inline", marginLeft: 4 }} />
                  اعتبار: {expiryOptions.find((o) => o.value === expiry)?.label}
                </strong>
                <p>از کد QR برای پوستر مهد، اطلاعیه یا نمایش روی تلویزیون استفاده کنید.</p>
              </div>
            </div>
          </div>
        )}
      </Modal>
      {toast && <Toast message={toast} onClose={() => setToast("")} />}
    </>
  );
}

export function ShareButton({
  resourceType,
  resourceId,
  title,
  createdBy,
  label = "اشتراک",
  size = "sm",
  variant = "secondary",
}: {
  resourceType: ShareResourceType;
  resourceId: number;
  title: string;
  createdBy?: string;
  label?: string;
  size?: "sm" | "lg";
  variant?: "primary" | "secondary" | "soft" | "ghost" | "danger";
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button size={size} variant={variant} icon={Share2} onClick={() => setOpen(true)}>
        {label}
      </Button>
      <ShareModal open={open} onClose={() => setOpen(false)} resourceType={resourceType} resourceId={resourceId} title={title} createdBy={createdBy} />
    </>
  );
}
