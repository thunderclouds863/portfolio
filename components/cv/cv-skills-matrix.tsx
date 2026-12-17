"use client";

import { useMemo, useState } from "react";

import { cn } from "@/lib/utils";

export type CvSkillItem = {
  slug: string;
  name: string;
  group: string;
  groupLabel: string;
  level: "daily" | "project" | "learning" | "unset";
  levelLabel: string;
};

type CvSkillsMatrixProps = {
  skills: readonly CvSkillItem[];
  groups: readonly { key: string; label: string; count: number }[];
};

const LEVEL_BARS: Record<CvSkillItem["level"], string> = {
  daily: "████████░░",
  project: "██████░░░░",
  learning: "███░░░░░░░",
  unset: "░░░░░░░░░░",
};

const LEVEL_FILTERS = [
  { key: "all", label: "All levels" },
  { key: "daily", label: "Daily" },
  { key: "project", label: "Project" },
  { key: "learning", label: "Learning" },
] as const;

/**
 * Interactive filterable Skills Matrix for /cv (screen only; print uses compact <dl>).
 */
function CvSkillsMatrix({ skills, groups }: CvSkillsMatrixProps) {
  const [group, setGroup] = useState<string>("all");
  const [level, setLevel] = useState<string>("all");

  const filtered = useMemo(
    () =>
      skills.filter((s) => {
        if (group !== "all" && s.group !== group) return false;
        if (level !== "all" && s.level !== level) return false;
        return true;
      }),
    [skills, group, level],
  );

  return (
    <div className="flex flex-col gap-5 print:hidden" data-cv-skills-matrix="">
      {/* Group + level filter controls */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter skills by group">
          <button
            type="button"
            onClick={() => setGroup("all")}
            aria-pressed={group === "all"}
            className={cn(
              "inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs transition-colors",
              group === "all"
                ? "border-amber bg-amber text-bg font-medium"
                : "border-border-strong bg-panel text-muted hover:text-white",
            )}
          >
            <span>All</span>
            <span className="tabular-nums">{skills.length}</span>
          </button>
          {groups.map((g) => {
            const active = group === g.key;
            return (
              <button
                key={g.key}
                type="button"
                onClick={() => setGroup(g.key)}
                aria-pressed={active}
                className={cn(
                  "inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs transition-colors",
                  active
                    ? "border-amber bg-amber text-bg font-medium"
                    : "border-border-strong bg-panel text-muted hover:text-white",
                )}
              >
                <span>{g.label}</span>
                <span className="tabular-nums">{g.count}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter skills by level">
            {LEVEL_FILTERS.map((lf) => {
              const active = level === lf.key;
              return (
                <button
                  key={lf.key}
                  type="button"
                  onClick={() => setLevel(lf.key)}
                  aria-pressed={active}
                  className={cn(
                    "inline-flex min-h-7 cursor-pointer items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] transition-colors",
                    active
                      ? "border-green bg-green/15 text-green font-medium"
                      : "border-border bg-bg text-muted hover:border-border-strong hover:text-white",
                  )}
                >
                  {lf.label}
                </button>
              );
            })}
          </div>
          <p role="status" className="text-muted font-mono text-xs tabular-nums">
            Showing {filtered.length} of {skills.length}
          </p>
        </div>
      </div>

      {/* Hairline skills grid */}
      {filtered.length === 0 ? (
        <p className="border-border text-muted rounded-xl border py-8 text-center font-mono text-xs">
          No skills match the selected filters.
        </p>
      ) : (
        <ul className="border-border divide-border grid min-w-0 divide-y border-y sm:grid-cols-2 sm:gap-x-8">
          {filtered.map((s) => (
            <li
              key={s.slug}
              className="border-border flex min-w-0 items-center justify-between gap-3 py-3 sm:border-b sm:last:border-b-0"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-white">{s.name}</p>
                <p className="text-muted truncate font-mono text-[11px]">{s.groupLabel}</p>
              </div>
              {s.level !== "unset" ? (
                <div className="flex shrink-0 flex-col items-end gap-0.5 font-mono">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "text-[11px] tracking-tighter",
                      s.level === "daily" ? "text-green" : "text-green-dim",
                    )}
                  >
                    {LEVEL_BARS[s.level]}
                  </span>
                  <span className="text-muted text-[10px]">{s.levelLabel}</span>
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export { CvSkillsMatrix };
