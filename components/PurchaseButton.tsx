"use client";

import { useState, useTransition } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { purchaseProduct } from "@/app/actions/shop";

type Props = {
  productId: string;
  price: number;
  stock: number;
  variant?: "default" | "key";
};

export function PurchaseButton({
  productId,
  price,
  stock,
  variant = "default",
}: Props) {
  const { data: session, status, update } = useSession();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [msg, setMsg] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const total = price * qty;

  const onBuy = () => {
    setMsg(null);
    if (status !== "authenticated") {
      router.push("/giris");
      return;
    }
    if (session?.user?.isBanned) {
      setMsg("Hesabınız engellenmiş.");
      return;
    }
    if (stock < qty) {
      setMsg("Yetersiz stok.");
      return;
    }
    if ((session?.user?.balance ?? 0) < total) {
      setMsg("Yetersiz bakiye.");
      return;
    }

    startTransition(async () => {
      const res = await purchaseProduct(productId, qty);
      if ("error" in res && res.error) {
        setMsg(res.error);
        return;
      }
      await update();
      router.refresh();
      setMsg("Satın alma başarılı.");
    });
  };

  if (stock <= 0) {
    return (
      <p className="text-sm font-semibold text-red-600">Stokta yok</p>
    );
  }

  const btnClass =
    variant === "key"
      ? "w-full rounded-xl bg-gradient-to-r from-brand-600 via-brand-600 to-indigo-700 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-brand-600/30 transition hover:brightness-110 active:scale-[0.99] disabled:opacity-60"
      : "w-full rounded-xl border border-brand-200/80 bg-white px-4 py-3 text-sm font-bold text-brand-900 shadow-sm transition hover:border-brand-300 hover:bg-brand-50/80 active:scale-[0.99] disabled:opacity-60";

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <label className="text-sm font-semibold text-slate-700" htmlFor={`qty-${productId}`}>
          Adet
        </label>
        <input
          id={`qty-${productId}`}
          type="number"
          min={1}
          max={stock}
          value={qty}
          onChange={(e) =>
            setQty(Math.max(1, Math.min(stock, Number(e.target.value) || 1)))
          }
          className="w-20 rounded-lg border border-slate-200/90 bg-white px-2 py-1.5 text-sm font-medium tabular-nums shadow-sm ring-brand-500/20 focus:border-brand-400 focus:outline-none focus:ring-2"
        />
        <span className="text-sm text-slate-600">
          Toplam:{" "}
          <strong className="font-display tabular-nums text-slate-900">{total.toFixed(2)} ₺</strong>
        </span>
      </div>
      <button
        type="button"
        onClick={onBuy}
        disabled={pending}
        className={btnClass}
      >
        {pending ? "İşleniyor..." : "Satın al"}
      </button>
      {msg && (
        <p
          className={`text-sm font-medium ${
            msg.includes("başarı") ? "text-emerald-700" : "text-red-600"
          }`}
        >
          {msg}
        </p>
      )}
    </div>
  );
}
