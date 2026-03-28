import { PurchaseButton } from "@/components/PurchaseButton";

type Product = {
  id: string;
  name: string;
  price: number;
  stock: number;
  kind: string;
};

function KeyBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-600/12 to-indigo-600/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-brand-800 ring-1 ring-brand-500/20">
      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 0117 9z"
        />
      </svg>
      Anahtar
    </span>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const isKey = product.kind === "key";

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-0 text-slate-900 shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-card ${
        isKey
          ? "border-brand-300/90 ring-1 ring-brand-400/25"
          : ""
      }`}
    >
      {isKey && (
        <div
          className="h-1 w-full bg-gradient-to-r from-brand-500 via-sky-400 to-indigo-500"
          aria-hidden
        />
      )}
      <div className="flex flex-1 flex-col p-6 pt-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-bold leading-snug tracking-tight text-slate-950">
            {product.name}
          </h3>
          {isKey && <KeyBadge />}
        </div>
        <div className="mt-5 flex items-end gap-1">
          <span className="font-display text-3xl font-bold tabular-nums tracking-tight text-brand-800">
            {product.price.toFixed(2)}
          </span>
          <span className="mb-1 text-sm font-semibold text-slate-400">₺</span>
        </div>
        <p className="mt-2 text-sm text-slate-500">
          Stok:{" "}
          <span className="font-semibold tabular-nums text-slate-700">{product.stock}</span>
        </p>
        <div className="mt-auto pt-6">
          <PurchaseButton
            productId={product.id}
            price={product.price}
            stock={product.stock}
            variant={isKey ? "key" : "default"}
          />
        </div>
      </div>
    </article>
  );
}
