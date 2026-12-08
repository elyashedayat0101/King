import { getNestData, getSharedLinks } from "@/lib/data";
import { ShareCenterClient } from "@/components/share/ShareCenterClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "مرکز اشتراک نِست | ساخت و مدیریت لینک",
  description: "لینک اپ، دعوت ثبت‌نام، رویداد، خاطره و گزارش روزانه را بسازید، کپی کنید و مدیریت کنید.",
};

export default async function SharePage() {
  const [data, links] = await Promise.all([getNestData(), getSharedLinks()]);
  return <ShareCenterClient data={data} initialLinks={links} />;
}
