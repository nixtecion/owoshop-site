import Link from "next/link";
import { prisma } from "@/lib/prisma";
import {
  setUserBanFromForm,
  submitBalanceAdjust,
} from "@/app/actions/admin";

export const dynamic = "force-dynamic";

type Props = { searchParams?: { q?: string } };

export default async function AdminUsersPage({ searchParams }: Props) {
  const q = (searchParams?.q ?? "").trim();
  const users = await prisma.user.findMany({
    where: q
      ? {
          OR: [
            { email: { contains: q } },
            { name: { contains: q } },
          ],
        }
      : undefined,
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  const inputClass =
    "rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 admin-dark:border-slate-600 admin-dark:bg-slate-900 admin-dark:text-slate-100 admin-dark:placeholder:text-slate-500";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 admin-dark:text-white">
            Kullanıcılar
          </h1>
          <p className="mt-1 text-sm text-slate-600 admin-dark:text-slate-400">
            Ara, banla/ban kaldır, bakiye düzenle
          </p>
        </div>
        <form
          className="flex flex-wrap gap-2"
          method="get"
          action="/admin/kullanicilar"
        >
          <input
            name="q"
            defaultValue={q}
            placeholder="E-posta veya ad ara..."
            className={`min-w-[200px] ${inputClass}`}
          />
          <button
            type="submit"
            className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-brand-700 admin-dark:bg-indigo-600 admin-dark:hover:bg-indigo-500"
          >
            Ara
          </button>
          {q && (
            <Link
              href="/admin/kullanicilar"
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-50 admin-dark:border-slate-600 admin-dark:bg-slate-800 admin-dark:text-slate-200 admin-dark:hover:bg-slate-700"
            >
              Temizle
            </Link>
          )}
        </form>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200/90 bg-white shadow-sm admin-dark:border-slate-700 admin-dark:bg-slate-800/50 admin-dark:shadow-none">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 admin-dark:border-slate-700 admin-dark:bg-slate-900/80 admin-dark:text-slate-300">
              <th className="px-4 py-3 font-semibold">E-posta</th>
              <th className="px-4 py-3 font-semibold">Ad</th>
              <th className="px-4 py-3 font-semibold">Rol</th>
              <th className="px-4 py-3 font-semibold">Bakiye</th>
              <th className="px-4 py-3 font-semibold">Durum</th>
              <th className="px-4 py-3 font-semibold">İşlem</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr
                key={u.id}
                className="border-b border-slate-100 align-top admin-dark:border-slate-700/80"
              >
                <td className="px-4 py-3 font-medium text-slate-900 admin-dark:text-slate-100">
                  {u.email}
                </td>
                <td className="px-4 py-3 text-slate-700 admin-dark:text-slate-300">
                  {u.name ?? "—"}
                </td>
                <td className="px-4 py-3 text-slate-600 admin-dark:text-slate-400">
                  {u.role}
                </td>
                <td className="px-4 py-3 tabular-nums text-slate-800 admin-dark:text-slate-200">
                  {u.balance.toFixed(2)} ₺
                </td>
                <td className="px-4 py-3">
                  {u.isBanned ? (
                    <span className="font-medium text-red-600 admin-dark:text-red-400">
                      Banlı
                    </span>
                  ) : (
                    <span className="font-medium text-emerald-700 admin-dark:text-emerald-400">
                      Aktif
                    </span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-col gap-3">
                    <form action={setUserBanFromForm} className="flex gap-2">
                      <input type="hidden" name="userId" value={u.id} />
                      <input
                        type="hidden"
                        name="ban"
                        value={u.isBanned ? "0" : "1"}
                      />
                      <button
                        type="submit"
                        className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-800 hover:bg-slate-50 admin-dark:border-slate-600 admin-dark:bg-slate-900 admin-dark:text-slate-200 admin-dark:hover:bg-slate-800"
                      >
                        {u.isBanned ? "Ban kaldır" : "Banla"}
                      </button>
                    </form>
                    <form
                      action={submitBalanceAdjust}
                      className="flex flex-wrap items-center gap-2"
                    >
                      <input type="hidden" name="userId" value={u.id} />
                      <input
                        name="delta"
                        type="number"
                        step="0.01"
                        placeholder="± tutar"
                        className="w-28 rounded border border-slate-200 bg-white px-2 py-1 text-xs text-slate-900 admin-dark:border-slate-600 admin-dark:bg-slate-900 admin-dark:text-white"
                        required
                      />
                      <button
                        type="submit"
                        className="rounded-md bg-brand-600 px-2 py-1 text-xs font-semibold text-white hover:bg-brand-700 admin-dark:bg-indigo-600 admin-dark:hover:bg-indigo-500"
                      >
                        Bakiye
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {users.length === 0 && (
          <p className="p-8 text-center text-slate-500 admin-dark:text-slate-400">
            Kullanıcı bulunamadı.
          </p>
        )}
      </div>
    </div>
  );
}
