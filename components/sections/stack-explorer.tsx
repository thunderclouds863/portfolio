"use client";

import Link from "next/link";
import { useRef, useState, type PointerEvent } from "react";

import { Missing } from "@/components/content/missing";
import { TwinOscilloscope } from "@/components/motion/twin-oscilloscope";
import { WireframeOrb } from "@/components/motion/wireframe-orb";
import { TechIcon } from "@/components/ui/tech-icon";
import { levelLabel } from "@/lib/format";
import { useIdDict } from "@/lib/i18n/locale";
import type { buildSkillTaxonomy } from "@/lib/skills-taxonomy";
import { cn } from "@/lib/utils";

type SkillCategory = ReturnType<typeof buildSkillTaxonomy>[number];
type SkillItem = SkillCategory["items"][number];

type StackExplorerProps = {
  categories: readonly SkillCategory[];
  projectTitles: Record<string, string>;
};

// Honest block bars mapped directly from verified CMS proficiency enum (no invented decimals).
const LEVEL_BAR: Record<string, string> = {
  daily: "██████████░░",
  project: "███████░░░░░",
  learning: "████░░░░░░░░",
};

/**
 * Borderless CLI Stack Explorer + Rotating 3D Wireframe Orb + Dual Live Vector Tethers
 * + Twin-Curve Parametric Oscilloscope (Phase 3.5).
 */
function StackExplorer({ categories, projectTitles }: StackExplorerProps) {
  const idDict = useIdDict();
  const [activeKey, setActiveKey] = useState<string>(categories[0]?.key ?? "all");

  const getCatLabel = (cat: SkillCategory) =>
    (
      idDict?.stack.categories as Record<string, { label: string; description: string } | undefined>
    )?.[cat.key]?.label ?? cat.label;
  const getCatDesc = (cat: SkillCategory) =>
    (
      idDict?.stack.categories as Record<string, { label: string; description: string } | undefined>
    )?.[cat.key]?.description ?? cat.description;
  const getLevelLabel = (level: SkillItem["level"]) =>
    level === "unset"
      ? idDict
        ? "Terverifikasi"
        : "Verified"
      : (idDict?.stack.levels[level as keyof typeof idDict.stack.levels] ?? levelLabel[level]);
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(null);
  const [targetPt, setTargetPt] = useState<{ x: number; y: number } | null>(null);
  const [cursorPt, setCursorPt] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const [orbCenter, setOrbCenter] = useState<{ x: number; y: number }>({ x: 820, y: 180 });
  const [normPtr, setNormPtr] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const stageRef = useRef<HTMLDivElement>(null);
  const orbWrapRef = useRef<HTMLDivElement>(null);

  const visibleCategories =
    activeKey === "all" ? categories : categories.filter((c) => c.key === activeKey);

  function syncOrbCenter() {
    if (!stageRef.current || !orbWrapRef.current) return;
    const sr = stageRef.current.getBoundingClientRect();
    const or = orbWrapRef.current.getBoundingClientRect();
    setOrbCenter({
      x: or.left - sr.left + or.width * 0.5,
      y: or.top - sr.top + or.height * 0.5,
    });
  }

  function handleHover(skill: SkillItem, el: HTMLElement | null) {
    setHoveredSkill(skill);
    if (el && stageRef.current) {
      const sr = stageRef.current.getBoundingClientRect();
      const ir = el.getBoundingClientRect();
      setTargetPt({
        x: ir.right - sr.left - 4,
        y: ir.top - sr.top + ir.height * 0.5,
      });
      syncOrbCenter();
    }
  }

  function onStagePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!stageRef.current || e.pointerType === "touch") return;
    const sr = stageRef.current.getBoundingClientRect();
    const x = e.clientX - sr.left;
    const y = e.clientY - sr.top;
    setCursorPt({ x, y, active: true });
    setNormPtr({
      x: (x / Math.max(1, sr.width)) * 2 - 1,
      y: (y / Math.max(1, sr.height)) * 2 - 1,
    });
    syncOrbCenter();
  }

  function handleSelect(skill: SkillItem, el: HTMLElement | null) {
    handleHover(skill, el);
    if (el && stageRef.current) {
      const sr = stageRef.current.getBoundingClientRect();
      const ir = el.getBoundingClientRect();
      setNormPtr({
        x: ((ir.left + ir.width * 0.5 - sr.left) / Math.max(1, sr.width)) * 2 - 1,
        y: ((ir.top + ir.height * 0.5 - sr.top) / Math.max(1, sr.height)) * 2 - 1,
      });
    }
  }

  function onStagePointerLeave() {
    setCursorPt((prev) => ({ ...prev, active: false }));
    setNormPtr({ x: 0, y: 0 });
  }

  return (
    <div className="flex flex-col gap-8" data-stack-explorer="">
      {/* CLI command header + category tabs */}
      <div className="flex flex-col gap-4">
        <p className="text-meta text-green-dim text-xs">
          <span className="text-amber">&gt;</span> stack --metrics --filter=
          <span className="text-white">{activeKey}</span>
        </p>
        <div
          role="tablist"
          aria-label="Skill categories"
          className="flex flex-wrap items-center gap-2"
        >
          {categories.map((cat) => {
            const active = activeKey === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveKey(cat.key);
                  setHoveredSkill(null);
                  setTargetPt(null);
                }}
                className={cn(
                  "ease-pixel inline-flex min-h-9 items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors duration-200",
                  active
                    ? "border-amber bg-amber text-bg font-medium"
                    : "border-border text-muted hover:border-border-strong hover:text-white",
                )}
              >
                <span>{getCatLabel(cat)}</span>
                <span className={cn("text-[10px]", active ? "text-bg" : "text-muted")}>
                  {cat.items.length}
                </span>
              </button>
            );
          })}
          <button
            type="button"
            role="tab"
            aria-selected={activeKey === "all"}
            onClick={() => {
              setActiveKey("all");
              setHoveredSkill(null);
              setTargetPt(null);
            }}
            className={cn(
              "ease-pixel inline-flex min-h-9 items-center rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors duration-200",
              activeKey === "all"
                ? "border-green text-green font-medium"
                : "border-border text-muted hover:border-border-strong hover:text-white",
            )}
          >
            {idDict?.stack.all ?? "--all"}
          </button>
        </div>
      </div>

      {/* Mobile/Tablet compact 3D Wireframe Orb + Oscilloscope telemetry stage (< lg) */}
      {activeKey !== "all" ? (
        <div
          data-stack-mobile-telemetry=""
          className="border-border grid grid-cols-[96px_1fr] items-center gap-4 border-t pt-6 sm:grid-cols-[120px_1fr] sm:gap-6 lg:hidden"
        >
          <div className="relative flex items-center justify-center">
            <WireframeOrb
              highlighted={!!hoveredSkill}
              className="h-[96px] w-[96px] sm:h-[120px] sm:w-[120px]"
            />
          </div>
          <div className="flex min-w-0 flex-col gap-2.5">
            {/* Animated dashed horizontal tether line connecting Orb -> Active skill readout */}
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={cn(
                  "size-2 shrink-0 rounded-full border",
                  hoveredSkill ? "border-amber bg-green" : "border-green-dim bg-bg",
                )}
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 120 8"
                preserveAspectRatio="none"
                className="h-2 flex-1"
              >
                <line
                  x1="0"
                  y1="4"
                  x2="120"
                  y2="4"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                  className={cn(
                    "pipeline-pulse-line",
                    hoveredSkill ? "text-amber" : "text-green-dim/70",
                  )}
                />
              </svg>
              <span className="text-amber shrink-0 font-mono text-[9px] tracking-widest uppercase">
                {hoveredSkill
                  ? (idDict?.stack.locked ?? "LOCKED")
                  : (idDict?.stack.ready ?? "READY")}
              </span>
            </div>

            {hoveredSkill ? (
              <div className="animate-fade-in flex flex-col gap-0.5">
                <p className="text-amber truncate font-mono text-[10px] tracking-wider uppercase">
                  &gt; inspect {hoveredSkill.name}
                </p>
                {hoveredSkill.evidenceSlugs.length > 0 ? (
                  <p className="text-meta text-muted text-[11px] leading-snug">
                    {idDict?.stack.usedIn ?? "Used in:"}{" "}
                    {hoveredSkill.evidenceSlugs.map((slug, i) => (
                      <span key={slug}>
                        {i > 0 ? ", " : null}
                        <Link
                          href={`/projects/${slug}`}
                          className="text-green hover:text-amber underline underline-offset-4"
                        >
                          {projectTitles[slug] ?? slug}
                        </Link>
                      </span>
                    ))}
                  </p>
                ) : (
                  <p className="text-meta text-muted text-[11px]">
                    {idDict?.stack.level ?? "Level:"} {getLevelLabel(hoveredSkill.level)}
                  </p>
                )}
              </div>
            ) : (
              <p className="text-muted font-mono text-[11px] leading-snug">
                {idDict?.stack.tapPrompt ?? "> tap a skill below to tether evidence_"}
              </p>
            )}

            <TwinOscilloscope
              ptrX={normPtr.x}
              ptrY={normPtr.y}
              active={cursorPt.active || !!hoveredSkill}
              className="w-full"
            />
          </div>
        </div>
      ) : null}

      {/* Borderless 2-column engineering workspace: skills left, rotating 3D orb + dual tethers right */}
      <div
        ref={stageRef}
        onPointerMove={onStagePointerMove}
        onPointerLeave={onStagePointerLeave}
        className="border-border relative grid items-start gap-10 border-t pt-8 lg:grid-cols-12"
      >
        {/* Dual Live Vector Tether SVG Overlay (Desktop lg+ single-category mode only) */}
        {activeKey !== "all" ? (
          <svg
            aria-hidden="true"
            data-vector-tethers=""
            className="pointer-events-none absolute inset-0 z-10 hidden size-full overflow-visible lg:block"
          >
            {/* Tether 1: Live pointer cursor tether + 8px square crosshair reticle */}
            {cursorPt.active ? (
              <g className="text-muted/50">
                <line
                  x1={orbCenter.x}
                  y1={orbCenter.y}
                  x2={cursorPt.x}
                  y2={cursorPt.y}
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
                <rect
                  x={cursorPt.x - 4}
                  y={cursorPt.y - 4}
                  width="8"
                  height="8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  className="text-amber/80"
                />
              </g>
            ) : null}

            {/* Tether 2: Active hovered skill target tether + hollow target ring */}
            {hoveredSkill && targetPt ? (
              <g>
                <line
                  x1={orbCenter.x}
                  y1={orbCenter.y}
                  x2={targetPt.x}
                  y2={targetPt.y}
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="4 3"
                  className="text-green/80"
                />
                <circle
                  cx={targetPt.x}
                  cy={targetPt.y}
                  r="4.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  className="text-amber"
                />
                <circle cx={targetPt.x} cy={targetPt.y} r="1.5" className="fill-green" />
              </g>
            ) : null}
          </svg>
        ) : null}

        {/* Left: borderless hairline skill rows with precision monospace block bars */}
        <div
          className={cn(
            "relative z-20 flex min-w-0 flex-col gap-10",
            activeKey === "all" ? "lg:col-span-12" : "lg:col-span-7",
          )}
        >
          {visibleCategories.map((category) => (
            <section
              key={category.key}
              aria-labelledby={`stack-${category.key}`}
              data-stack-category={category.key}
              className="flex flex-col gap-4"
            >
              <header className="flex min-w-0 flex-col gap-1">
                <h3
                  id={`stack-${category.key}`}
                  className="font-display text-xl font-semibold break-words text-white"
                >
                  {getCatLabel(category)}
                </h3>
                <p className="text-muted max-w-[60ch] text-sm">{getCatDesc(category)}</p>
              </header>

              <ul className="divide-border border-border divide-y border-y">
                {category.items.map((skill) => {
                  const isHovered = hoveredSkill?.id === skill.id;
                  const count = skill.evidenceSlugs.length;
                  const bar = LEVEL_BAR[skill.level] ?? "██████░░░░░░";
                  return (
                    <li
                      key={skill.id}
                      onMouseEnter={(e) => handleHover(skill, e.currentTarget)}
                      onFocus={(e) => handleHover(skill, e.currentTarget)}
                      onClick={(e) => handleSelect(skill, e.currentTarget)}
                      className={cn(
                        "ease-pixel group flex cursor-pointer flex-col gap-1.5 px-2 py-3 transition-colors duration-200",
                        isHovered ? "bg-elevated/45" : "hover:bg-elevated/25",
                      )}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                        <span className="flex min-w-0 items-center gap-3 text-sm font-medium text-white">
                          <TechIcon
                            icon={skill.icon}
                            className={cn("shrink-0", isHovered ? "text-amber" : "text-green")}
                          />
                          <span className="truncate">{skill.name}</span>
                          {skill.isDraft ? (
                            <span className="border-yellow text-yellow shrink-0 border px-1 font-mono text-[10px] uppercase">
                              Draft
                            </span>
                          ) : null}
                        </span>
                        <span className="text-meta flex shrink-0 items-center gap-2 text-[11px]">
                          <span
                            aria-hidden="true"
                            className={cn(
                              "text-[9px] tracking-tighter sm:text-[11px]",
                              isHovered ? "text-amber" : "text-green-dim",
                            )}
                          >
                            {bar}
                          </span>
                          <span className="text-muted">
                            {skill.level === "unset" ? (
                              <Missing what="level" />
                            ) : (
                              getLevelLabel(skill.level)
                            )}
                          </span>
                        </span>
                      </div>
                      {/* Inline readout on mobile / --all mode */}
                      {count > 0 && (activeKey === "all" || isHovered) ? (
                        <p
                          className={cn(
                            "text-meta text-muted pl-7 text-xs",
                            activeKey !== "all" && "lg:hidden",
                          )}
                        >
                          {idDict?.stack.usedIn ?? "Used in:"}{" "}
                          {skill.evidenceSlugs.map((slug, i) => (
                            <span key={slug}>
                              {i > 0 ? ", " : null}
                              <Link
                                href={`/projects/${slug}`}
                                className="text-green hover:text-amber underline underline-offset-4"
                              >
                                {projectTitles[slug] ?? slug}
                              </Link>
                            </span>
                          ))}
                        </p>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>

        {/* Right: Rotating 3D Wireframe Orb + Floating Readout + Twin Oscilloscope */}
        {activeKey !== "all" ? (
          <div className="sticky top-16 z-20 hidden flex-col items-center gap-4 lg:col-span-5 lg:flex">
            <div ref={orbWrapRef} className="relative flex items-center justify-center">
              <WireframeOrb highlighted={!!hoveredSkill} className="h-[220px] w-[220px]" />
            </div>

            {/* Floating "Used in" telemetry readout */}
            <div className="border-border min-h-[76px] w-full max-w-[280px] border-t pt-3.5 text-left">
              {hoveredSkill ? (
                <div className="animate-fade-in flex flex-col gap-1">
                  <p className="text-amber font-mono text-[10px] tracking-widest uppercase">
                    &gt; inspect {hoveredSkill.name}
                  </p>
                  {hoveredSkill.evidenceSlugs.length > 0 ? (
                    <p className="text-meta text-muted text-xs leading-relaxed">
                      {idDict?.stack.usedIn ?? "Used in:"}{" "}
                      {hoveredSkill.evidenceSlugs.map((slug, i) => (
                        <span key={slug}>
                          {i > 0 ? ", " : null}
                          <Link
                            href={`/projects/${slug}`}
                            className="hover:text-green text-white underline underline-offset-4"
                          >
                            {projectTitles[slug] ?? slug}
                          </Link>
                        </span>
                      ))}
                    </p>
                  ) : (
                    <p className="text-meta text-muted text-xs">
                      {idDict?.stack.level ?? "Level:"} {getLevelLabel(hoveredSkill.level)}
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-muted font-mono text-[11px]">
                  {idDict?.stack.hoverPrompt ??
                    "> move cursor or hover a skill row to tether evidence_"}
                </p>
              )}
            </div>

            {/* Compact Twin-Panel Parametric Oscilloscope */}
            <TwinOscilloscope
              ptrX={normPtr.x}
              ptrY={normPtr.y}
              active={cursorPt.active}
              className="w-full max-w-[280px]"
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}

export { StackExplorer };
