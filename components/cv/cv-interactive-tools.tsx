"use client";

import { Check, Copy, Printer } from "lucide-react";
import { useEffect, useState } from "react";

import { useIdDict } from "@/lib/i18n/locale";
import { cn } from "@/lib/utils";

type CvActionButtonsProps = {
  email?: string | null;
};

/**
 * Print A4 and 1-click Copy Email controls for the interactive CV header.
 */
function CvActionButtons({ email }: CvActionButtonsProps) {
  const idDict = useIdDict();
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in some non-secure contexts; mailto link remains available.
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => window.print()}
        className="border-border-strong bg-panel hover:border-amber inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs text-white transition-colors"
      >
        <Printer aria-hidden="true" className="size-3.5" />
        <span>{idDict?.cvTools.printA4 ?? "Print / Save A4"}</span>
      </button>
      {email ? (
        <button
          type="button"
          onClick={copyEmail}
          className="border-border bg-bg/80 text-muted hover:border-border-strong inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs transition-colors hover:text-white"
        >
          {copied ? (
            <>
              <Check aria-hidden="true" className="text-green size-3.5" />
              <span className="text-green">{idDict?.cvTools.emailCopied ?? "Email copied"}</span>
            </>
          ) : (
            <>
              <Copy aria-hidden="true" className="size-3.5" />
              <span>{idDict?.cvTools.copyEmail ?? "Copy email"}</span>
            </>
          )}
        </button>
      ) : null}
    </>
  );
}

export type CvRailItem = {
  id: string;
  label: string;
  labelId?: string;
};

/**
 * Sticky horizontal quick-jump section rail with document-relative scroll tracking.
 */
function CvSectionRail({ items }: { items: readonly CvRailItem[] }) {
  const idDict = useIdDict();
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const onScroll = () => {
      const mid = window.scrollY + 200;
      let current = items[0]?.id ?? "";
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= mid) current = item.id;
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  function jump(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }

  return (
    <nav
      aria-label="CV sections"
      className="border-border bg-bg/85 sticky top-[calc(var(--nav-height)+0.5rem)] z-30 w-fit max-w-full min-w-0 [scrollbar-width:none] overflow-x-auto rounded-full border px-2 py-1.5 backdrop-blur-md print:hidden [&::-webkit-scrollbar]:hidden"
    >
      <ul className="flex w-max items-center gap-1">
        {items.map((item) => {
          const active = activeId === item.id;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => jump(item.id)}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "ease-pixel inline-flex min-h-8 cursor-pointer items-center rounded-full px-3.5 py-1 font-mono text-xs whitespace-nowrap transition-colors duration-200",
                  active
                    ? "bg-elevated text-green font-medium"
                    : "text-muted hover:bg-panel hover:text-white",
                )}
              >
                {idDict && item.labelId ? item.labelId : item.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export { CvActionButtons, CvSectionRail };
