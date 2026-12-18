"use client";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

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
 * & 3D unfold view) + Mobile (< md) horizontal snap-scroll depth-of-field focus carousel.
 */
function CapabilitiesArchive({ items }: { items: readonly DossierItem[] }) {
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [mobileIdx, setMobileIdx] = useState(0);

  const railRef = useRef<HTMLOListElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);
  const rafRef = useRef<number>(0);

  const openItem = items.find((item) => item.key === openKey) ?? null;

  // Close open dossier on Escape key.
  useEffect(() => {
    if (!openKey) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenKey(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openKey]);

  // Continuous scroll-driven depth-of-field focus blur on mobile (< 768px).
  const updateMobileFocus = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const isMobile = window.innerWidth < 768;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!isMobile) {
      cardRefs.current.forEach((el) => {
        if (!el) return;
        el.style.transform = "";
        el.style.opacity = "";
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
        el.style.opacity = (1 - d * 0.35).toFixed(2);
      } else {
        const scale = 1 - d * 0.14;
        const opacity = 1 - d * 0.52;
        const blur = d * 3.5;
        const rotY = Math.max(-14, Math.min(14, -signed * 14));
        el.style.transform = `perspective(900px) scale(${scale.toFixed(3)}) rotateY(${rotY.toFixed(1)}deg)`;
        el.style.opacity = opacity.toFixed(3);
        el.style.filter = blur > 0.15 ? `blur(${blur.toFixed(2)}px)` : "none";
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

  // Stage 2: Open Dossier Inspection View
  if (openItem) {
    const accent = ACCENT_STYLES[openItem.accent];
    return (
      <div
        key={openItem.key}
        data-dossier-open={openItem.key}
        className="dossier-unfold-anim border-border-strong bg-panel dossier-fluted relative flex flex-col gap-6 rounded-2xl border p-5 sm:p-8"
      >
        {/* Top accent strip */}
        <span
          aria-hidden="true"
          className={cn("absolute inset-x-0 top-0 h-[3px] rounded-t-2xl", accent.bar)}
        />

        {/* Return bar + quick-switch tabs */}
        <div className="border-border flex flex-wrap items-center justify-between gap-3 border-b pb-5">
          <button
            type="button"
            onClick={() => setOpenKey(null)}
            data-dossier-close=""
            className="border-border-strong bg-bg hover:border-amber hover:text-amber inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs text-white transition-colors"
          >
            <ArrowLeft aria-hidden="true" className="size-3.5" />
            <span>Back to archive rack</span>
          </button>

          <div
            role="tablist"
            aria-label="Switch dossier"
            className="flex flex-wrap items-center gap-1.5"
          >
            {items.map((item) => {
              const active = item.key === openItem.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setOpenKey(item.key)}
                  className={cn(
                    "inline-flex min-h-9 cursor-pointer items-center rounded-full border px-3 py-1 font-mono text-xs transition-colors",
                    active
                      ? "border-amber bg-amber text-bg font-medium"
                      : "border-border-strong bg-bg text-muted hover:text-white",
                  )}
                >
                  {item.tabCode}
                </button>
              );
            })}
          </div>
        </div>

        {/* Open 2-pane interior */}
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Pane: Deliverables & positioning */}
          <div className="flex min-w-0 flex-col gap-5 lg:col-span-5">
            <div className="flex flex-col gap-2">
              <p className={cn("font-mono text-xs tracking-wider uppercase", accent.text)}>
                {openItem.pillarLabel}
              </p>
              <h3 className="font-display text-2xl font-bold tracking-tight text-white md:text-3xl">
                {openItem.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed md:text-base">{openItem.summary}</p>
            </div>

            <div className="border-border flex flex-col gap-3 border-t pt-5">
              <p className="text-meta text-green-dim text-xs tracking-wider uppercase">
                Verified deliverables
              </p>
              <ul className="flex flex-col gap-2.5 text-sm leading-relaxed text-white/95">
                {openItem.activities.map((activity) => (
                  <li key={activity} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className={cn("mt-0.5 shrink-0", accent.text)}>
                      ▸
                    </span>
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Pane: Evidence Vault */}
          <div className="border-border flex min-w-0 flex-col gap-4 border-t pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-meta text-green-dim text-xs tracking-wider uppercase">
                Evidence vault &middot; {openItem.evidence.length}{" "}
                {openItem.evidence.length === 1 ? "project" : "projects"}
              </p>
              {openItem.filterKey ? (
                <Link
                  href={`/projects?capability=${openItem.filterKey}`}
                  className="text-amber hover:text-green inline-flex items-center gap-1 font-mono text-xs underline-offset-4 hover:underline"
                >
                  <span>Filter archive</span>
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </Link>
              ) : null}
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {openItem.evidence.slice(0, 6).map((p) => (
                <li
                  key={p.slug}
                  className="border-border bg-bg/85 hover:border-border-strong flex flex-col justify-between gap-3 rounded-xl border p-4 transition-colors"
                >
                  <div className="flex flex-col gap-1">
                    <p className="font-display text-sm font-semibold text-white">{p.title}</p>
                    {p.period ? (
                      <p className="text-muted font-mono text-[10px] tabular-nums">{p.period}</p>
                    ) : null}
                    {p.topOutcome ? (
                      <p className="text-muted mt-1 line-clamp-2 text-xs leading-relaxed">
                        {p.topOutcome}
                      </p>
                    ) : p.role ? (
                      <p className="text-muted mt-1 text-xs">{p.role}</p>
                    ) : null}
                  </div>
                  <div className="border-border flex flex-wrap items-center gap-3 border-t pt-2.5">
                    <Link
                      href={`/projects/${p.slug}`}
                      prefetch={false}
                      className="text-green hover:text-amber inline-flex items-center gap-1 font-mono text-[11px] underline-offset-4 hover:underline"
                    >
                      <span>Case study</span>
                      <ArrowRight aria-hidden="true" className="size-3" />
                    </Link>
                    {p.demoUrl ? (
                      <a
                        href={p.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-amber inline-flex items-center gap-1 font-mono text-[11px] underline-offset-4 hover:underline"
                      >
                        <span>Live demo</span>
                        <ExternalLink aria-hidden="true" className="size-3" />
                      </a>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>

            {openItem.evidence.length > 6 && openItem.filterKey ? (
              <Link
                href={`/projects?capability=${openItem.filterKey}`}
                className="text-amber hover:text-green self-start font-mono text-xs underline-offset-4 hover:underline"
              >
                {`+${openItem.evidence.length - 6} more verified projects ->`}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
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
                  const liftY = fanSheets ? -18 - sIdx * 4 : -2;
                  const liftX = fanSheets ? (sIdx - 1) * 14 : (sIdx - 1) * 4;
                  return (
                    <div
                      key={sheet}
                      className="border-border-strong bg-elevated ease-pixel absolute inset-x-2 top-0 flex h-12 items-start justify-between rounded-t-md border px-2.5 pt-1.5 font-mono text-[9px] text-white/80 shadow-sm transition-all duration-300"
                      style={{
                        transform: `translate3d(${liftX}px, ${liftY}px, 0) rotate(${fanSheets ? liftRot : baseRot}deg)`,
                        opacity: fanSheets ? 0.96 : 0.55,
                      }}
                    >
                      <span className="inline-flex items-center gap-1 truncate">
                        <FileText className="size-2.5 shrink-0 opacity-70" />
                        {sheet}
                      </span>
                      <span className="text-muted text-[8px]">SPEC</span>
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
                  "group/dos ease-pixel relative z-10 flex h-full min-h-[340px] w-full cursor-pointer flex-col text-left transition-all duration-300 focus-visible:outline-none md:min-h-[380px]",
                  isHovered && "md:-translate-y-2.5",
                  isDimmed && "md:opacity-65",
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

      {/* Screen-reader / SSR archive filter links (keeps direct /projects?capability=... accessible when rack is closed) */}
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
