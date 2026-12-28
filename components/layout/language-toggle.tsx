"use client";

import { useEffect } from "react";

import { applyLocaleDom, getStoredLocale, setLocale, useLocale } from "@/lib/i18n/locale";
import { cn } from "@/lib/utils";

/**
 * Compact EN | ID pill switch in the top header, cleared to the left of the Pull-Cord Switch.
 * Persists preference in localStorage("desi-portfolio-locale") and updates <html lang="...">.
 */
function LanguageToggle() {
  const locale = useLocale();

  useEffect(() => {
    const stored = getStoredLocale();
    applyLocaleDom(stored);
  }, []);

  return (
    <div
      role="group"
      aria-label="Language"
      data-locale-toggle=""
      className="border-border-strong bg-bg/80 pointer-events-auto inline-flex min-h-9 items-center rounded-full border p-0.5 font-mono text-[10px] tracking-wider uppercase backdrop-blur-md sm:text-[11px]"
    >
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        data-locale-btn="en"
        className={cn(
          "ease-pixel inline-flex min-h-8 cursor-pointer items-center justify-center rounded-full px-2.5 py-1 transition-colors duration-(--dur-fast)",
          locale === "en" ? "bg-amber text-bg font-semibold" : "text-muted hover:text-white",
        )}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("id")}
        aria-pressed={locale === "id"}
        data-locale-btn="id"
        className={cn(
          "ease-pixel inline-flex min-h-8 cursor-pointer items-center justify-center rounded-full px-2.5 py-1 transition-colors duration-(--dur-fast)",
          locale === "id" ? "bg-amber text-bg font-semibold" : "text-muted hover:text-white",
        )}
      >
        ID
      </button>
    </div>
  );
}

export { LanguageToggle };
