"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

const DECK_TILES = [
  { id: "about", label: "WHOAMI", code: "01" },
  { id: "capabilities", label: "EDGE", code: "02" },
  { id: "git-graph", label: "GRAPH", code: "03" },
  { id: "stack", label: "STACK", code: "04" },
] as const;

/**
 * Left Miniature Visual Deck Rail (hidden xl:flex, ~72px wide) pinned beside
 * the Engineering Workspace (#about -> #capabilities -> #stack).
 */
function WorkspaceDeckRail() {
  const [activeId, setActiveId] = useState<string>("about");

  useEffect(() => {
    const onScroll = () => {
      const mid = window.scrollY + window.innerHeight * 0.35;
      let current: string = DECK_TILES[0].id;
      for (const tile of DECK_TILES) {
        const el = document.getElementById(tile.id);
        if (!el) continue;
        // Use document-relative top instead of offsetTop (nested offsetParents skew #git-graph).
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= mid) current = tile.id;
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function jump(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }

  return (
    <aside
      aria-label="Engineering workspace deck"
      data-workspace-deck=""
      className="sticky top-28 hidden w-[72px] shrink-0 flex-col gap-3 self-start xl:flex print:hidden"
    >
      {DECK_TILES.map((tile) => {
        const active = activeId === tile.id;
        return (
          <button
            key={tile.id}
            type="button"
            onClick={() => jump(tile.id)}
            aria-current={active ? "true" : undefined}
            className={cn(
              "ease-pixel relative flex h-[56px] w-[72px] flex-col items-start justify-between rounded-lg border p-2 text-left font-mono transition-all duration-300",
              active
                ? "border-green/60 bg-panel text-white"
                : "border-border bg-bg/60 text-muted hover:border-border-strong hover:text-white",
            )}
          >
            {/* Subtle dot-burst indicator behind active lens */}
            {active ? (
              <span
                aria-hidden="true"
                className="bg-amber absolute top-1.5 right-1.5 size-1.5 rounded-full shadow-[0_0_8px_rgb(255,178,0,0.9)]"
              />
            ) : null}
            <span className="text-muted text-[9px] tabular-nums">{tile.code}</span>
            <span className="text-[9px] font-medium tracking-wider uppercase">{tile.label}</span>
          </button>
        );
      })}
    </aside>
  );
}

export { WorkspaceDeckRail };
