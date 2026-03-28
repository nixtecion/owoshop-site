import Link from "next/link";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { SignOutButton } from "@/components/SignOutButton";

const navClass =
  "relative rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-brand-800 after:absolute after:bottom-1 after:left-3 after:right-3 after:h-px after:origin-left after:scale-x-0 after:bg-brand-600 after:transition-transform hover:after:scale-x-100";

export async function Header() {
  const session = await getServerSession(authOptions);
  const user = session?.user;
  const isAdmin = user?.role === "ADMIN";

  return (
    <header className="sticky top-0 z-50 border-b border-brand-200/60 bg-white/85 text-slate-900 shadow-[0_1px_0_0_rgb(255_255_255/0.8)_inset] backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group font-display text-xl font-bold tracking-tight text-slate-900 transition hover:text-brand-800"
        >
          owoshop<span className="text-brand-500 transition group-hover:text-brand-600">{"//"}</span>tr
        </Link>
        <nav className="flex flex-wrap items-center gap-0.5 sm:gap-1">
          <Link className={navClass} href="/#anahtarlar">
            Anahtarlar
          </Link>
          <Link className={navClass} href="/#diger">
            Ürünler
          </Link>
          <Link
            className={`${navClass} hidden md:inline-flex`}
            href="/anahtar-kullanim"
          >
            Rehber
          </Link>
          {user ? (
            <>
              {user.balance !== undefined && (
                <span className="ml-1 hidden items-center rounded-full border border-brand-200/80 bg-gradient-to-b from-brand-50 to-white px-3.5 py-1.5 text-xs font-bold tabular-nums text-brand-950 shadow-sm sm:inline-flex">
                  {user.balance.toFixed(2)} ₺
                </span>
              )}
              <Link className={navClass} href="/profil">
                Profil
              </Link>
              <Link className={navClass} href="/bakiye-yukle">
                Bakiye
              </Link>
              {isAdmin && (
                <Link
                  className="ml-1 rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 px-3.5 py-2 text-sm font-semibold text-white shadow-md shadow-brand-600/20 transition hover:from-brand-700 hover:to-brand-900"
                  href="/admin"
                >
                  Admin
                </Link>
              )}
              <SignOutButton />
            </>
          ) : (
            <>
              <Link className={navClass} href="/giris">
                Giriş
              </Link>
              <Link
                className="ml-1 rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-brand-600/25 transition hover:from-brand-700 hover:to-brand-900"
                href="/kayit"
              >
                Kayıt ol
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
