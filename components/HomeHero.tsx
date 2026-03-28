import Link from "next/link";

function HeroPreviewCard() {
  return (
    <div className="relative mx-auto w-full max-w-md animate-float lg:mx-0">
      <div className="absolute -inset-1 rounded-[1.35rem] bg-gradient-to-br from-sky-400/40 via-brand-400/30 to-indigo-500/40 blur-xl" aria-hidden />
      <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-6 shadow-glow backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" aria-hidden />
        <div className="relative">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-brand-100/90">
              Teslimat önizlemesi
            </span>
            <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-200">
              Hazır
            </span>
          </div>
          <div className="mt-5 space-y-3 rounded-2xl border border-white/10 bg-black/20 p-4">
            <div className="flex items-center gap-2 text-[11px] font-medium text-brand-100/80">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgb(52_211_153)]" />
              Dijital anahtar
            </div>
            <div className="font-mono text-sm tracking-wider text-white/90">
              <span className="select-none blur-[5px]">XXXX-XXXX-XXXX-</span>
              <span className="text-white">OWO</span>
            </div>
            <p className="text-[11px] leading-relaxed text-brand-100/70">
              Satın alma sonrası profil ve sipariş kayıtlarında takip edilir.
            </p>
          </div>
          <div className="mt-4 flex gap-2">
            <div className="h-1 flex-1 rounded-full bg-white/20" />
            <div className="h-1 w-8 rounded-full bg-white/50" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function HomeHero() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-white/40 bg-gradient-to-br from-brand-600 via-brand-700 to-indigo-950 px-6 py-12 shadow-glow sm:px-10 sm:py-16 lg:px-14 lg:py-20">
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-sky-400/20 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-indigo-500/25 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.04%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')]"
        aria-hidden
      />

      <div className="relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="animate-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white/95 shadow-inner-light backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Canlı mağaza
          </p>
          <h1 className="font-display mt-6 text-balance text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.05]">
            Dijital anahtar alışverişinde üst seviye deneyim
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-100/95 sm:text-xl">
            Bakiye ile anında ödeme, şeffaf hareket geçmişi ve topluluk desteği.
            Tek panelden ürünleri yönet, anahtar rehberiyle güvende kal.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/#anahtarlar"
              className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-7 py-3.5 text-sm font-bold text-brand-900 shadow-xl shadow-brand-950/25 transition hover:bg-brand-50 hover:shadow-2xl"
            >
              Anahtarları keşfet
              <svg
                className="h-4 w-4 transition group-hover:translate-x-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
            <Link
              href="/anahtar-kullanim"
              className="inline-flex items-center justify-center rounded-2xl border border-white/35 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/12"
            >
              Nasıl kullanılır?
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-8 border-t border-white/15 pt-8 text-sm text-brand-100/90">
            <div>
              <p className="font-display text-2xl font-bold tabular-nums text-white">24/7</p>
              <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-brand-200/90">
                Panel erişimi
              </p>
            </div>
            <div className="hidden h-10 w-px bg-white/20 sm:block" aria-hidden />
            <div>
              <p className="font-display text-2xl font-bold text-white">Bakiye</p>
              <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-brand-200/90">
                Anında düşüş
              </p>
            </div>
            <div className="hidden h-10 w-px bg-white/20 sm:block" aria-hidden />
            <div>
              <p className="font-display text-2xl font-bold text-white">TR</p>
              <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-brand-200/90">
                Arayüz &amp; destek
              </p>
            </div>
          </div>
        </div>

        <div className="animate-fade-up animation-delay-100">
          <HeroPreviewCard />
        </div>
      </div>
    </section>
  );
}
