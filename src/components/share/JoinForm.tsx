"use client";

import { useState } from "react";
import { Check, UserPlus } from "lucide-react";
import { Button, Field, Toast } from "@/components/ui";

export function JoinForm({ refToken }: { refToken?: string }) {
  const [form, setForm] = useState({ childName: "", parentName: "", phone: "", classroom: "آفتاب" });
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    setError("");
    if (!form.childName.trim() || !form.parentName.trim() || !form.phone.trim()) {
      setError("نام کودک، نام والد و شماره تماس الزامی است.");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/nest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "enrollment-request", ...form, ref: refToken }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "ثبت انجام نشد");
      setDone(true);
      setToast(data.message);
    } catch (e) {
      setError(e instanceof Error ? e.message : "خطایی رخ داد");
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <div className="empty-state" style={{ padding: "30px 10px" }}>
        <div className="icon-tile green" style={{ width: 62, height: 62, borderRadius: "50%" }}>
          <Check size={28} />
        </div>
        <h3>درخواست شما ثبت شد</h3>
        <p>کارشناس مهد کودک نِست به‌زودی با شماره {form.phone} تماس می‌گیرد. ممنون از اعتمادتان.</p>
        {toast && <Toast message={toast} onClose={() => setToast("")} />}
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      <div className="form-grid">
        <Field label="نام کودک *">
          <input className="input" value={form.childName} onChange={(e) => setForm({ ...form, childName: e.target.value })} placeholder="مثلاً آوا محمدی" />
        </Field>
        <Field label="نام والد *">
          <input className="input" value={form.parentName} onChange={(e) => setForm({ ...form, parentName: e.target.value })} placeholder="نام و نام خانوادگی" />
        </Field>
        <Field label="شماره موبایل *">
          <input className="input" dir="ltr" inputMode="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="0912 000 0000" />
        </Field>
        <Field label="کلاس مورد نظر">
          <select className="select" value={form.classroom} onChange={(e) => setForm({ ...form, classroom: e.target.value })}>
            <option>آفتاب</option>
            <option>شقایق</option>
            <option>نیلوفر</option>
          </select>
        </Field>
      </div>
      {error && <p className="field-error">{error}</p>}
      <Button icon={UserPlus} loading={busy} onClick={submit} className="full-width btn-lg">
        ثبت درخواست بازدید و ثبت‌نام
      </Button>
      <p className="tiny muted" style={{ textAlign: "center" }}>
        ثبت درخواست رایگان است و هیچ تعهدی ایجاد نمی‌کند.
      </p>
      {toast && <Toast message={toast} onClose={() => setToast("")} />}
    </div>
  );
}
