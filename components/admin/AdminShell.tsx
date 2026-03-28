"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export type AdminTheme = "aurora" | "midnight";

const STORAGE_KEY = "owoshop-admin-theme";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<AdminTheme>("aurora");

  useEffect(() => {
    try {
      const s = localStorage.getItem(STORAGE_KEY) as AdminTheme | null;
      if (s === "midnight" || s === "aurora") setTheme(s);
    } catch {
      /* ignore */
    }
  }, []);

  const apply = (t: AdminTheme) => {
    setTheme(t);
    try {
      localStorage.setItem(STORAGE_KEY, t);
    } catch {
      /* ignore */
    }
  };

  return (
    <div
      data-admin-theme={theme}
      className={
        theme === "midnight"
          ? "rounded-[1.75rem] border border-slate-700/80 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-5 shadow-2xl shadow-black/40 ring-1 ring-white/5 sm:p-8"
          : "rounded-[1.75rem] border border-slate-200/90 bg-gradient-to-br from-white via-slate-50/90 to-brand-50/40 p-5 shadow-xl shadow-slate-300/30 ring-1 ring-white/60 sm:p-8"
      }
    >
      <div className="grid gap-8 lg:grid-cols-[260px_1fr] lg:gap-10">
        <aside
          className={
            theme === "midnight"
              ? "flex h-fit flex-col gap-6 rounded-2xl border border-slate-700/80 bg-slate-900/60 p-6 backdrop-blur-sm"
              : "flex h-fit flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white/90 p-6 shadow-soft backdrop-blur-sm"
          }
        >
          <div>
            <p
              className={
                theme === "midnight"
                  ? "text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-300/90"
                  : "text-[11px] font-bold uppercase tracking-[0.2em] text-brand-600"
              }
            >
              Yönetim paneli
            </p>
            <p
              className={`font-display mt-2 text-lg font-bold ${
                theme === "midnight" ? "text-white" : "text-slate-900"
              }`}
            >
              owoshop
              <span
                className={
                  theme === "midnight" ? "text-indigo-400" : "text-brand-500"
                }
              >
                {"//"}
              </span>
              tr
            </p>
          </div>

          <div className="space-y-2">
            <p
              className={
                theme === "midnight"
                  ? "text-[10px] font-semibold uppercase tracking-wider text-slate-500"
                  : "text-[10px] font-semibold uppercase tracking-wider text-slate-500"
              }
            >
              Tema
            </p>
            <div
              className={
                theme === "midnight"
                  ? "flex rounded-xl border border-slate-600/80 bg-slate-950/50 p-1"
                  : "flex rounded-xl border border-slate-200 bg-slate-100/80 p-1"
              }
            >
              <button
                type="button"
                onClick={() => apply("aurora")}
                className={`flex-1 rounded-lg px-3 py-2 text-xs font-bold transition ${
                  theme === "aurora"
                    ? "bg-white text-brand-800 shadow-sm"
                    : theme === "midnight"
                      ? "text-slate-400 hover:text-white"
                      : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Aurora
              </button>
              <button
                type="button"
                onClick={() => apply("midnight")}
                className={`flex-1 rounded-lg px-3 py-2 text-xs font-bold transition ${
                  theme === "midnight"
                    ? "bg-slate-700 text-white shadow-lg shadow-indigo-900/40"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Midnight
              </button>
            </div>
            <p className="text-[10px] leading-relaxed text-slate-500">
              Aurora: açık cam yüzey. Midnight: koyu konsol stili.
            </p>
          </div>

          <nav className="flex flex-col gap-1 text-sm font-semibold">
            <Link
              href="/admin"
              className={
                theme === "midnight"
                  ? "rounded-xl px-3 py-2.5 text-slate-300 transition hover:bg-white/5 hover:text-white"
                  : "rounded-xl px-3 py-2.5 text-slate-700 transition hover:bg-brand-50 hover:text-brand-900"
              }
            >
              Özet
            </Link>
            <Link
              href="/admin/kullanicilar"
              className={
                theme === "midnight"
                  ? "rounded-xl px-3 py-2.5 text-slate-300 transition hover:bg-white/5 hover:text-white"
                  : "rounded-xl px-3 py-2.5 text-slate-700 transition hover:bg-brand-50 hover:text-brand-900"
              }
            >
              Kullanıcılar
            </Link>
            <Link
              href="/admin/urunler"
              className={
                theme === "midnight"
                  ? "rounded-xl px-3 py-2.5 text-slate-300 transition hover:bg-white/5 hover:text-white"
                  : "rounded-xl px-3 py-2.5 text-slate-700 transition hover:bg-brand-50 hover:text-brand-900"
              }
            >
              Ürünler
            </Link>
          </nav>

          <Link
            href="/"
            className={
              theme === "midnight"
                ? "mt-2 rounded-xl border border-slate-600/80 px-3 py-2.5 text-center text-xs font-semibold text-indigo-200 transition hover:bg-slate-800"
                : "mt-2 rounded-xl border border-brand-200 bg-white/60 px-3 py-2.5 text-center text-xs font-semibold text-brand-800 transition hover:bg-brand-50"
            }
          >
            ← Mağazaya dön
          </Link>
        </aside>

        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
