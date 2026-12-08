import Link from "next/link";
import { Compass } from "lucide-react";
import { Button, Logo } from "@/components/ui";

export default function NotFound() {
  return <main style={{ minHeight: "100svh", display: "grid", placeItems: "center", padding: 24 }}><section className="card card-pad" style={{ maxWidth: 430, textAlign: "center", padding: 38 }}><div style={{ display: "flex", justifyContent: "center", marginBottom: 25 }}><Logo /></div><div className="icon-tile green" style={{ width: 62, height: 62, borderRadius: "50%", margin: "0 auto 16px" }}><Compass size={27} /></div><h1 style={{ fontSize: 22 }}>این صفحه در نِست پیدا نشد</h1><p className="small muted" style={{ margin: "10px 0 23px", lineHeight: 2 }}>ممکن است نشانی تغییر کرده باشد. از خانه نِست ادامه دهید.</p><Link href="/"><Button>بازگشت به نمای کلی</Button></Link></section></main>;
}
