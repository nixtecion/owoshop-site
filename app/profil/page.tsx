import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function ProfilPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/giris");

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: {
      transactions: { orderBy: { date: "desc" }, take: 20 },
    },
  });

  if (!user) redirect("/giris");

  const typeLabel: Record<string, string> = {
    PURCHASE: "Satın alma",
    BALANCE_LOAD: "Bakiye yükleme",
    ADMIN_ADJUST: "Admin düzenlemesi",
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-brand-100 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-brand-900">Profilim</h1>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-slate-500">E-posta</dt>
            <dd className="font-medium text-brand-900">{user.email}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Ad</dt>
            <dd className="font-medium text-brand-900">{user.name ?? "—"}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Bakiye</dt>
            <dd className="text-xl font-bold text-brand-700">
              {user.balance.toFixed(2)} ₺
            </dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Durum</dt>
            <dd className="font-medium">
              {user.isBanned ? (
                <span className="text-red-600">Engelli</span>
              ) : (
                <span className="text-emerald-700">Aktif</span>
              )}
            </dd>
          </div>
        </dl>
        <Link
          href="/bakiye-yukle"
          className="mt-6 inline-flex rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
        >
          Bakiye yükle (test)
        </Link>
      </div>

      <div className="rounded-2xl border border-brand-100 bg-white p-8 shadow-sm">
        <h2 className="text-lg font-semibold text-brand-900">
          Son hareketler
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead>
              <tr className="border-b border-brand-100 text-slate-500">
                <th className="py-2 pr-4">Tür</th>
                <th className="py-2 pr-4">Tutar</th>
                <th className="py-2 pr-4">Not</th>
                <th className="py-2">Tarih</th>
              </tr>
            </thead>
            <tbody>
              {user.transactions.map((t) => (
                <tr key={t.id} className="border-b border-brand-50">
                  <td className="py-2 pr-4">
                    {typeLabel[t.type] ?? t.type}
                  </td>
                  <td className="py-2 pr-4 font-medium">
                    {t.amount >= 0 ? "+" : ""}
                    {t.amount.toFixed(2)} ₺
                  </td>
                  <td className="py-2 pr-4 text-slate-600">{t.note ?? "—"}</td>
                  <td className="py-2 text-slate-500">
                    {new Date(t.date).toLocaleString("tr-TR")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {user.transactions.length === 0 && (
            <p className="py-6 text-center text-slate-500">Henüz hareket yok.</p>
          )}
        </div>
      </div>
    </div>
  );
}
