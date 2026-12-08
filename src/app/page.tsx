import { getNestData } from "@/lib/data";
import AdminApp from "@/components/admin/AdminApp";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getNestData();
  return <AdminApp data={data} initialView="overview" />;
}
