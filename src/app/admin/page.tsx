import { getNestData } from "@/lib/data";
import AdminApp from "@/components/admin/AdminApp";

export const dynamic = "force-dynamic";

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  const [data, params] = await Promise.all([getNestData(), searchParams]);
  return <AdminApp data={data} initialView={params.view || "overview"} />;
}
