"use client";

import { useEffect } from "react";

/**
 * Normal kullanıcılar için kopyalama/sağ tık engeli.
 * Admin için `enabled={false}` ile devre dışı.
 */
export function CopyProtection({ enabled }: { enabled: boolean }) {
  useEffect(() => {
    if (!enabled) return;

    const isFormField = (el: EventTarget | null) => {
      const t = el as HTMLElement | null;
      if (!t) return false;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT")
        return true;
      return !!t.closest?.("input, textarea, select, [contenteditable='true']");
    };

    const onContext = (e: MouseEvent) => {
      if (isFormField(e.target)) return;
      e.preventDefault();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (isFormField(e.target)) return;
      const copy = (e.ctrlKey || e.metaKey) && (e.key === "c" || e.key === "C");
      const paste = (e.ctrlKey || e.metaKey) && (e.key === "v" || e.key === "V");
      const cut = (e.ctrlKey || e.metaKey) && (e.key === "x" || e.key === "X");
      if (copy || paste || cut) e.preventDefault();
    };

    const onSelectStart = (e: Event) => {
      if (isFormField(e.target)) return;
      e.preventDefault();
    };

    document.addEventListener("contextmenu", onContext);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("selectstart", onSelectStart);
    return () => {
      document.removeEventListener("contextmenu", onContext);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("selectstart", onSelectStart);
    };
  }, [enabled]);

  return null;
}
