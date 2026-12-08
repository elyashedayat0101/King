import { getNestData } from "@/lib/data";
import ParentApp from "@/components/parent/ParentApp";

export const dynamic = "force-dynamic";

export default async function ParentPage() {
  const data = await getNestData();
  return <ParentApp data={data} />;
}
