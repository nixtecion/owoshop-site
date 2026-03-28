import { prisma } from "@/lib/prisma";
import { CreateProductForm } from "@/components/CreateProductForm";
import {
  deleteProductForm,
  submitProductUpdate,
} from "@/app/actions/admin";

export const dynamic = "force-dynamic";

const fieldClass =
  "mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm admin-dark:border-slate-600 admin-dark:bg-slate-900 admin-dark:text-slate-100";

const labelClass =
  "text-xs font-medium text-slate-600 admin-dark:text-slate-400";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900 admin-dark:text-white">
          Ürün yönetimi
        </h1>
        <p className="mt-1 text-sm text-slate-600 admin-dark:text-slate-400">
          Anahtar ürünleri mağazada ayrı bölümde listelenir.
        </p>
      </div>

      <CreateProductForm />

      <div className="space-y-4">
        <h2 className="font-display text-lg font-bold text-slate-900 admin-dark:text-white">
          Mevcut ürünler
        </h2>
        <div className="grid gap-6">
          {products.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-soft admin-dark:border-slate-700 admin-dark:bg-slate-800/60 admin-dark:shadow-none"
            >
              <form action={submitProductUpdate} className="space-y-3">
                <input type="hidden" name="productId" value={p.id} />
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Ad</label>
                    <input
                      name="name"
                      defaultValue={p.name}
                      required
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Tür</label>
                    <select
                      name="kind"
                      defaultValue={p.kind === "key" ? "key" : "other"}
                      className={fieldClass}
                    >
                      <option value="other">Genel ürün</option>
                      <option value="key">Dijital anahtar</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Fiyat (₺)</label>
                    <input
                      name="price"
                      type="number"
                      step="0.01"
                      min={0}
                      defaultValue={p.price}
                      required
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Stok</label>
                    <input
                      name="stock"
                      type="number"
                      min={0}
                      defaultValue={p.stock}
                      required
                      className={fieldClass}
                    />
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="submit"
                    className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-brand-700 admin-dark:bg-indigo-600 admin-dark:hover:bg-indigo-500"
                  >
                    Kaydet
                  </button>
                </div>
              </form>
              <form action={deleteProductForm} className="mt-3 border-t border-slate-100 pt-3 admin-dark:border-slate-700">
                <input type="hidden" name="productId" value={p.id} />
                <button
                  type="submit"
                  className="text-sm font-semibold text-red-600 transition hover:text-red-800 admin-dark:text-red-400 admin-dark:hover:text-red-300"
                >
                  Ürünü sil
                </button>
              </form>
            </div>
          ))}
        </div>
        {products.length === 0 && (
          <p className="rounded-xl border border-dashed border-slate-200 bg-slate-50/80 p-6 text-center text-slate-600 admin-dark:border-slate-600 admin-dark:bg-slate-900/50 admin-dark:text-slate-400">
            Henüz ürün yok.
          </p>
        )}
      </div>
    </div>
  );
}
