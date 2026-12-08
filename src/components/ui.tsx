"use client";

import { useEffect, useId, useState, type ButtonHTMLAttributes, type CSSProperties, type ReactNode } from "react";
import { AlertCircle, Check, ChevronDown, ChevronLeft, ChevronRight, Inbox, Loader2, Search, X, type LucideIcon } from "lucide-react";
import { fa } from "@/lib/format";

export function Logo({ compact = false, light = false }: { compact?: boolean; light?: boolean }) {
  return (
    <div className="logo" aria-label="نِست">
      <div className="logo-mark" style={light ? { background: "rgba(255,255,255,.16)", boxShadow: "none" } : undefined}>
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M6 21.5c3.8 0 7-3.2 7-7V9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M13 14.5c0 5 4 9 9 9 2.8 0 5-1.5 5-1.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M9 12.5c2.2-3.2 5.6-4.5 9-3.2-.1 3.6-2.6 6.5-6.2 6.9" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M18 17.2c2.5-2.8 5.6-3.5 8.3-2-.7 3.1-3.2 5.3-6.5 5.6" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M8 26h16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" opacity=".65" />
        </svg>
      </div>
      {!compact && <div className="logo-copy"><div className="logo-name" style={light ? { color: "white" } : undefined}>نِست</div><div className="logo-sub">همراه رشد هر کودک</div></div>}
    </div>
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "soft" | "ghost" | "danger"; size?: "sm" | "lg"; loading?: boolean; icon?: LucideIcon };
export function Button({ variant = "primary", size, loading, icon: Icon, children, className = "", disabled, ...props }: ButtonProps) {
  return <button className={`btn btn-${variant} ${size === "sm" ? "btn-sm" : size === "lg" ? "btn-lg" : ""} ${className}`} disabled={disabled || loading} {...props}>{loading ? <Loader2 size={16} className="animate-spin" /> : Icon ? <Icon size={16} /> : null}{children}</button>;
}

export function Avatar({ name, src, size = 38, className = "" }: { name: string; src?: string | null; size?: number; className?: string }) {
  const [failed, setFailed] = useState(false);
  return <div className={`avatar ${className}`} style={{ width: size, height: size, fontSize: size * .3 }} title={name}>{src && !failed ? <img src={src} alt={name} width={size} height={size} onError={() => setFailed(true)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : name.slice(0, 1)}</div>;
}

export function Badge({ children, tone = "gray", dot = false, style }: { children: ReactNode; tone?: string; dot?: boolean; style?: CSSProperties }) {
  return <span className={`badge badge-${tone}`} style={style}>{dot && <span className="dot" />}{children}</span>;
}

export const statusTone: Record<string, string> = { present: "present", active: "active", paid: "paid", published: "published", resolved: "present", approved: "present", late: "late", review: "review", draft: "draft", absent: "absent", unpaid: "unpaid", open: "rose", new: "green", leave: "gray", medium: "rose", low: "blue", high: "rose" };
export const statusLabels: Record<string, string> = { present: "حاضر", active: "فعال", paid: "پرداخت شده", published: "منتشر شده", resolved: "رسیدگی شده", approved: "تأیید شده", late: "تأخیر", review: "در حال بررسی", draft: "پیش‌نویس", absent: "غایب", unpaid: "در انتظار پرداخت", open: "باز", new: "جدید", leave: "مرخصی", medium: "متوسط", low: "کم", high: "زیاد" };
export function StatusBadge({ status }: { status: string }) { return <Badge tone={statusTone[status] || "gray"} dot>{statusLabels[status] || status}</Badge>; }

export function IconTile({ icon: Icon, tone = "green", size = 42 }: { icon: LucideIcon; tone?: string; size?: number }) {
  return <div className={`icon-tile ${tone}`} style={{ width: size, height: size }}><Icon size={size * .47} strokeWidth={1.8} /></div>;
}

export function Sparkline({ values, color = "#73917b", width = 76, height = 29 }: { values: number[]; color?: string; width?: number; height?: number }) {
  const id = useId().replace(/:/g, "");
  const max = Math.max(...values); const min = Math.min(...values);
  const points = values.map((v, i) => `${(i / (values.length - 1)) * width},${height - 3 - ((v - min) / (max - min || 1)) * (height - 6)}`).join(" ");
  return <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true"><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={color} stopOpacity=".16" /><stop offset="1" stopColor={color} stopOpacity="0" /></linearGradient></defs><polygon points={`0,${height} ${points} ${width},${height}`} fill={`url(#${id})`} /><polyline points={points} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function Progress({ value, color = "#78977f", height = 7 }: { value: number; color?: string; height?: number }) {
  return <div className="progress-track" style={{ height }} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}><div className="progress-fill" style={{ width: `${Math.min(100, Math.max(0, value))}%`, background: color }} /></div>;
}

export function Donut({ value, total, label }: { value: number; total: number; label: string }) {
  const radius = 57; const circumference = 2 * Math.PI * radius; const percent = total ? value / total : 0;
  return <div className="donut-wrap"><svg width="155" height="155" viewBox="0 0 155 155" style={{ transform: "rotate(-90deg)" }}><circle cx="77.5" cy="77.5" r={radius} fill="none" stroke="#f0f2ec" strokeWidth="15" /><circle cx="77.5" cy="77.5" r={radius} fill="none" stroke="#75937b" strokeWidth="15" strokeLinecap="round" strokeDasharray={`${percent * circumference} ${circumference}`} /></svg><div className="donut-center"><strong>{fa(Math.round(percent * 100))}٪</strong><span>{label}</span></div></div>;
}

export function Field({ label, error, help, children, className = "", style }: { label?: string; error?: string; help?: string; children: ReactNode; className?: string; style?: CSSProperties }) {
  return <div className={`field ${className}`} style={style}>{label && <label>{label}</label>}{children}{error ? <p className="field-error">{error}</p> : help ? <p className="field-help">{help}</p> : null}</div>;
}

export function SearchInput({ value, onChange, placeholder = "جستجو...", className = "" }: { value: string; onChange: (value: string) => void; placeholder?: string; className?: string }) {
  return <div className={`input-wrap ${className}`}><Search size={16} className="input-icon" /><input className="input has-icon" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label={placeholder} /></div>;
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (checked: boolean) => void; label: string }) {
  return <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)} className={`toggle ${checked ? "on" : ""}`} style={{ width: 42, height: 24, borderRadius: 99, border: 0, background: checked ? "#587866" : "#dce2d8", padding: 3, display: "flex", justifyContent: checked ? "flex-start" : "flex-end", transition: ".2s", direction: "ltr" }}><span style={{ width: 18, height: 18, borderRadius: "50%", background: "white", display: "block", boxShadow: "0 1px 4px rgba(0,0,0,.12)" }} /></button>;
}

export function Modal({ open, onClose, title, description, children, footer, wide = false }: { open: boolean; onClose: () => void; title: string; description?: string; children: ReactNode; footer?: ReactNode; wide?: boolean }) {
  useEffect(() => { if (!open) return; const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); }; document.addEventListener("keydown", onKey); document.body.style.overflow = "hidden"; return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; }; }, [open, onClose]);
  if (!open) return null;
  return <div className="overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }} role="presentation"><section className={`modal ${wide ? "wide" : ""}`} role="dialog" aria-modal="true" aria-labelledby="modal-title"><header className="modal-head"><div><h2 id="modal-title">{title}</h2>{description && <p>{description}</p>}</div><button className="icon-btn plain" onClick={onClose} aria-label="بستن"><X size={19} /></button></header><div className="modal-body">{children}</div>{footer && <footer className="modal-foot">{footer}</footer>}</section></div>;
}

export function ConfirmDialog({ open, onClose, onConfirm, title = "آیا مطمئن هستید؟", description, confirmLabel = "تأیید و ادامه", danger = true }: { open: boolean; onClose: () => void; onConfirm: () => void; title?: string; description: string; confirmLabel?: string; danger?: boolean }) {
  return <Modal open={open} onClose={onClose} title={title} footer={<><Button variant="secondary" onClick={onClose}>انصراف</Button><Button variant={danger ? "danger" : "primary"} onClick={() => { onConfirm(); onClose(); }}>{confirmLabel}</Button></>}><div className="flex gap-3 items-start"><div className="icon-tile rose"><AlertCircle size={21} /></div><p className="small muted" style={{ lineHeight: 2 }}>{description}</p></div></Modal>;
}

export function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => { const timer = setTimeout(onClose, 3500); return () => clearTimeout(timer); }, [message, onClose]);
  return <div className="toast" role="status"><span style={{ width: 22, height: 22, borderRadius: "50%", background: "rgba(255,255,255,.16)", display: "grid", placeItems: "center" }}><Check size={13} /></span>{message}</div>;
}

export function EmptyState({ icon: Icon = Inbox, title, description, action }: { icon?: LucideIcon; title: string; description: string; action?: ReactNode }) {
  return <div className="empty-state"><div className="empty-state-icon"><Icon size={27} strokeWidth={1.5} /></div><h3>{title}</h3><p>{description}</p>{action && <div style={{ marginTop: 8 }}>{action}</div>}</div>;
}

export function LoadingState() {
  return <div className="loading-state" aria-label="در حال بارگذاری"><div className="skeleton" style={{ height: 34, width: "35%" }} /><div className="skeleton" style={{ height: 120 }} /><div className="skeleton" style={{ height: 220 }} /></div>;
}

export function ErrorState({ onRetry }: { onRetry?: () => void }) {
  return <EmptyState icon={AlertCircle} title="مشکلی در دریافت اطلاعات پیش آمد" description="اتصال خود را بررسی کنید و دوباره تلاش کنید. اطلاعات شما محفوظ است." action={<Button variant="secondary" onClick={onRetry}>تلاش دوباره</Button>} />;
}

export function Tabs({ items, value, onChange }: { items: string[]; value: string; onChange: (value: string) => void }) {
  return <div className="tabs" role="tablist">{items.map((item) => <button key={item} role="tab" aria-selected={value === item} className={`tab ${value === item ? "active" : ""}`} onClick={() => onChange(item)}>{item}</button>)}</div>;
}

export function Pagination({ page, pages, onChange, total, perPage = 5 }: { page: number; pages: number; onChange: (page: number) => void; total: number; perPage?: number }) {
  return <div className="table-footer"><span>نمایش {fa(Math.min((page - 1) * perPage + 1, total))} تا {fa(Math.min(page * perPage, total))} از {fa(total)} مورد</span><div className="pagination"><button className="page-btn" onClick={() => onChange(page - 1)} disabled={page <= 1} aria-label="صفحه قبل"><ChevronRight size={13} /></button>{Array.from({ length: pages }, (_, i) => i + 1).map((p) => <button key={p} className={`page-btn ${p === page ? "active" : ""}`} onClick={() => onChange(p)}>{fa(p)}</button>)}<button className="page-btn" onClick={() => onChange(page + 1)} disabled={page >= pages} aria-label="صفحه بعد"><ChevronLeft size={13} /></button></div></div>;
}

export function PageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return <div className="page-heading"><div><h1>{title}</h1>{description && <p>{description}</p>}</div>{actions && <div className="heading-actions">{actions}</div>}</div>;
}

export function Segmented({ items, value, onChange }: { items: string[]; value: string; onChange: (value: string) => void }) {
  return <div className="segmented">{items.map((item) => <button key={item} className={item === value ? "active" : ""} onClick={() => onChange(item)}>{item}</button>)}</div>;
}

export function SelectChevron() { return <ChevronDown size={14} />; }
