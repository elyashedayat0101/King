"use client";

export type ShareResourceType = "report" | "memory" | "event" | "enrollment" | "app";

export const resourceLabels: Record<ShareResourceType, string> = {
  report: "گزارش روزانه",
  memory: "خاطره کودک",
  event: "رویداد مهد",
  enrollment: "دعوت ثبت‌نام",
  app: "دعوت به نِست",
};

export const expiryOptions = [
  { value: "1", label: "۱ روز" },
  { value: "7", label: "۷ روز" },
  { value: "30", label: "۳۰ روز" },
  { value: "never", label: "بدون انقضا" },
];

export function appPathLink(path: string): string {
  if (typeof window !== "undefined") return `${window.location.origin}${path}`;
  const base = process.env.NEXT_PUBLIC_APP_URL || "";
  return base ? `${base}${path}` : path;
}

export function shareTokenLink(token: string): string {
  return appPathLink(`/s/${token}`);
}

export async function copyText(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    try {
      const el = document.createElement("textarea");
      el.value = value;
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      return true;
    } catch {
      return false;
    }
  }
}

export async function nativeShare(title: string, text: string, url: string): Promise<"shared" | "unsupported" | "dismissed"> {
  if (typeof navigator !== "undefined" && "share" in navigator) {
    try {
      await (navigator as Navigator & { share: (d: { title: string; text: string; url: string }) => Promise<void> }).share({ title, text, url });
      return "shared";
    } catch {
      return "dismissed";
    }
  }
  return "unsupported";
}

export function socialLinks(url: string, title: string) {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  return {
    whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
    sms: `sms:?&body=${encodedTitle}%20${encodedUrl}`,
    email: `mailto:?subject=${encodedTitle}&body=${encodedUrl}`,
  };
}

export function qrImage(url: string, size = 180): string {
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&margin=8&color=303D38&bgcolor=ffffff&data=${encodeURIComponent(url)}`;
}

export const appShareLinks = [
  { key: "join", title: "صفحه عضویت خانواده‌ها", desc: "لینک عمومی ثبت‌نام؛ بدون نیاز به ورود", path: "/join" },
  { key: "parent", title: "اپ والدین", desc: "تجربه موبایل خانواده", path: "/parent" },
  { key: "teacher", title: "اپ معلم", desc: "تجربه موبایل معلم", path: "/teacher" },
  { key: "admin", title: "پنل مدیریت", desc: "داشبورد دسکتاپ مدیر", path: "/admin" },
  { key: "login", title: "ورود به نِست", desc: "ورود با موبایل و کد تأیید", path: "/login" },
];
