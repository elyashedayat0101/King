import { getNestData } from "@/lib/data";
import TeacherApp from "@/components/teacher/TeacherApp";

export const dynamic = "force-dynamic";

export default async function TeacherPage() {
  const data = await getNestData();
  return <TeacherApp data={data} />;
}
