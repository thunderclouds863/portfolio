"use client";

import type { ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";

import { cn } from "@/lib/utils";

type HeadingItem = {
  id: string;
  title: string;
  level: number;
};

type CaseStudyBlueprintSplitProps = {
  slug: string;
  typeLabel: string;
  headings: readonly HeadingItem[];
  stack: readonly string[];
  cover: ReactNode;
  children: ReactNode;
};

function CaseStudyBlueprintSplit({
  slug,
  typeLabel,
  headings,
  stack,
  cover,
  children,
}: CaseStudyBlueprintSplitProps) {
  // Track top-level chapters (h2) for the HUD counter, fall back to all headings
  const chapters = useMemo(() => {
    const h2s = headings.filter((h) => h.level === 2);
    return h2s.length > 0 ? h2s : headings;
  }, [headings]);

  const [activeId, setActiveId] = useState<string>(chapters[0]?.id ?? "");

  useEffect(() => {
    if (chapters.length === 0) return;

    const elements = chapters
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-18% 0px -65% 0px", threshold: 0 },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [chapters]);

  const activeIdx = Math.max(
    0,
    chapters.findIndex((h) => h.id === activeId),
  );
  const activeChapter = chapters[activeIdx];
  const progress = chapters.length > 0 ? (activeIdx + 1) / chapters.length : 1;

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
      {/* Left Sticky Blueprint Stage (compact, zero inner scrollbar) */}
      <aside className="flex flex-col gap-5 lg:sticky lg:top-[calc(var(--nav-height)+2rem)] lg:col-span-5">
        {/* HUD Header */}
        <div className="flex items-center justify-between gap-3 font-mono text-[11px]">
          <span className="text-green inline-flex items-center gap-2 tracking-[0.16em] uppercase">
            <span aria-hidden="true" className="bg-green size-1.5 rounded-full" />
            {typeLabel}
          </span>
          {chapters.length > 0 ? (
            <span className="text-muted tabular-nums">
              {String(activeIdx + 1).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}
            </span>
          ) : null}
        </div>

        {/* Visual Stage Frame */}
        <div className="border-border/75 bg-panel/45 relative overflow-hidden rounded-2xl border backdrop-blur-sm">
          {cover}

          {/* Live Section Status Bar + Hairline Progress */}
          <div className="border-border/60 bg-bg/75 relative border-t px-4 py-3 backdrop-blur-md">
            <div className="flex items-center justify-between gap-3 font-mono text-[11px]">
              <span className="text-muted truncate">
                <span className="text-amber mr-1.5">&gt;</span>
                {activeChapter ? activeChapter.title : `./${slug}`}
              </span>
              <span className="text-green-dim shrink-0 text-[10px] uppercase">ACTIVE</span>
            </div>
            <div className="bg-border/60 mt-2.5 h-px w-full overflow-hidden">
              <div
                className="bg-green ease-pixel h-full origin-left transition-transform duration-500"
                style={{ transform: `scaleX(${progress})` }}
              />
            </div>
          </div>
        </div>

        {/* Interactive Chapter Index (compact pills, no scroll) */}
        {chapters.length > 0 ? (
          <nav aria-label="On this page" data-toc="" className="hidden flex-col gap-2.5 lg:flex">
            <p className="text-meta text-muted text-[10px] tracking-[0.18em] uppercase">
              Blueprint chapters
            </p>
            <ol className="flex flex-wrap gap-1.5">
              {chapters.map((h, idx) => {
                const isActive = h.id === activeChapter?.id;
                return (
                  <li key={h.id}>
                    <a
                      href={`#${h.id}`}
                      onClick={() => setActiveId(h.id)}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] transition-colors duration-(--dur-fast)",
                        isActive
                          ? "border-amber bg-amber/15 text-amber font-medium"
                          : "border-border/70 bg-bg/50 text-muted hover:border-green/50 hover:text-white",
                      )}
                    >
                      <span className="opacity-65 tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="max-w-[20ch] truncate">{h.title}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>
        ) : null}

        {/* Minimal Stack Strip */}
        {stack.length > 0 ? (
          <div className="border-border/50 hidden border-t pt-4 lg:block">
            <p className="text-meta text-muted flex flex-wrap gap-x-2.5 gap-y-1 text-[11px]">
              {stack.slice(0, 6).map((item, i) => (
                <span key={item} className="inline-flex items-center gap-2.5">
                  {i > 0 ? (
                    <span aria-hidden="true" className="text-border-strong">
                      /
                    </span>
                  ) : null}
                  <span>{item}</span>
                </span>
              ))}
            </p>
          </div>
        ) : null}
      </aside>

      {/* Right Scrollable Narrative Column */}
      <div className="flex min-w-0 flex-col gap-12 lg:col-span-7">{children}</div>
    </div>
  );
}

export { CaseStudyBlueprintSplit };
