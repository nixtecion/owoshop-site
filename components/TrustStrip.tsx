function IconBolt() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  );
}

function IconShield() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
      />
    </svg>
  );
}

function IconSupport() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
      />
    </svg>
  );
}

const items = [
  {
    icon: IconBolt,
    title: "Anında işlem",
    text: "Satın alma sonrası bakiye ve stok gerçek zamanlı güncellenir.",
  },
  {
    icon: IconShield,
    title: "Güvenli oturum",
    text: "Kimlik doğrulama ve yönetici denetimli hesap koruması.",
  },
  {
    icon: IconSupport,
    title: "Şeffaf kayıt",
    text: "Profilde işlem geçmişi; her hareket izlenebilir.",
  },
];

const delays = ["", "animation-delay-100", "animation-delay-200"] as const;

export function TrustStrip() {
  return (
    <div className="grid gap-5 sm:grid-cols-3">
      {items.map(({ icon: Icon, title, text }, i) => (
        <div
          key={title}
          className={`group relative overflow-hidden rounded-2xl border border-brand-100/90 bg-white/80 p-1 shadow-soft animate-fade-up ${delays[i]}`}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-brand-500/[0.04] via-transparent to-indigo-500/[0.06] opacity-0 transition group-hover:opacity-100" />
          <div className="relative flex gap-4 rounded-[0.9rem] bg-white/90 p-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-md shadow-brand-600/25 ring-1 ring-white/20">
              <Icon />
            </div>
            <div>
              <p className="font-display font-bold text-slate-900">{title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{text}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
