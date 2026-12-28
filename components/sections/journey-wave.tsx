"use client";

import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

import { formatYearMonth, isYearMonth, scopeShortLabel } from "@/lib/format";
import { useIdDict } from "@/lib/i18n/locale";
import { cn } from "@/lib/utils";
import type { ExperienceView } from "@/lib/views";

export type IdExperienceOverride = {
  role: string;
  organization: string;
  highlights: readonly string[];
};

type JourneyWaveProps = {
  items: readonly ExperienceView[];
  /** Optional Indonesian translations keyed by experience slug (passed from Server Components). */
  idItems?: Record<string, IdExperienceOverride>;
  /** Compact mode for home page; full mode for /cv with "Show all" option. */
  allowShowAll?: boolean;
};

const SHORT_LABELS: Record<string, string> = {
  "freelance-system-analyst-developer": "Freelance",
  "dss-lab-staff-assistant": "DSS Lab",
  "tarindo-administrative-intern": "PT Tarindo",
  "dss-lab-coordinator": "Lab Coord",
  "toyota-customer-relations": "Toyota",
  "cimory-talent-acquisition-excellence": "Cimory TA",
  "cimory-corporate-people-analyst": "Cimory PA",
};

function shortYear(start: string) {
  return `'${start.slice(2, 4)}`;
}

function formatRange(
  start: string,
  end: string | null,
  current: boolean,
  presentLabel = "Present",
) {
  const from = formatYearMonth(start) ?? start;
  const to = current ? presentLabel : (formatYearMonth(end) ?? end ?? "");
  return `${from} – ${to}`;
}

/**
 * Full-width editorial Sine-Wave Journey Timeline (Phase 3).
 * Left: giant translucent year numeral + active role summary + expandable full milestone.
 * Right: organic cubic-bezier SVG sine wave with glowing nodes on alternating peaks/troughs.
 */
function JourneyWave({ items, idItems, allowShowAll = false }: JourneyWaveProps) {
  const idDict = useIdDict();
  // Sort chronologically left-to-right; default active to the most recent milestone.
  const ordered = useMemo(() => [...items].sort((a, b) => a.start.localeCompare(b.start)), [items]);

  const getRole = (item: ExperienceView) => (idDict && idItems?.[item.slug]?.role) || item.role;
  const getOrg = (item: ExperienceView) =>
    (idDict && idItems?.[item.slug]?.organization) || item.organization;
  const getHighlight = (item: ExperienceView, idx: number, fallback: string) =>
    (idDict && idItems?.[item.slug]?.highlights[idx]) || fallback;
  const presentLabel = idDict?.journey.present ?? "Present";

  const [activeIdx, setActiveIdx] = useState(Math.max(0, ordered.length - 1));
  const [expanded, setExpanded] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [rippling, setRippling] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const waveScrollRef = useRef<HTMLDivElement>(null);
  const hasInteractedRef = useRef(false);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  const active = ordered[activeIdx] ?? ordered[0];

  // One-time silent entrance ripple when #journey enters the viewport (once per session).
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (window.sessionStorage.getItem("desi-journey-rippled") === "1") return;
    } catch {
      // Ignore storage access restrictions.
    }
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        try {
          window.sessionStorage.setItem("desi-journey-rippled", "1");
        } catch {
          // Ignore storage errors.
        }
        setRippling(true);
        timer = window.setTimeout(() => setRippling(false), 960);
      },
      { threshold: 0.28 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  // Center the active sine-wave milestone inside the horizontal scroll stage on narrow phones.
  useEffect(() => {
    const el = waveScrollRef.current;
    if (!el || ordered.length <= 1) return;
    const ratio = activeIdx / (ordered.length - 1);
    const syncScroll = (smooth: boolean) => {
      const targetLeft = Math.max(0, ratio * (el.scrollWidth - el.clientWidth));
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!smooth || reduced) {
        el.scrollLeft = targetLeft;
      } else {
        el.scrollTo({ left: targetLeft, behavior: "smooth" });
      }
    };
    syncScroll(hasInteractedRef.current);
    hasInteractedRef.current = true;

    const ro = new ResizeObserver(() => syncScroll(false));
    ro.observe(el);
    return () => ro.disconnect();
  }, [activeIdx, ordered.length]);

  if (!active) return null;

  if (showAll && allowShowAll) {
    return (
      <div className="flex flex-col gap-6 print:hidden">
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setShowAll(false)}
            className="border-border-strong bg-panel text-muted hover:border-amber rounded-full border px-4 py-1.5 font-mono text-xs transition-colors hover:text-white"
          >
            {idDict?.journey.sineWaveView ?? "Sine-wave view"}
          </button>
        </div>
        <ol className="flex flex-col gap-5">
          {[...ordered].reverse().map((item) => {
            const current = !item.end && isYearMonth(item.start);
            return (
              <li
                key={item.slug}
                className="border-border bg-panel flex flex-col gap-3 rounded-2xl border p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-white">{getRole(item)}</h3>
                  <span className="text-meta text-amber text-xs">
                    {formatRange(item.start, item.end, current, presentLabel)}
                  </span>
                </div>
                <p className="text-meta text-green text-xs">{getOrg(item)}</p>
                <ul className="text-muted flex max-w-[64ch] flex-col gap-1.5 text-sm">
                  {item.highlights.map((h, hIdx) => (
                    <li key={h.text} className="flex gap-2">
                      <span aria-hidden="true" className="text-green-dim">
                        ▸
                      </span>
                      <span>
                        {getHighlight(item, hIdx, h.text)}{" "}
                        {h.scope !== "unset" ? (
                          <span className="text-meta text-xs opacity-75">
                            ({scopeShortLabel[h.scope]})
                          </span>
                        ) : null}
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>
    );
  }

  // Compute node coordinates on a smooth alternating sine wave inside 760x260 viewBox.
  const width = 760;
  const padX = 56;
  const midY = 132;
  const amp = 56;
  const count = ordered.length;
  const stepX = count > 1 ? (width - padX * 2) / (count - 1) : 0;

  const nodes = ordered.map((item, i) => {
    const x = padX + i * stepX;
    const isPeak = i % 2 === 0;
    const y = count === 1 ? midY : midY + (isPeak ? -amp : amp);
    return { item, x, y, isPeak };
  });

  // Build smooth cubic-bezier path connecting all nodes.
  let wavePath = "";
  if (nodes.length > 0) {
    wavePath = `M ${nodes[0]!.x} ${nodes[0]!.y}`;
    for (let i = 0; i < nodes.length - 1; i += 1) {
      const a = nodes[i]!;
      const b = nodes[i + 1]!;
      const cx1 = a.x + (b.x - a.x) * 0.5;
      const cy1 = a.y;
      const cx2 = a.x + (b.x - a.x) * 0.5;
      const cy2 = b.y;
      wavePath += ` C ${cx1} ${cy1}, ${cx2} ${cy2}, ${b.x} ${b.y}`;
    }
  }

  const progress = count > 1 ? activeIdx / (count - 1) : 1;
  const activeCurrent = !active.end && isYearMonth(active.start);
  const adjacentRippleIdx = activeIdx > 0 ? activeIdx - 1 : count > 1 ? 1 : -1;

  function stepBy(delta: number) {
    setActiveIdx((prev) => Math.max(0, Math.min(count - 1, prev + delta)));
    setExpanded(false);
  }

  function onStageKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepBy(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepBy(1);
    }
  }

  function onCardPointerDown(e: PointerEvent<HTMLDivElement>) {
    swipeStartRef.current = { x: e.clientX, y: e.clientY };
  }

  function onCardPointerUp(e: PointerEvent<HTMLDivElement>) {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      stepBy(dx < 0 ? 1 : -1);
    }
  }

  return (
    <div
      ref={rootRef}
      onKeyDown={onStageKeyDown}
      className="border-border grid min-w-0 items-center gap-10 border-y py-10 lg:grid-cols-12 lg:gap-12 lg:py-14 print:hidden"
      data-journey-wave=""
    >
      {/* Left ~38%: Giant translucent year numeral + tactical stepper + active milestone details */}
      <div
        key={active.slug}
        onPointerDown={onCardPointerDown}
        onPointerUp={onCardPointerUp}
        className="animate-fade-in flex min-w-0 flex-col gap-4 lg:col-span-5"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <span
            aria-hidden="true"
            className="font-display text-[clamp(4.25rem,8.5vw,7.5rem)] leading-[0.82] font-bold tracking-tighter text-white/55 tabular-nums select-none"
          >
            {shortYear(active.start)}
          </span>
          <div className="flex flex-col items-end gap-2">
            {/* Tactical stepper & counter (consistent with 01 / 03 in #projects) */}
            <div className="flex items-center gap-1.5" data-journey-stepper="">
              <button
                type="button"
                onClick={() => stepBy(-1)}
                disabled={activeIdx === 0}
                aria-label="Previous milestone"
                className="border-border-strong bg-panel hover:border-amber inline-flex size-9 cursor-pointer items-center justify-center rounded-full border text-white transition-colors disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft aria-hidden="true" className="size-4" />
              </button>
              <span className="min-w-[4.2rem] text-center font-mono text-xs text-white tabular-nums">
                {String(activeIdx + 1).padStart(2, "0")}
                <span className="text-muted mx-1">/</span>
                <span className="text-muted">{String(count).padStart(2, "0")}</span>
              </span>
              <button
                type="button"
                onClick={() => stepBy(1)}
                disabled={activeIdx === count - 1}
                aria-label="Next milestone"
                className="border-border-strong bg-panel hover:border-amber inline-flex size-9 cursor-pointer items-center justify-center rounded-full border text-white transition-colors disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronRight aria-hidden="true" className="size-4" />
              </button>
            </div>
            {allowShowAll ? (
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="border-border-strong text-muted hover:border-amber cursor-pointer rounded-full border px-3 py-1 font-mono text-[11px] transition-colors hover:text-white"
              >
                {idDict?.journey.showAll ?? "Show all"}
              </button>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <p className="text-meta text-amber text-xs">
            {formatRange(active.start, active.end, activeCurrent, presentLabel)}
          </p>
          <h3 className="font-display text-xl leading-snug font-semibold text-white md:text-2xl">
            {getRole(active)}
          </h3>
          <p className="text-meta text-green text-xs">{getOrg(active)}</p>
        </div>

        {active.highlights.length > 0 ? (
          <p className="text-muted max-w-[48ch] text-sm leading-relaxed">
            {getHighlight(active, 0, active.highlights[0]!.text)}
          </p>
        ) : null}

        {active.highlights.length > 1 ? (
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="text-meta text-green-dim hover:text-amber inline-flex items-center gap-1 self-start text-xs transition-colors"
            >
              <span>
                {expanded
                  ? (idDict?.journey.hideDetails ?? "Hide details")
                  : `${idDict?.journey.readFull ?? "Read full milestone"} (${active.highlights.length})`}
              </span>
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  "size-3.5 transition-transform duration-300",
                  expanded && "rotate-180",
                )}
              />
            </button>

            {expanded ? (
              <ul className="border-border animate-fade-in text-muted flex flex-col gap-2 border-t pt-3 text-xs leading-relaxed">
                {active.highlights.slice(1).map((h, hIdx) => (
                  <li key={h.text} className="flex gap-2">
                    <span aria-hidden="true" className="text-green-dim">
                      ▸
                    </span>
                    <span>
                      {getHighlight(active, hIdx + 1, h.text)}
                      {h.scope !== "unset" ? (
                        <span className="text-meta ml-1 opacity-75">
                          ({scopeShortLabel[h.scope]})
                        </span>
                      ) : null}
                    </span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* Right ~62%: Continuous Organic SVG Sine-Wave Curve */}
      <div className="min-w-0 lg:col-span-7">
        <p className="text-muted mb-1 flex items-center justify-end font-mono text-[10px] tracking-wider md:hidden">
          {idDict?.journey.swipeExplore ?? "Swipe curve to explore"} &rarr;
        </p>
        <div
          ref={waveScrollRef}
          className="relative min-w-0 [scrollbar-width:none] overflow-x-auto [&::-webkit-scrollbar]:hidden"
        >
          <div className="relative min-w-[540px] py-2">
            <svg
              viewBox={`0 0 ${width} 260`}
              className="h-auto w-full overflow-visible"
              role="group"
              aria-label="Career journey sine wave timeline"
            >
              {/* Dim base wave track */}
              <path
                d={wavePath}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-border-strong opacity-45"
              />
              {/* Illuminated active progress path (milestone 1 -> selected) */}
              <path
                d={wavePath}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.75"
                pathLength={100}
                strokeDasharray="100"
                strokeDashoffset={100 - progress * 100}
                strokeLinecap="round"
                className="text-green ease-pixel transition-[stroke-dashoffset] duration-700"
              />
              {/* One-time silent entrance light ripple */}
              {rippling ? (
                <path
                  d={wavePath}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  pathLength={100}
                  strokeDasharray="18 100"
                  strokeLinecap="round"
                  className="text-amber wave-ripple-line"
                />
              ) : null}

              {/* Milestone station nodes */}
              {nodes.map(({ item, x, y, isPeak }, idx) => {
                const isSelected = idx === activeIdx;
                const isRipplePing = rippling && idx === adjacentRippleIdx;
                const stemEndY = isPeak ? y - 28 : y + 28;
                const labelY = isPeak ? y - 40 : y + 48;
                const yearY = isPeak ? y - 54 : y + 63;
                const short = SHORT_LABELS[item.slug] ?? item.organization.slice(0, 12);

                const hitTop = Math.min(y - 28, yearY - 14);
                const hitBottom = Math.max(y + 28, yearY + 12);
                const pillY = isPeak ? yearY - 12 : labelY - 12;

                return (
                  <g key={item.slug}>
                    <g
                      role="button"
                      tabIndex={0}
                      aria-label={`${shortYear(item.start)} ${short} — ${item.role} at ${item.organization}`}
                      aria-pressed={isSelected}
                      onClick={() => {
                        setActiveIdx(idx);
                        setExpanded(false);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveIdx(idx);
                          setExpanded(false);
                        }
                      }}
                      className="group/node cursor-pointer focus:outline-none"
                    >
                      {/* Unified >= 44x44px hit area covering node, stem, and label */}
                      <rect
                        x={x - 42}
                        y={hitTop}
                        width="84"
                        height={Math.max(48, hitBottom - hitTop)}
                        fill="transparent"
                      />
                      {/* One-time adjacent ripple halo */}
                      {isRipplePing ? (
                        <circle
                          cx={x}
                          cy={y}
                          r="13"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          className="text-amber animate-ping motion-reduce:animate-none"
                        />
                      ) : null}
                      {/* Soft pulsing beacon ring for active dot */}
                      {isSelected ? (
                        <>
                          <circle
                            cx={x}
                            cy={y}
                            r="14"
                            fill="rgb(44 255 86 / 0.16)"
                            stroke="currentColor"
                            strokeWidth="1"
                            className="text-green/60"
                          />
                          <circle
                            cx={x}
                            cy={y}
                            r="10"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1"
                            className="text-amber/70 animate-pulse motion-reduce:animate-none"
                          />
                        </>
                      ) : null}
                      {/* Node station dot (active filled core; inactive crisp hollow target ring) */}
                      <circle
                        cx={x}
                        cy={y}
                        r={isSelected ? 6.5 : 5.5}
                        className={cn(
                          "ease-pixel transition-all duration-300",
                          isSelected
                            ? "fill-amber stroke-bg stroke-2"
                            : idx < activeIdx
                              ? "fill-bg stroke-green group-hover/node:stroke-amber stroke-2"
                              : "fill-bg stroke-border-strong group-hover/node:stroke-green stroke-2",
                        )}
                      />
                    </g>
                    {/* Vertical stem & compact label (siblings so SVG text stays outside role="button" aria-label check) */}
                    <line
                      x1={x}
                      y1={y}
                      x2={x}
                      y2={stemEndY}
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeDasharray="2 3"
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none",
                        isSelected ? "text-amber" : "text-border-strong",
                      )}
                    />
                    {/* Elevated pill backdrop behind active station label */}
                    {isSelected ? (
                      <rect
                        x={x - 38}
                        y={pillY}
                        width="76"
                        height="32"
                        rx="10"
                        aria-hidden="true"
                        className="fill-panel stroke-amber/70 pointer-events-none stroke-1"
                      />
                    ) : null}
                    <text
                      x={x}
                      y={yearY}
                      textAnchor="middle"
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none font-mono text-[10px] font-medium",
                        isSelected ? "fill-amber" : "fill-muted",
                      )}
                    >
                      {shortYear(item.start)}
                    </text>
                    <text
                      x={x}
                      y={labelY}
                      textAnchor="middle"
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none font-mono text-[11px]",
                        isSelected ? "fill-white font-medium" : "fill-muted",
                      )}
                    >
                      {short}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
        <p className="text-muted mt-2 text-right font-mono text-[10px] tracking-wide">
          {count} {idDict?.journey.milestonesHint ?? "milestones · tap node or use ← →"}
        </p>
      </div>
    </div>
  );
}

export { JourneyWave };
