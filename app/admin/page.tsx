import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [salesAgg, activeUsers, bannedUsers] = await Promise.all([
    prisma.transaction.aggregate({
      where: { type: "PURCHASE" },
      _sum: { amount: true },
    }),
    prisma.user.count({ where: { isBanned: false } }),
    prisma.user.count({ where: { isBanned: true } }),
  ]);

  const totalSales = salesAgg._sum.amount ?? 0;

  const cards = [
    {
      title: "Toplam satış (₺)",
      value: totalSales.toFixed(2),
      hint: "PURCHASE işlemlerinin tutar toplamı",
      accent: "from-brand-500 to-indigo-600",
    },
    {
      title: "Aktif kullanıcı",
      value: String(activeUsers),
      hint: "Banlı olmayan hesaplar",
      accent: "from-emerald-500 to-teal-600",
    },
    {
      title: "Banlı kullanıcı",
      value: String(bannedUsers),
      hint: "Engellenmiş hesaplar",
      accent: "from-amber-500 to-orange-600",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900 admin-dark:text-white sm:text-3xl">
          Özet
        </h1>
        <p className="mt-2 text-sm text-slate-600 admin-dark:text-slate-400">
          owoshop<span className="text-brand-600 admin-dark:text-indigo-400">{"//"}</span>tr
          {" — "}canlı istatistikler
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-3">
        {cards.map((c) => (
          <div
            key={c.title}
            className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-soft admin-dark:border-slate-700 admin-dark:bg-slate-800/70 admin-dark:shadow-none"
          >
            <div
              className={`absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${c.accent} opacity-[0.12] blur-2xl transition group-hover:opacity-20 admin-dark:opacity-20`}
              aria-hidden
            />
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 admin-dark:text-slate-400">
              {c.title}
            </p>
            <p className="font-display mt-3 text-3xl font-bold tabular-nums text-slate-900 admin-dark:text-white">
              {c.value}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-500 admin-dark:text-slate-500">
              {c.hint}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
