/** Sağ altta sabit Discord CTA — https://discord.gg/owoshop */

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

export function DiscordFloatingButton() {
  return (
    <a
      href="https://discord.gg/owoshop"
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-5 right-5 z-[100] flex h-14 w-14 items-center justify-center rounded-2xl bg-[#5865F2] text-white shadow-[0_12px_40px_-8px_rgba(88,101,242,0.55)] ring-2 ring-white/30 transition hover:-translate-y-0.5 hover:bg-[#4752C4] hover:shadow-[0_16px_48px_-8px_rgba(88,101,242,0.65)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#5865F2]/40 sm:bottom-8 sm:right-8 sm:h-auto sm:min-h-[4rem] sm:w-auto sm:justify-start sm:gap-3 sm:rounded-[1.15rem] sm:px-3 sm:py-2 sm:pl-3 sm:pr-6"
      aria-label="Discord sunucumuza katıl — Owo Shop TR"
      title="Discord: Owo Shop TR"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/20 transition group-hover:bg-white/25 sm:h-11 sm:w-11">
        <DiscordIcon className="h-6 w-6 sm:h-7 sm:w-7" />
      </span>
      <span className="hidden max-w-[11rem] flex-col sm:flex">
        <span className="text-[10px] font-bold uppercase tracking-widest text-white/80">
          Topluluk
        </span>
        <span className="font-display text-sm font-bold leading-tight tracking-tight">
          Discord’a katıl
        </span>
      </span>
    </a>
  );
}
