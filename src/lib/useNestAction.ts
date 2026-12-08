"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function useNestAction() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState("");
  const mutate = async (action: string, payload: Record<string, unknown> = {}) => {
    setBusy(true);
    try {
      const response = await fetch("/api/nest", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action, ...payload }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "عملیات انجام نشد");
      setToast(result.message || "تغییرات ذخیره شد");
      router.refresh();
      return true;
    } catch (error) {
      setToast(error instanceof Error ? error.message : "خطایی رخ داد");
      return false;
    } finally { setBusy(false); }
  };
  return { mutate, busy, toast, setToast };
}
