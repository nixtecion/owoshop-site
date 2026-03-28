import Link from "next/link";

const steps = [
  {
    n: "1",
    title: "Hesap ve bakiye",
    text: "Kayıt ol veya giriş yap. Ürünü alabilmek için profilinden bakiyeni kontrol et; gerekirse bakiye yükleme sayfasından tutar ekle.",
  },
  {
    n: "2",
    title: "Satın alma",
    text: "Anahtar ürününü seç, adedi belirle ve Satın al. Tutar bakiyenden düşer, stok güncellenir.",
  },
  {
    n: "3",
    title: "Teslimat (planlanan)",
    text: "Gerçek teslimatta anahtar kodu sipariş / profil veya e-posta ile paylaşılır. Bu demo sürümünde işlem kaydı Transaction ve Profil hareketlerinde görünür.",
  },
  {
    n: "4",
    title: "Kodu kullanma",
    text: "Aldığın kodu ilgili platformda (Steam, Discord Nitro vb.) “Etkinleştir / Kod kullan” alanına yapıştır. Kodu kimseyle paylaşma.",
  },
];

export default function AnahtarKullanimPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-12 pb-8">
      <div className="rounded-3xl border border-brand-100/90 bg-gradient-to-br from-white to-brand-50/40 p-8 shadow-card sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
          Rehber
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-brand-950 sm:text-4xl">
          Anahtar kullanımı
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          Dijital anahtar ve lisans ürünlerini nasıl alıp kullanacağını adım adım
          özetledik. Soruların için{" "}
          <a
            href="https://discord.gg/owoshop"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-2 hover:text-brand-900"
          >
            Discord topluluğumuza
          </a>{" "}
          katılabilirsin.
        </p>
      </div>

      <ol className="space-y-6">
        {steps.map((s) => (
          <li
            key={s.n}
            className="flex gap-5 rounded-2xl border border-brand-100 bg-white/90 p-6 shadow-soft"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-lg font-bold text-white shadow-md">
              {s.n}
            </span>
            <div>
              <h2 className="text-lg font-bold text-brand-950">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="flex flex-col gap-4 rounded-2xl border border-amber-200/80 bg-amber-50/80 px-6 py-5 text-sm text-amber-950 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-medium">
          Anahtarını asla paylaşma; şüpheli linklere tıklama.
        </p>
        <Link
          href="/"
          className="inline-flex shrink-0 justify-center rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-700"
        >
          Mağazaya dön
        </Link>
      </div>
    </div>
  );
}
