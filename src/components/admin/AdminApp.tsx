"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard, Building2, Baby, UsersRound, UserPlus, School, ContactRound,
  CalendarCheck2, BookOpenCheck, ClipboardList, MessagesSquare, Wallet, HeartPulse,
  ShieldAlert, CalendarDays, Bus, ChartNoAxesCombined, ShieldCheck, Settings2,
  Palette, Search, Bell, ChevronDown, ChevronLeft, PanelRightClose, PanelRightOpen,
  Menu, X, CheckCheck, CircleHelp, LogOut, ExternalLink, Sparkles, ArrowUpLeft, Home,
  GraduationCap, Smartphone, MessageCircle, Command, Share2,
} from "lucide-react";
import { Avatar, Logo, Modal, SearchInput, Toast } from "@/components/ui";
import { AdminOverview } from "@/components/admin/AdminOverview";
import { AdminEntityViews } from "@/components/admin/AdminEntityViews";
import { DesignSystem } from "@/components/admin/DesignSystem";
import type { NestData } from "@/lib/types";
import { fa } from "@/lib/format";

const groups: { label: string; items: { key: string; label: string; icon: typeof Home; count?: string }[] }[] = [
  { label: "فضای کاری", items: [
    { key: "overview", label: "نمای کلی", icon: LayoutDashboard },
    { key: "branches", label: "شعبه‌ها", icon: Building2 },
  ]},
  { label: "مدیریت مهد", items: [
    { key: "children", label: "کودکان", icon: Baby, count: "۸" },
    { key: "families", label: "خانواده‌ها", icon: UsersRound },
    { key: "enrollment", label: "ثبت‌نام‌ها", icon: UserPlus, count: "۳" },
    { key: "classrooms", label: "کلاس‌ها", icon: School },
    { key: "staff", label: "کارکنان", icon: ContactRound },
  ]},
  { label: "عملیات روزانه", items: [
    { key: "attendance", label: "حضور و غیاب", icon: CalendarCheck2 },
    { key: "education", label: "آموزش و رشد", icon: BookOpenCheck },
    { key: "reports", label: "گزارش‌های روزانه", icon: ClipboardList, count: "۱" },
    { key: "communication", label: "ارتباطات", icon: MessagesSquare, count: "۲" },
    { key: "finance", label: "مالی و صورتحساب", icon: Wallet },
    { key: "health", label: "تغذیه و سلامت", icon: HeartPulse },
    { key: "incidents", label: "حوادث", icon: ShieldAlert, count: "۱" },
    { key: "events", label: "رویدادها", icon: CalendarDays },
    { key: "transportation", label: "سرویس‌های حمل‌ونقل", icon: Bus },
  ]},
  { label: "تحلیل و سیستم", items: [
    { key: "analytics", label: "گزارش‌های تحلیلی", icon: ChartNoAxesCombined },
    { key: "roles", label: "نقش‌ها و دسترسی‌ها", icon: ShieldCheck },
    { key: "settings", label: "تنظیمات", icon: Settings2 },
    { key: "design", label: "راهنمای طراحی نِست", icon: Palette },
  ]},
];

const viewLabels = Object.fromEntries(groups.flatMap((g) => g.items.map((i) => [i.key, i.label])));

export default function AdminApp({ data, initialView }: { data: NestData; initialView: string }) {
  const router = useRouter();
  const [view, setView] = useState(initialView);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const [notificationsRead, setNotificationsRead] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => { setView(initialView); }, [initialView]);
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") { event.preventDefault(); setSearchOpen(true); }
    };
    window.addEventListener("keydown", handler); return () => window.removeEventListener("keydown", handler);
  }, []);

  const navigate = (key: string) => { setView(key); setMobileOpen(false); router.push(`/admin?view=${key}`); };
  const searchResults = useMemo(() => {
    const navResults = groups.flatMap((g) => g.items).filter((i) => i.label.includes(query)).map((i) => ({ title: i.label, sub: "صفحه مدیریت", view: i.key }));
    const childResults = data.children.filter((c) => `${c.name} ${c.family} ${c.classroom}`.includes(query)).map((c) => ({ title: `${c.name} ${c.family}`, sub: `کلاس ${c.classroom} · والد: ${c.parentName}`, view: "children" }));
    return [...navResults, ...childResults].slice(0, 8);
  }, [query, data.children]);

  return <div className="admin-shell">
    {mobileOpen && <div className="overlay" style={{ zIndex: 35 }} onClick={() => setMobileOpen(false)} />}
    <aside className={`sidebar ${collapsed ? "collapsed" : ""} ${mobileOpen ? "mobile-open" : ""}`}>
      <div className="sidebar-head"><Link href="/admin" onClick={() => navigate("overview")}><Logo compact={collapsed} /></Link><button className="icon-btn plain desktop-collapse" onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? "باز کردن منو" : "جمع کردن منو"}>{collapsed ? <PanelRightOpen size={17} /> : <PanelRightClose size={17} />}</button><button className="icon-btn plain" onClick={() => setMobileOpen(false)} style={{ display: mobileOpen ? "inline-flex" : "none" }} aria-label="بستن منو"><X size={18} /></button></div>
      <div style={{ position: "relative" }}>
        <button className="workspace-switch" onClick={() => setWorkspaceOpen(!workspaceOpen)} style={{ width: collapsed ? "auto" : "calc(100% - 32px)", border: "none" }}><span className="workspace-icon"><School size={17} /></span><span className="grow" style={{ textAlign: "right" }}><span className="workspace-name">مهد کودک نِست</span><br /><span className="workspace-sub">شعبه سعادت‌آباد</span></span><ChevronDown size={13} className="workspace-chevron" /></button>
        {workspaceOpen && <div className="dropdown" style={{ right: 16, left: 16, width: "auto", top: 60 }}><div className="dropdown-head"><strong style={{ fontSize: 11 }}>تغییر شعبه</strong><span className="tiny muted">۲ شعبه فعال</span></div><button className="dropdown-item" onClick={() => { setWorkspaceOpen(false); setToast("شعبه سعادت‌آباد انتخاب شد"); }}><Building2 size={16} /><span className="grow"><strong>سعادت‌آباد</strong><br /><span className="muted">۸ کودک · ۳ کلاس</span></span><span className="dot primary-text" /></button><button className="dropdown-item" onClick={() => { setWorkspaceOpen(false); setToast("شعبه پونک انتخاب شد"); }}><Building2 size={16} /><span className="grow"><strong>پونک</strong><br /><span className="muted">۱۲ کودک · ۴ کلاس</span></span></button></div>}
      </div>
      <nav className="sidebar-nav" aria-label="ناوبری اصلی">{groups.map((group) => <div key={group.label}><div className="nav-section-label">{group.label}</div>{group.items.map((item) => <Link key={item.key} href={`/admin?view=${item.key}`} onClick={() => navigate(item.key)} className={`nav-item ${view === item.key ? "active" : ""}`} title={item.label}><item.icon size={18} strokeWidth={view === item.key ? 2 : 1.7} /><span className="nav-label">{item.label}</span>{item.count && <span className="nav-count">{item.count}</span>}</Link>)}</div>)}</nav>
      <div className="sidebar-footer"><div className="help-card"><div className="icon-tile green" style={{ width: 33, height: 33, borderRadius: 10 }}><CircleHelp size={17} /></div><div className="sidebar-footer-copy"><p>به راهنما نیاز دارید؟</p><span>تیم پشتیبانی نِست</span></div><ChevronLeft size={14} className="sidebar-footer-copy" /></div></div>
    </aside>

    <div className={`admin-main ${collapsed ? "expanded" : ""}`}>
      <header className="topbar">
        <div className="topbar-left"><button className="icon-btn plain mobile-menu-btn" onClick={() => setMobileOpen(true)} aria-label="باز کردن منو"><Menu size={20} /></button><div className="breadcrumb"><Home size={13} /><span>مهد کودک نِست</span><ChevronLeft size={12} /><strong style={{ color: "#5b675f", fontWeight: 500 }}>{viewLabels[view] || "نمای کلی"}</strong></div></div>
        <div className="topbar-right">
          <button className="search-box" onClick={() => setSearchOpen(true)} style={{ border: 0, background: "transparent", padding: 0, textAlign: "right" }}><div className="flex items-center gap-2" style={{ height: 40, background: "#f8f9f6", border: "1px solid #edf0e9", borderRadius: 11, padding: "0 12px", color: "#98a199" }}><Search size={16} /><span style={{ flex: 1, fontSize: 11 }}>جستجو در نِست...</span><kbd style={{ fontSize: 9, border: "1px solid #e2e7de", padding: "1px 5px", borderRadius: 5, direction: "ltr" }}>⌘ K</kbd></div></button>
          <div className="topbar-divider" />
          <Link href="/share" className="btn btn-soft btn-sm" title="مرکز اشتراک و لینک‌ها"><Share2 size={14} /> اشتراک</Link>
          <div className="flex items-center gap-2" style={{ fontSize: 10, color: "#7a857d", background: "#f6f8f2", padding: "7px 10px", borderRadius: 10 }}><CalendarDays size={14} /><span>شنبه، ۲۴ آذر ۱۴۰۴</span></div>
          <div style={{ position: "relative" }}><button className={`icon-btn plain ${notificationsOpen ? "active" : ""}`} onClick={() => { setNotificationsOpen(!notificationsOpen); setProfileOpen(false); }} aria-label="اعلان‌ها"><Bell size={19} />{!notificationsRead && <span className="notification-indicator" />}</button>{notificationsOpen && <div className="dropdown"><div className="dropdown-head"><strong style={{ fontSize: 12 }}>اعلان‌ها</strong><button className="link" style={{ border: 0, background: "none" }} onClick={() => { setNotificationsRead(true); setToast("همه اعلان‌ها خوانده شدند"); }}><CheckCheck size={13} />خواندن همه</button></div><button className="dropdown-item unread" onClick={() => { setNotificationsOpen(false); navigate("incidents"); }}><span className="icon-tile rose" style={{ width: 33, height: 33 }}><ShieldAlert size={16} /></span><span className="grow"><strong>گزارش حادثه نیاز به بررسی دارد</strong><br /><span className="muted">کوثر احمدی · ۱۵ دقیقه پیش</span></span>{!notificationsRead && <span className="notification-dot" />}</button><button className="dropdown-item unread" onClick={() => { setNotificationsOpen(false); navigate("reports"); }}><span className="icon-tile lilac" style={{ width: 33, height: 33 }}><ClipboardList size={16} /></span><span className="grow"><strong>گزارش روزانه آوا آماده تأیید است</strong><br /><span className="muted">مریم رضایی · ۱ ساعت پیش</span></span>{!notificationsRead && <span className="notification-dot" />}</button><button className="dropdown-item" onClick={() => { setNotificationsOpen(false); navigate("enrollment"); }}><span className="icon-tile green" style={{ width: 33, height: 33 }}><UserPlus size={16} /></span><span className="grow"><strong>۲ درخواست ثبت‌نام جدید</strong><br /><span className="muted">برای کلاس‌های آفتاب و شقایق</span></span></button></div>}</div>
          <div style={{ position: "relative" }}><button className="profile-trigger" onClick={() => { setProfileOpen(!profileOpen); setNotificationsOpen(false); }}><Avatar name="سارا احمدی" size={36} /><div className="profile-copy"><div className="profile-name">سارا احمدی</div><div className="profile-role">مدیر مهد</div></div><ChevronDown size={13} /></button>{profileOpen && <div className="dropdown" style={{ width: 240 }}><div className="dropdown-head"><div><strong style={{ fontSize: 12 }}>سارا احمدی</strong><div className="tiny muted">sara@nest.ir</div></div><BadgeTone /></div><Link className="dropdown-item" href="/parent"><Smartphone size={16} /><span>مشاهده تجربه والدین</span><ExternalLink size={12} style={{ marginRight: "auto" }} /></Link><Link className="dropdown-item" href="/teacher"><GraduationCap size={16} /><span>مشاهده تجربه معلمان</span><ExternalLink size={12} style={{ marginRight: "auto" }} /></Link><Link className="dropdown-item" href="/share"><Share2 size={16} /><span>مرکز اشتراک و لینک‌ها</span><ExternalLink size={12} style={{ marginRight: "auto" }} /></Link><Link className="dropdown-item" href="/join"><UserPlus size={16} /><span>صفحه عمومی عضویت</span><ExternalLink size={12} style={{ marginRight: "auto" }} /></Link><button className="dropdown-item" onClick={() => { setProfileOpen(false); navigate("settings"); }}><Settings2 size={16} /><span>تنظیمات حساب</span></button><div className="divider" style={{ margin: "4px 0" }} /><Link className="dropdown-item" href="/login" style={{ color: "#b66d6d" }}><LogOut size={16} /><span>خروج از حساب</span></Link></div>}</div>
        </div>
      </header>
      <main className="page-content" id="main-content">
        {view === "overview" && <AdminOverview data={data} navigate={navigate} />}
        {view !== "overview" && view !== "design" && <AdminEntityViews view={view} data={data} navigate={navigate} notify={setToast} />}
        {view === "design" && <DesignSystem />}
      </main>
    </div>

    <Modal open={searchOpen} onClose={() => setSearchOpen(false)} title="جستجوی سراسری" description="کودکان، خانواده‌ها و صفحات مدیریت را پیدا کنید."><SearchInput value={query} onChange={setQuery} placeholder="نام کودک، کلاس یا صفحه..." /><div style={{ marginTop: 15 }}>{searchResults.map((result, i) => <button key={`${result.title}-${i}`} className="dropdown-item" style={{ borderRadius: 11 }} onClick={() => { setSearchOpen(false); setQuery(""); navigate(result.view); }}><span className="icon-tile green" style={{ width: 34, height: 34 }}>{result.view === "children" ? <Baby size={16} /> : <Search size={15} />}</span><span><strong>{result.title}</strong><br /><span className="muted">{result.sub}</span></span><ChevronLeft size={14} style={{ marginRight: "auto" }} /></button>)}{!searchResults.length && <p className="muted small" style={{ textAlign: "center", padding: 25 }}>نتیجه‌ای پیدا نشد.</p>}</div></Modal>
    {toast && <Toast message={toast} onClose={() => setToast("")} />}
  </div>;
}

function BadgeTone() { return <span className="badge badge-green">مدیر ارشد</span>; }
