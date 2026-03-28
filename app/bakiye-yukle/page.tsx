"use client";

import { useState, useTransition } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { mockBalanceLoad } from "@/app/actions/shop";

export default function BakiyeYuklePage() {
  const { data: session, update } = useSession();
  const router = useRouter();
  const [amount, setAmount] = useState("100");
  const [msg, setMsg] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    const n = Number(amount.replace(",", "."));
    startTransition(async () => {
      const res = await mockBalanceLoad(n);
      if ("error" in res && res.error) {
        setMsg(res.error);
        return;
      }
      await update();
      router.refresh();
      setMsg("Bakiye (test) yüklendi.");
    });
  };

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div className="rounded-3xl border border-brand-100/90 bg-white/90 p-8 shadow-card backdrop-blur">
        <h1 className="text-2xl font-bold text-brand-950">Bakiye yükle (mock)</h1>
        <p className="mt-2 text-sm text-slate-600">
          Bu sayfa test içindir: gerçek ödeme entegrasyonu yoktur; tutar doğrudan
          hesabınıza eklenir.
        </p>
        {session?.user && (
          <p className="mt-4 rounded-lg bg-brand-50 px-3 py-2 text-sm text-brand-900">
            Güncel bakiye:{" "}
            <strong>{session.user.balance?.toFixed(2) ?? "0.00"} ₺</strong>
          </p>
        )}
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-brand-900" htmlFor="amt">
              Yüklenecek tutar (₺)
            </label>
            <input
              id="amt"
              type="text"
              inputMode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="mt-1 w-full rounded-lg border border-brand-200 px-3 py-2 text-sm outline-none ring-brand-500 focus:ring-2"
            />
          </div>
          {msg && (
            <p
              className={`text-sm ${
                msg.includes("yüklendi") ? "text-emerald-700" : "text-red-600"
              }`}
            >
              {msg}
            </p>
          )}
          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-lg bg-brand-600 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
          >
            {pending ? "Yükleniyor..." : "Bakiyeyi yükle"}
          </button>
        </form>
      </div>
    </div>
  );
}
