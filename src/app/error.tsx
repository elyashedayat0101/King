"use client";

import { AlertCircle, RotateCcw } from "lucide-react";
import { Button, Logo } from "@/components/ui";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main style={{ minHeight: "100svh", display: "grid", placeItems: "center", padding: 24, background: "#f7f8f5" }}><section className="card card-pad" style={{ maxWidth: 430, textAlign: "center", padding: 35 }}><div style={{ display: "flex", justifyContent: "center", marginBottom: 22 }}><Logo /></div><div className="icon-tile rose" style={{ margin: "0 auto 15px", width: 58, height: 58, borderRadius: "50%" }}><AlertCircle size={25} /></div><h1 style={{ fontSize: 20 }}>چیزی درست پیش نرفت</h1><p className="small muted" style={{ margin: "10px 0 22px", lineHeight: 2 }}>اطلاعات شما محفوظ است. اتصال خود را بررسی کنید و دوباره تلاش کنید.</p><Button icon={RotateCcw} onClick={reset}>تلاش دوباره</Button></section></main>;
}
