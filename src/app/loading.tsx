import { LoadingState } from "@/components/ui";

export default function Loading() {
  return <main style={{ maxWidth: 1200, margin: "0 auto", padding: "50px 30px" }}><div style={{ marginBottom: 25 }}><div className="skeleton" style={{ height: 30, width: 220, marginBottom: 10 }} /><div className="skeleton" style={{ height: 15, width: 330 }} /></div><LoadingState /></main>;
}
