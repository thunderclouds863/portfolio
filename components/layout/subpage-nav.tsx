import { ArrowLeft, Home } from "lucide-react";
import Link from "next/link";

import { BilingualText } from "@/components/i18n/bilingual";
import { cn } from "@/lib/utils";

type SubpageBackBarProps = {
  backHref?: string;
  backLabel?: string;
  backLabelId?: string;
  /** Optional screen-reader-only prefix before backLabel (e.g. "< " to match legacy accessible names). */
  backSrPrefix?: string;
  /** Optional breadcrumb current page label shown on desktop. */
  current?: string;
  currentId?: string;
  /** Optional intermediate breadcrumb crumb (e.g. Projects on a case study). */
  parentHref?: string;
  parentLabel?: string;
  parentLabelId?: string;
  /** Show a compact Home shortcut when backHref is not "/". */
  showHome?: boolean;
  className?: string;
};

/**
 * Consistent, calm back-navigation and breadcrumb bar for all secondary routes.
 * Hidden when printing.
 */
function SubpageBackBar({
  backHref = "/",
  backLabel = "Back to home",
  backLabelId = "Kembali ke beranda",
  backSrPrefix,
  current,
  currentId,
  parentHref,
  parentLabel,
  parentLabelId,
  showHome = false,
  className,
}: SubpageBackBarProps) {
  return (
    <div
      className={cn(
        "border-border flex flex-wrap items-center justify-between gap-3 border-b pb-5 print:hidden",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        <Link
          href={backHref}
          className="border-border-strong bg-panel/80 hover:border-amber/60 hover:text-amber inline-flex min-h-9 items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs text-white transition-colors duration-(--dur-fast)"
        >
          <ArrowLeft aria-hidden="true" className="size-3.5 shrink-0" />
          {backSrPrefix ? <span className="sr-only">{backSrPrefix}</span> : null}
          <span>
            <BilingualText en={backLabel} id={backLabelId} />
          </span>
        </Link>
        {showHome && backHref !== "/" ? (
          <Link
            href="/"
            className="border-border bg-bg/60 text-muted hover:border-border-strong inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-xs transition-colors duration-(--dur-fast) hover:text-white"
          >
            <Home aria-hidden="true" className="size-3.5 shrink-0" />
            <span>
              <BilingualText en="Home" id="Beranda" />
            </span>
          </Link>
        ) : null}
      </div>

      {current ? (
        <nav
          aria-label="Breadcrumb"
          className="text-muted hidden items-center gap-2 font-mono text-[11px] sm:flex"
        >
          <Link href="/" className="transition-colors hover:text-white">
            <BilingualText en="Home" id="Beranda" />
          </Link>
          {parentHref && parentLabel ? (
            <>
              <span aria-hidden="true" className="text-border-strong">
                /
              </span>
              <Link href={parentHref} className="transition-colors hover:text-white">
                <BilingualText en={parentLabel} id={parentLabelId ?? parentLabel} />
              </Link>
            </>
          ) : null}
          <span aria-hidden="true" className="text-border-strong">
            /
          </span>
          <span aria-current="page" className="max-w-[26ch] truncate text-white">
            <BilingualText en={current} id={currentId ?? current} />
          </span>
        </nav>
      ) : null}
    </div>
  );
}

export { SubpageBackBar };
