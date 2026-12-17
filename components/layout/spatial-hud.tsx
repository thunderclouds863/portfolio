"use client";

import { useEffect, useState } from "react";

const HUD_SECTIONS = [
  { id: "top", index: "01" },
  { id: "projects", index: "02" },
  { id: "about", index: "03" },
  { id: "journey", index: "04" },
  { id: "stack", index: "05" },
  { id: "contact", index: "06" },
] as const;

type ActivityState = "idle" | "exploring" | "scrolling";

/**
 * Global Spatial HUD (Phase 3 Unified, desktop lg+ only, zero WebGL):
 * 1. Right-edge vertical tactical depth indicator (Layers icon + hairline progress rail + 01 -> 06).
 * 2. Split-corner whisper-quiet bottom telemetry (strictly clear of the centered floating pill dock).
 */
function SpatialHud() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);
  const [activity, setActivity] = useState<ActivityState>("idle");
  const [heroMode, setHeroMode] = useState<"dots" | "revealed">("dots");

  useEffect(() => {
    let scrollTimer = 0;
    let idleTimer = 0;

    const updateScroll = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, window.scrollY / max));
      setScrollPct(pct);

      const mid = window.scrollY + window.innerHeight * 0.38;
      let found = 0;
      for (let i = 0; i < HUD_SECTIONS.length; i += 1) {
        const el = document.getElementById(HUD_SECTIONS[i]!.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= mid) found = i;
      }
      setActiveIndex(found);

      setActivity("scrolling");
      window.clearTimeout(scrollTimer);
      window.clearTimeout(idleTimer);
      scrollTimer = window.setTimeout(() => setActivity("exploring"), 260);
      idleTimer = window.setTimeout(() => setActivity("idle"), 2800);
    };

    const onPointerMove = () => {
      window.clearTimeout(idleTimer);
      setActivity((prev) => (prev === "scrolling" ? prev : "exploring"));
      idleTimer = window.setTimeout(() => setActivity("idle"), 2800);
    };

    const syncHeroMode = () => {
      setHeroMode(document.documentElement.dataset.heroMode === "revealed" ? "revealed" : "dots");
    };
    const mo = new MutationObserver(syncHeroMode);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-hero-mode"] });

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      mo.disconnect();
      window.clearTimeout(scrollTimer);
      window.clearTimeout(idleTimer);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  const current = HUD_SECTIONS[activeIndex] ?? HUD_SECTIONS[0];

  return (
    <>
      {/* Right-edge tactical depth indicator */}
      <aside
        aria-label="Page depth indicator"
        data-spatial-depth=""
        className="pointer-events-none fixed top-1/2 right-6 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 select-none lg:flex print:hidden"
      >
        {/* Crisp 3-layer isometric diamond stack SVG icon */}
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className="text-muted/70"
        >
          <path d="M8 1.5L14 4.75L8 8L2 4.75L8 1.5Z" stroke="currentColor" strokeWidth="1.15" />
          <path d="M2 8L8 11.25L14 8" stroke="currentColor" strokeWidth="1.15" />
          <path d="M2 11.25L8 14.5L14 11.25" stroke="currentColor" strokeWidth="1.15" />
        </svg>
        <div className="bg-border-strong relative h-28 w-px overflow-hidden">
          <div
            className="bg-green ease-pixel absolute top-0 left-0 w-full origin-top transition-transform duration-300"
            style={{
              height: "100%",
              transform: `scaleY(${Math.max(0.08, scrollPct)})`,
            }}
          />
        </div>
        <span className="text-muted font-mono text-[10px] tracking-widest tabular-nums">
          {current.index}
        </span>
      </aside>

      {/* Bottom-left split-corner micro-telemetry */}
      <div
        aria-hidden="true"
        data-telemetry-left=""
        className="text-muted pointer-events-none fixed bottom-6 left-6 z-30 hidden items-center gap-2.5 font-mono text-[10px] tracking-wider opacity-80 select-none lg:flex print:hidden [html[data-theme=light]_&]:opacity-95"
      >
        <svg width="18" height="10" viewBox="0 0 18 10" fill="none" className="text-green">
          <path
            d="M0 5H4L6 1.5L9 8.5L11.5 3.5L13 5H18"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="hud-wave-path"
          />
        </svg>
        <span>
          STATE: <span className="text-white">{activity}</span>
        </span>
        <span className="opacity-80">&middot;</span>
        <span>
          MODE: <span className="text-white">{heroMode}</span>
        </span>
      </div>

      {/* Bottom-right split-corner micro-telemetry */}
      <div
        aria-hidden="true"
        data-telemetry-right=""
        className="text-muted pointer-events-none fixed right-6 bottom-6 z-30 hidden items-center gap-2 font-mono text-[10px] tracking-wider opacity-80 select-none lg:flex print:hidden [html[data-theme=light]_&]:opacity-95"
      >
        <span>
          PROJECTS: <span className="text-white">3</span>
        </span>
        <span className="opacity-80">&middot;</span>
        <span>
          TESTS: <span className="text-white">312</span>
        </span>
        <span className="opacity-80">&middot;</span>
        <span>
          LOC: <span className="text-white">JKT</span>
        </span>
      </div>
    </>
  );
}

export { SpatialHud };
