"use client";

import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

export type ArtifactCallout = {
  id: string;
  label: string;
  detail: string;
  x?: number;
  y?: number;
  targetId?: string;
  visual?: ReactNode;
};

type AnnotatedArtifactSplitProps = {
  items: readonly ArtifactCallout[];
  fallbackVisual?: ReactNode;
  className?: string;
};

function AnnotatedArtifactSplit({ items, fallbackVisual, className }: AnnotatedArtifactSplitProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const targets = items
      .map((item) => (item.targetId ? document.getElementById(item.targetId) : null))
      .filter((el): el is HTMLElement => el !== null);

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const matched = items.find((item) => item.targetId === visible[0]?.target.id);
        if (matched) setActiveId(matched.id);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 },
    );

    for (const el of targets) observer.observe(el);
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) {
    return fallbackVisual ? <div className={className}>{fallbackVisual}</div> : null;
  }

  const active = items.find((i) => i.id === activeId) ?? items[0];

  return (
    <div className={cn("grid min-w-0 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10", className)}>
      {/* Stage artefak + pin penunjuk */}
      <div className="flex min-w-0 flex-col gap-3 lg:sticky lg:top-[calc(var(--nav-height)+2rem)] lg:col-span-7">
        <div className="border-border/75 bg-panel/40 relative overflow-hidden rounded-2xl border">
          {active.visual ?? fallbackVisual}

          {typeof active.x === "number" && typeof active.y === "number" ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${active.x}%`, top: `${active.y}%` }}
            >
              <span className="border-amber bg-amber/20 flex size-6 items-center justify-center rounded-full border shadow-[0_0_0_6px_rgba(255,178,0,0.14)]">
                <span className="bg-amber size-2 rounded-full" />
              </span>
            </div>
          ) : null}
        </div>

        {/* Leader line + reasoning aktif */}
        <div className="border-border/60 bg-bg/70 flex min-w-0 items-start justify-between gap-4 rounded-xl border px-4 py-3 backdrop-blur-md">
          <div className="flex min-w-0 items-start gap-3">
            <span aria-hidden="true" className="bg-amber mt-2 h-px w-6 shrink-0" />
            <div className="min-w-0">
              <p className="text-amber font-mono text-[11px] tracking-[0.14em] uppercase">
                {active.label}
              </p>
              <p className="text-muted mt-0.5 text-xs leading-relaxed break-words">
                {active.detail}
              </p>
            </div>
          </div>
          {active.targetId ? (
            <a
              href={`#${active.targetId}`}
              className="text-green hover:text-amber shrink-0 font-mono text-[11px]"
            >
              jump
            </a>
          ) : null}
        </div>
      </div>

      {/* Daftar callout (tanpa inner scrollbar) */}
      <ol className="flex min-w-0 flex-col gap-3 lg:col-span-5">
        {items.map((item, idx) => {
          const isActive = item.id === active.id;
          return (
            <li key={item.id} className="min-w-0">
              <button
                type="button"
                onClick={() => {
                  setActiveId(item.id);
                  if (item.targetId) {
                    document
                      .getElementById(item.targetId)
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }}
                className={cn(
                  "group flex w-full min-w-0 flex-col gap-1.5 rounded-xl border p-4 text-left transition-colors duration-(--dur-fast)",
                  isActive
                    ? "border-amber/70 bg-panel/75"
                    : "border-border/60 bg-bg/45 hover:border-green/50",
                )}
              >
                <div className="flex min-w-0 items-center justify-between gap-2 font-mono text-[11px]">
                  <span className={cn("truncate", isActive ? "text-amber" : "text-green-dim")}>
                    {`${String(idx + 1).padStart(2, "0")} // ${item.label}`}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className={cn(
                      "size-3.5 shrink-0 transition-transform",
                      isActive ? "text-amber translate-x-0.5 -translate-y-0.5" : "text-muted",
                    )}
                  />
                </div>
                <p className="text-muted text-xs leading-relaxed break-words">{item.detail}</p>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export { AnnotatedArtifactSplit };
