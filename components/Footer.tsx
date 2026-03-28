import Link from "next/link";

export function Footer() {
  return (
    <footer className="relative z-10 mt-20 border-t border-brand-200/80 bg-gradient-to-b from-white/95 to-brand-50/40 text-slate-800 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-lg font-bold tracking-tight text-brand-900">
              owoshop<span className="text-brand-500">{"//"}</span>tr
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
              Dijital anahtar ve lisans ürünleri için bakiye tabanlı mağaza. Hızlı
              işlem, şeffaf bakiye ve güvenli hesap yönetimi.
            </p>
            <a
              href="https://discord.gg/owoshop"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl border border-[#5865F2]/30 bg-[#5865F2]/10 px-4 py-2.5 text-sm font-semibold text-[#4752C4] transition hover:bg-[#5865F2]/15"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
              </svg>
              Discord topluluğu
            </a>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
              Mağaza
            </p>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>
                <Link className="transition hover:text-brand-800" href="/#anahtarlar">
                  Anahtarlar
                </Link>
              </li>
              <li>
                <Link className="transition hover:text-brand-800" href="/#diger">
                  Diğer ürünler
                </Link>
              </li>
              <li>
                <Link className="transition hover:text-brand-800" href="/bakiye-yukle">
                  Bakiye yükle
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
              Yardım
            </p>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>
                <Link
                  className="font-medium text-brand-800 transition hover:text-brand-950"
                  href="/anahtar-kullanim"
                >
                  Anahtar kullanım rehberi
                </Link>
              </li>
              <li>
                <a
                  className="transition hover:text-brand-800"
                  href="https://discord.gg/owoshop"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Destek — Discord
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
              Hesap
            </p>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>
                <Link className="transition hover:text-brand-800" href="/giris">
                  Giriş
                </Link>
              </li>
              <li>
                <Link className="transition hover:text-brand-800" href="/kayit">
                  Kayıt
                </Link>
              </li>
              <li>
                <Link className="transition hover:text-brand-800" href="/profil">
                  Profil
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-brand-100 pt-8">
          <p className="text-center text-xs text-slate-500 sm:text-left">
            © {new Date().getFullYear()}{" "}
            <span className="font-medium text-slate-700">
              owoshop<span className="text-brand-500">{"//"}</span>tr
            </span>
            {" — "}
            Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
