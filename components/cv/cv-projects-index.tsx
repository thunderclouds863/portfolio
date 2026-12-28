"use client";

import { ArrowUpRight, ChevronDown, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import { useIdDict, useIsId } from "@/lib/i18n/locale";
import { cn } from "@/lib/utils";

export type CvProjectItem = {
  slug: string;
  title: string;
  summary: string;
  summaryId?: string;
  period: string;
  role: string;
  roleId?: string;
  scope: string;
  scopeId?: string;
  topOutcome: string | null;
  topOutcomeId?: string | null;
  demoUrl: string | null;
  filterKeys: readonly string[];
  typeLabel: string;
  typeLabelId?: string;
};

type CvProjectsIndexProps = {
  projects: readonly CvProjectItem[];
  filters: readonly { value: string; label: string; labelId?: string; count: number }[];
};

/**
 * Interactive filterable & expandable Selected Projects ledger for /cv (screen only).
 */
function CvProjectsIndex({ projects, filters }: CvProjectsIndexProps) {
  const isId = useIsId();
  const idDict = useIdDict();
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [expandedSlug, setExpandedSlug] = useState<string | null>(projects[0]?.slug ?? null);

  const visible = useMemo(
    () =>
      activeFilter === "all"
        ? projects
        : projects.filter((p) => p.filterKeys.includes(activeFilter)),
    [projects, activeFilter],
  );

  return (
    <div className="flex flex-col gap-5 print:hidden" data-cv-projects-index="">
      <div
        className="flex flex-wrap items-center justify-between gap-3"
        role="group"
        aria-label="Filter CV projects by capability"
      >
        <div className="flex flex-wrap gap-1.5">
          {filters.map((f) => {
            const active = activeFilter === f.value;
            return (
              <button
                key={f.value}
                type="button"
                onClick={() => setActiveFilter(f.value)}
                aria-pressed={active}
                className={cn(
                  "inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs transition-colors",
                  active
                    ? "border-amber bg-amber text-bg font-medium"
                    : "border-border-strong bg-panel text-muted hover:text-white",
                )}
              >
                <span>{isId && f.labelId ? f.labelId : f.label}</span>
                <span className="tabular-nums">{f.count}</span>
              </button>
            );
          })}
        </div>
        <p role="status" className="text-muted font-mono text-xs tabular-nums">
          {visible.length} {idDict?.cvTools.of ?? "of"} {projects.length}
        </p>
      </div>

      <ul className="border-border divide-border flex flex-col divide-y border-y">
        {visible.map((p, idx) => {
          const isOpen = expandedSlug === p.slug;
          return (
            <li key={p.slug} className="py-4">
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setExpandedSlug(isOpen ? null : p.slug)}
                    aria-expanded={isOpen}
                    className="group flex min-w-0 flex-1 cursor-pointer items-baseline gap-3 text-left"
                  >
                    <span className="text-amber shrink-0 font-mono text-xs tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0">
                      <span className="font-display group-hover:text-amber text-base font-semibold text-white transition-colors sm:text-lg">
                        {p.title}
                      </span>
                      <span className="text-muted ml-2 hidden font-mono text-xs sm:inline">
                        {isId && p.typeLabelId ? p.typeLabelId : p.typeLabel}
                        {p.period ? ` · ${p.period}` : ""}
                      </span>
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "text-muted ml-auto size-4 shrink-0 self-center transition-transform duration-200",
                        isOpen && "text-amber rotate-180",
                      )}
                    />
                  </button>
                </div>

                {isOpen ? (
                  <div className="animate-fade-in flex flex-col gap-3 pt-2 pl-7">
                    {p.summary ? (
                      <p className="text-muted max-w-[62ch] text-sm leading-relaxed">
                        {isId && p.summaryId ? p.summaryId : p.summary}
                      </p>
                    ) : null}
                    {p.topOutcome ? (
                      <p className="border-green/60 max-w-[62ch] border-l-2 pl-3 text-xs leading-relaxed text-white/95 sm:text-sm">
                        {isId && p.topOutcomeId ? p.topOutcomeId : p.topOutcome}
                      </p>
                    ) : null}
                    {p.role || p.scope ? (
                      <p className="text-muted font-mono text-xs">
                        {isId && p.roleId ? p.roleId : p.role}
                        {p.role && p.scope ? " · " : ""}
                        {p.scope ? (
                          <span className="text-amber">
                            {isId && p.scopeId ? p.scopeId : p.scope}
                          </span>
                        ) : null}
                      </p>
                    ) : null}
                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      <Link
                        href={`/projects/${p.slug}`}
                        prefetch={false}
                        className="text-green hover:text-amber inline-flex items-center gap-1 font-mono text-xs underline-offset-4 hover:underline"
                      >
                        <span>{idDict?.cvTools.openCaseStudy ?? "Open case study"}</span>
                        <ArrowUpRight aria-hidden="true" className="size-3.5" />
                      </Link>
                      {p.demoUrl ? (
                        <a
                          href={p.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-amber inline-flex items-center gap-1 font-mono text-xs underline-offset-4 hover:underline"
                        >
                          <span>{idDict?.cvTools.liveDemo ?? "Live demo"}</span>
                          <ExternalLink aria-hidden="true" className="size-3.5" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export { CvProjectsIndex };
