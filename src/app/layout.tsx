import type { Metadata, Viewport } from "next";
import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/500.css";
import "@fontsource/vazirmatn/600.css";
import "@fontsource/vazirmatn/700.css";
import "@fontsource/vazirmatn/800.css";
import "./globals.css";
import { DemoBanner } from "@/components/DemoBanner";

export const metadata: Metadata = {
  title: {
    default: "نِست | همراه رشد هر کودک",
    template: "%s | نِست",
  },
  description: "اکوسیستم هوشمند مدیریت مهد کودک؛ همراهی امن والدین، معلمان و مدیران.",
  applicationName: "نِست",
  openGraph: {
    title: "نِست | همراه رشد هر کودک",
    description: "گزارش روزانه، دفتر خاطره، ارتباط با معلم و مدیریت امن مهد در یک‌جا.",
    locale: "fa_IR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "نِست | همراه رشد هر کودک",
    description: "گزارش روزانه، دفتر خاطره، ارتباط با معلم و مدیریت امن مهد در یک‌جا.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#587866",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <DemoBanner />
        {children}
      </body>
    </html>
  );
}
