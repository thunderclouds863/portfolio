import Link from "next/link";

import { BilingualText } from "@/components/i18n/bilingual";
import { LanguageToggle } from "@/components/layout/language-toggle";

// Floating minimal top-left wordmark + status indicator + EN|ID toggle across all viewports.
// Uses fixed positioning with pointer-events-none so the 100svh hero fills from y=0.
function Nav() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 h-(--nav-height) print:hidden">
      <div className="mx-auto flex h-full max-w-[1380px] items-center justify-between gap-2 px-3.5 pr-16 sm:px-5 sm:pr-20 md:px-10 md:pr-24">
        <div className="pointer-events-auto flex min-w-0 items-center gap-2 sm:gap-3">
          <Link
            href="/"
            className="border-border bg-bg/75 hover:border-amber/60 hover:text-amber inline-flex min-h-9 max-w-full items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.12em] text-white uppercase backdrop-blur-md transition-colors duration-(--dur-fast) sm:gap-2 sm:px-3 sm:py-1.5 sm:text-xs sm:tracking-widest"
          >
            <span className="bg-green/15 border-green/40 text-green shrink-0 rounded-sm border px-1.5 py-0.5 text-[9px] sm:text-[10px]">
              DESI
            </span>
            <span className="truncate text-white/95">Armanda Sari</span>
            <span
              aria-hidden="true"
              title="Open to opportunities"
              className="bg-green ml-0.5 size-1.5 shrink-0 rounded-full md:hidden"
            />
            <span className="sr-only">, home</span>
          </Link>
          <span className="border-border-strong bg-panel/75 text-muted hidden items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] tracking-wide backdrop-blur-md md:inline-flex">
            <span aria-hidden="true" className="bg-green size-1.5 rounded-full" />
            <BilingualText en="Open to opportunities" id="Terbuka untuk peluang baru" />
          </span>
        </div>

        <LanguageToggle />
      </div>
    </header>
  );
}

export { Nav };
