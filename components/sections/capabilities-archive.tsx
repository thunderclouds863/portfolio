"use client";

import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const LazyCapabilitiesDossierOpen = dynamic(
  () => import("./capabilities-dossier-open").then((m) => m.CapabilitiesDossierOpen),
  { ssr: false },
);

export type DossierEvidence = {
  slug: string;
  title: string;
  period: string;
  role: string;
  topOutcome: string | null;
  demoUrl: string | null;
};

export type DossierAccent = "emerald" | "amber" | "teal";

export type DossierItem = {
  key: string;
  index: string;
  tabCode: string;
  pillarLabel: string;
  title: string;
  summary: string;
  activities: readonly string[];
  sheets: readonly string[];
  accent: DossierAccent;
  filterKey: string | null;
  evidence: readonly DossierEvidence[];
};

const ACCENT_STYLES: Record<
  DossierAccent,
  { bar: string; text: string; dot: string; border: string; tabBorder: string }
> = {
  emerald: {
    bar: "bg-green",
    text: "text-green",
    dot: "bg-green",
    border: "border-green/55",
    tabBorder: "border-green/50",
  },
  amber: {
    bar: "bg-amber",
    text: "text-amber",
    dot: "bg-amber",
    border: "border-amber/55",
    tabBorder: "border-amber/50",
  },
  teal: {
    bar: "bg-[#5eead4] [html[data-theme=light]_&]:bg-[#0f766e]",
    text: "text-[#5eead4] [html[data-theme=light]_&]:text-[#0f766e]",
    dot: "bg-[#5eead4] [html[data-theme=light]_&]:bg-[#0f766e]",
    border: "border-[#5eead4]/55 [html[data-theme=light]_&]:border-[#0f766e]/55",
    tabBorder: "border-[#5eead4]/50 [html[data-theme=light]_&]:border-[#0f766e]/50",
  },
};

/**
 * Tactile "Hanging Archive Dossiers" (desktop md+ 3-folder index rail with hover sheet peek
 * & lazy-loaded 3D unfold view) + Mobile (< md) horizontal snap-scroll depth-of-field carousel.
 */
function CapabilitiesArchive({ items }: { items: readonly DossierItem[] }) {
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [mobileIdx, setMobileIdx] = useState(0);

  const railRef = useRef<HTMLOListElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);
  const rafRef = useRef<number>(0);

  const openItem = items.find((item) => item.key === openKey) ?? null;

  useEffect(() => {
    if (!openKey) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenKey(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openKey]);

  // Continuous scroll-driven depth-of-field focus blur on mobile (< 768px).
  // Uses optical blur + desaturation + 3D perspective scale without lowering CSS opacity
  // so WCAG AA foreground/background text contrast remains >= 4.5:1 in Light & Dark modes.
  const updateMobileFocus = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const isMobile = window.innerWidth < 768;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!isMobile) {
      cardRefs.current.forEach((el) => {
        if (!el) return;
        el.style.transform = "";
        el.style.filter = "";
      });
      return;
    }

    const railRect = rail.getBoundingClientRect();
    const railCenter = railRect.left + railRect.width * 0.5;
    let closestIdx = 0;
    let closestDist = Infinity;

    cardRefs.current.forEach((el, idx) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cardCenter = rect.left + rect.width * 0.5;
      const signed = (cardCenter - railCenter) / Math.max(1, railRect.width * 0.58);
      const d = Math.min(1, Math.abs(signed));
      if (d < closestDist) {
        closestDist = d;
        closestIdx = idx;
      }
      if (reduced) {
        el.style.transform = "";
        el.style.filter = "";
      } else {
        const scale = 1 - d * 0.14;
        const blur = d * 3.5;
        const sat = 1 - d * 0.4;
        const rotY = Math.max(-14, Math.min(14, -signed * 14));
        el.style.transform = `perspective(900px) scale(${scale.toFixed(3)}) rotateY(${rotY.toFixed(1)}deg)`;
        el.style.filter =
          blur > 0.15 ? `blur(${blur.toFixed(2)}px) saturate(${sat.toFixed(2)})` : "none";
      }
    });

    setMobileIdx(closestIdx);
  }, []);

  useEffect(() => {
    if (openKey) return;
    const rail = railRef.current;
    if (!rail) return;

    const schedule = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(updateMobileFocus);
    };

    schedule();
    rail.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(rafRef.current);
      rail.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [openKey, updateMobileFocus]);

  function scrollToMobileCard(idx: number) {
    const clamped = Math.max(0, Math.min(items.length - 1, idx));
    const el = cardRefs.current[clamped];
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      inline: "center",
      block: "nearest",
    });
    setMobileIdx(clamped);
  }

  // Stage 2: Open Dossier Inspection View (lazy-loaded on click to keep `/` JS <= 315 KB)
  if (openItem) {
    return (
      <LazyCapabilitiesDossierOpen
        items={items}
        openItem={openItem}
        accentStyles={ACCENT_STYLES}
        onClose={() => setOpenKey(null)}
        onSelect={setOpenKey}
      />
    );
  }

  // Stage 1: Hanging Archive Rack (desktop md+ 3-col grid / mobile < md snap-scroll DOF carousel)
  return (
    <div className="relative flex min-w-0 flex-col gap-5" data-capabilities-rack="">
      {/* Sleek horizontal metallic archive suspension rail (desktop) */}
      <div
        aria-hidden="true"
        className="bg-border-strong pointer-events-none absolute top-5 right-0 left-0 hidden h-px md:block"
      />

      <ol
        ref={railRef}
        data-capabilities-list=""
        className="relative flex min-w-0 snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto px-[10vw] pt-11 pb-4 md:grid md:snap-none md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pt-9 md:pb-2 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, idx) => {
          const accent = ACCENT_STYLES[item.accent];
          const isHovered = hoveredKey === item.key;
          const isDimmed = hoveredKey !== null && !isHovered;
          const isMobileCentered = mobileIdx === idx;
          const fanSheets = isHovered || isMobileCentered;

          return (
            <li
              key={item.key}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              data-capability-key={item.key}
              aria-labelledby={`cap-${item.key}`}
              className="relative w-[80vw] max-w-[300px] shrink-0 snap-center md:w-auto md:max-w-none"
            >
              {/* Tiny hanger notch connecting dossier to desktop rail */}
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -top-4 left-7 hidden h-4 w-[2px] transition-opacity duration-300 md:block",
                  isHovered ? accent.bar : "bg-border-strong",
                )}
              />

              {/* Peeking slanted blueprint spec sheets tucked behind top sleeve */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 -top-2 z-0 h-14 overflow-visible"
              >
                {item.sheets.slice(0, 3).map((sheet, sIdx) => {
                  const baseRot = (sIdx - 1) * 4;
                  const liftRot = (sIdx - 1) * 8;
                  const liftY = fanSheets ? -18 - sIdx * 4 : 6;
                  const liftX = fanSheets ? (sIdx - 1) * 14 : (sIdx - 1) * 4;
                  return (
                    <div
                      key={sheet}
                      className="border-border-strong bg-elevated ease-pixel absolute inset-x-2 top-0 flex h-12 items-start justify-between rounded-t-md border px-2.5 pt-1.5 font-mono text-[9px] text-white shadow-sm transition-transform duration-300"
                      style={{
                        transform: `translate3d(${liftX}px, ${liftY}px, 0) rotate(${fanSheets ? liftRot : baseRot}deg)`,
                      }}
                    >
                      <span className="inline-flex items-center gap-1 truncate">
                        <span className={accent.text}>▪</span>
                        {sheet}
                      </span>
                      <span className="text-[8px] text-white">SPEC</span>
                    </div>
                  );
                })}
              </div>

              {/* Hanging Archive Dossier Folder Button */}
              <button
                type="button"
                onClick={() => setOpenKey(item.key)}
                onMouseEnter={() => setHoveredKey(item.key)}
                onMouseLeave={() => setHoveredKey(null)}
                onFocus={() => setHoveredKey(item.key)}
                onBlur={() => setHoveredKey(null)}
                className={cn(
                  "group/dos ease-pixel relative z-10 flex h-full min-h-[340px] w-full cursor-pointer flex-col text-left transition-transform duration-300 focus-visible:outline-none md:min-h-[380px]",
                  isHovered && "md:-translate-y-2.5",
                  isDimmed && "md:scale-[0.985]",
                )}
              >
                {/* Protruding top index folder tab */}
                <span
                  className={cn(
                    "bg-panel relative -mb-px inline-flex items-center gap-2 self-start rounded-t-lg border border-b-0 px-3 py-1 font-mono text-[10px] font-medium tracking-wider uppercase",
                    isHovered || isMobileCentered ? accent.tabBorder : "border-border-strong",
                  )}
                >
                  <span aria-hidden="true" className={cn("size-1.5 rounded-full", accent.dot)} />
                  <span className={accent.text}>{item.tabCode}</span>
                </span>

                {/* Main matte ribbed dossier body */}
                <div
                  className={cn(
                    "bg-panel dossier-fluted shadow-pixel ease-pixel relative flex flex-1 flex-col justify-between gap-5 overflow-hidden rounded-tr-2xl rounded-b-2xl border p-5 transition-colors duration-300 sm:p-6",
                    isHovered || isMobileCentered
                      ? cn(accent.border, "shadow-pixel-hover")
                      : "border-border-strong",
                  )}
                >
                  {/* Distinct accent strip */}
                  <span
                    aria-hidden="true"
                    className={cn("absolute inset-y-0 left-0 w-[3px]", accent.bar)}
                  />

                  <div className="flex flex-col gap-3 pl-1">
                    <p
                      className={cn("font-mono text-[11px] tracking-wider uppercase", accent.text)}
                    >
                      {item.pillarLabel}
                    </p>
                    <h3
                      id={`cap-${item.key}`}
                      className="font-display text-xl leading-snug font-bold tracking-tight text-white md:text-2xl"
                    >
                      {item.title}
                    </h3>
                    <p className="text-muted line-clamp-3 text-xs leading-relaxed sm:text-sm">
                      {item.summary}
                    </p>
                  </div>

                  {/* Preview of top 2 deliverables */}
                  <ul className="border-border text-muted flex flex-col gap-1.5 border-t pt-3.5 pl-1 text-xs">
                    {item.activities.slice(0, 2).map((act) => (
                      <li key={act} className="flex items-start gap-2">
                        <span aria-hidden="true" className={cn("mt-0.5 shrink-0", accent.text)}>
                          ▸
                        </span>
                        <span className="line-clamp-1">{act}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Footer evidence count + open affordance */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 pl-1">
                    <span className="border-border-strong bg-bg text-muted rounded-full border px-2.5 py-0.5 font-mono text-[10px] tabular-nums">
                      {item.evidence.length} verified{" "}
                      {item.evidence.length === 1 ? "system" : "systems"}
                    </span>
                    <span
                      className={cn(
                        "ease-pixel inline-flex items-center gap-1 font-mono text-[11px] font-medium transition-transform duration-200 group-hover/dos:translate-x-0.5",
                        accent.text,
                      )}
                    >
                      <span className="md:hidden">Tap to open</span>
                      <span className="hidden md:inline">Open dossier</span>
                      <ArrowRight aria-hidden="true" className="size-3" />
                    </span>
                  </div>
                </div>
              </button>
            </li>
          );
        })}
      </ol>

      {/* Mobile synchronized ‹ 01 / 03 › focus rail + dots */}
      <div className="flex items-center justify-center gap-3 md:hidden" data-mobile-dossier-nav="">
        <button
          type="button"
          onClick={() => scrollToMobileCard(mobileIdx - 1)}
          disabled={mobileIdx === 0}
          aria-label="Previous capability dossier"
          className="border-border-strong bg-panel hover:border-amber inline-flex size-9 cursor-pointer items-center justify-center rounded-full border text-white transition-colors disabled:opacity-35"
        >
          <ChevronLeft aria-hidden="true" className="size-4" />
        </button>
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-white tabular-nums">
            {String(mobileIdx + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
          <div className="flex items-center gap-1">
            {items.map((item, i) => (
              <span
                key={item.key}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === mobileIdx ? "bg-amber w-5" : "bg-border-strong w-1.5",
                )}
              />
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={() => scrollToMobileCard(mobileIdx + 1)}
          disabled={mobileIdx === items.length - 1}
          aria-label="Next capability dossier"
          className="border-border-strong bg-panel hover:border-amber inline-flex size-9 cursor-pointer items-center justify-center rounded-full border text-white transition-colors disabled:opacity-35"
        >
          <ChevronRight aria-hidden="true" className="size-4" />
        </button>
      </div>

      {/* Screen-reader / SSR archive filter links */}
      <nav aria-label="Capability archive links" className="sr-only">
        {items.map((item) =>
          item.filterKey ? (
            <Link key={item.key} href={`/projects?capability=${item.filterKey}`}>
              Browse {item.title} projects
            </Link>
          ) : null,
        )}
      </nav>
    </div>
  );
}

export { CapabilitiesArchive };
