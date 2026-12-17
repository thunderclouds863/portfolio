import Link from "next/link";

// Floating minimal top-left wordmark + status pill (Phase 3 Layer 4).
// Uses fixed positioning with pointer-events-none so the 100svh hero fills from y=0.
function Nav() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 h-(--nav-height) print:hidden">
      <div className="mx-auto flex h-full max-w-[1380px] items-center justify-between px-5 pr-20 md:px-10 md:pr-24">
        <div className="pointer-events-auto flex items-center gap-3">
          <Link
            href="/"
            className="border-border bg-bg/75 font-mono text-xs font-medium tracking-widest text-white uppercase transition-colors duration-(--dur-fast) hover:border-amber/60 hover:text-amber inline-flex min-h-9 items-center gap-2 rounded-full border px-3 py-1.5 backdrop-blur-md"
          >
            <span className="bg-green/15 border-green/40 text-green rounded-sm border px-1.5 py-0.5 text-[10px]">
              DESI
            </span>
            <span className="hidden text-white/90 sm:inline">Armanda Sari</span>
            <span className="sr-only">, home</span>
          </Link>
          <span className="border-border-strong bg-panel/75 text-muted hidden items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] tracking-wide backdrop-blur-md md:inline-flex">
            <span aria-hidden="true" className="bg-green size-1.5 rounded-full" />
            Open to opportunities
          </span>
        </div>
      </div>
    </header>
  );
}

export { Nav };
