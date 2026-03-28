"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createProduct } from "@/app/actions/admin";

const inputClass =
  "mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 admin-dark:border-slate-600 admin-dark:bg-slate-900 admin-dark:text-slate-100 admin-dark:focus:border-indigo-500 admin-dark:focus:ring-indigo-500/30";

const labelClass =
  "text-xs font-medium text-slate-600 admin-dark:text-slate-400";

export function CreateProductForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(async () => {
      const res = await createProduct(fd);
      if ("error" in res && res.error) {
        setError(res.error);
        return;
      }
      setError(null);
      e.currentTarget.reset();
      router.refresh();
    });
  };

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4 rounded-2xl border border-slate-200/90 bg-gradient-to-br from-white to-brand-50/40 p-6 shadow-soft admin-dark:border-slate-700 admin-dark:from-slate-900/80 admin-dark:to-indigo-950/40 admin-dark:shadow-none"
    >
      <div>
        <h3 className="font-display text-lg font-bold text-slate-900 admin-dark:text-white">
          Yeni ürün
        </h3>
        <p className="mt-1 text-sm text-slate-600 admin-dark:text-slate-400">
          Dijital anahtar / lisans için türü &quot;Anahtar&quot; seç.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="np-name">
            Ad
          </label>
          <input id="np-name" name="name" required className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="np-kind">
            Tür
          </label>
          <select
            id="np-kind"
            name="kind"
            defaultValue="other"
            className={inputClass}
          >
            <option value="other">Genel ürün</option>
            <option value="key">Dijital anahtar</option>
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="np-price">
            Fiyat (₺)
          </label>
          <input
            id="np-price"
            name="price"
            type="number"
            step="0.01"
            min={0}
            required
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="np-stock">
            Stok
          </label>
          <input
            id="np-stock"
            name="stock"
            type="number"
            min={0}
            required
            className={inputClass}
          />
        </div>
      </div>
      {error && (
        <p className="text-sm font-medium text-red-600 admin-dark:text-red-400">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-brand-700 disabled:opacity-60 admin-dark:bg-indigo-600 admin-dark:hover:bg-indigo-500"
      >
        {pending ? "Ekleniyor..." : "Ürün ekle"}
      </button>
    </form>
  );
}
