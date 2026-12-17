"use client";

import Link from "next/link";
import { useRef, useState } from "react";

import { Missing } from "@/components/content/missing";
import { DraftBadge } from "@/components/content/val";
import { WireframeOrb } from "@/components/motion/wireframe-orb";
import { TechIcon } from "@/components/ui/tech-icon";
import { levelLabel } from "@/lib/format";
import type { buildSkillTaxonomy } from "@/lib/skills-taxonomy";
import { cn } from "@/lib/utils";

type SkillCategory = ReturnType<typeof buildSkillTaxonomy>[number];
type SkillItem = SkillCategory["items"][number];

type StackExplorerProps = {
  categories: readonly SkillCategory[];
  projectTitles: Record<string, string>;
};

/**
 * Borderless CLI Stack Explorer + Rotating 3D Wireframe Orb & Vector Tether (Phase 3 Unified).
 * Hovering or focusing a skill draws a razor-thin dashed SVG tether line with a target ring
 * toward the orbiting 3D wireframe node and displays its "Used in: [Project]" readout.
 */
function StackExplorer({ categories, projectTitles }: StackExplorerProps) {
  const [activeKey, setActiveKey] = useState<string>(categories[0]?.key ?? "all");
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(null);
  const [tetherY, setTetherY] = useState<number>(140);
  const stageRef = useRef<HTMLDivElement>(null);

  const visibleCategories =
    activeKey === "all" ? categories : categories.filter((c) => c.key === activeKey);

  function handleHover(skill: SkillItem, el: HTMLElement | null) {
    setHoveredSkill(skill);
    if (el && stageRef.current) {
      const stageRect = stageRef.current.getBoundingClientRect();
      const itemRect = el.getBoundingClientRect();
      setTetherY(Math.max(40, Math.min(300, itemRect.top + itemRect.height / 2 - stageRect.top)));
    }
  }

  return (
    <div className="flex flex-col gap-8" data-stack-explorer="">
      {/* CLI command header + category tabs */}
      <div className="flex flex-col gap-4">
        <p className="text-meta text-green-dim text-xs">
          <span className="text-amber">&gt;</span> stack --filter=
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
                }}
                className={cn(
                  "ease-pixel inline-flex min-h-9 items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors duration-200",
                  active
                    ? "border-amber bg-amber text-bg font-medium"
                    : "border-border text-muted hover:border-border-strong hover:text-white",
                )}
              >
                <span>{cat.label}</span>
                <span className={cn("text-[10px]", active ? "text-bg/80" : "text-muted/60")}>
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
            }}
            className={cn(
              "ease-pixel inline-flex min-h-9 items-center rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors duration-200",
              activeKey === "all"
                ? "border-green text-green font-medium"
                : "border-border text-muted hover:border-border-strong hover:text-white",
            )}
          >
            --all
          </button>
        </div>
      </div>

      {/* Borderless 2-column engineering workspace: skills left, rotating 3D orb + tether right */}
      <div
        ref={stageRef}
        className="border-border relative grid items-start gap-10 border-t pt-8 lg:grid-cols-12"
      >
        {/* Left: borderless hairline skill rows */}
        <div className={cn("min-w-0 flex flex-col gap-10", activeKey === "all" ? "lg:col-span-12" : "lg:col-span-7")}>
          {visibleCategories.map((category) => (
            <section
              key={category.key}
              aria-labelledby={`stack-${category.key}`}
              data-stack-category={category.key}
              className="flex flex-col gap-4"
            >
              <header className="min-w-0 flex flex-col gap-1">
                <h3 id={`stack-${category.key}`} className="font-display text-xl font-semibold break-words text-white">
                  {category.label}
                </h3>
                <p className="text-muted max-w-[60ch] text-sm">{category.description}</p>
              </header>

              <dl className="divide-border border-border divide-y border-y">
                {category.items.map((skill) => {
                  const isHovered = hoveredSkill?.id === skill.id;
                  const count = skill.evidenceSlugs.length;
                  return (
                    <div
                      key={skill.id}
                      onMouseEnter={(e) => handleHover(skill, e.currentTarget)}
                      onFocus={(e) => handleHover(skill, e.currentTarget)}
                      tabIndex={0}
                      className={cn(
                        "ease-pixel group flex flex-col gap-1.5 px-2 py-3 transition-colors duration-200 focus-visible:outline-none",
                        isHovered ? "bg-elevated/45" : "hover:bg-elevated/25",
                      )}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <dt className="flex min-w-0 items-center gap-3 text-sm font-medium text-white">
                          <TechIcon icon={skill.icon} className={cn("shrink-0", isHovered ? "text-amber" : "text-green")} />
                          <span className="truncate">{skill.name}</span>
                          <DraftBadge show={skill.isDraft} />
                        </dt>
                        <dd className="text-meta flex shrink-0 items-center gap-3 text-xs">
                          {count > 0 ? (
                            <span className="text-green-dim hidden sm:inline">
                              {count} {count === 1 ? "project" : "projects"}
                            </span>
                          ) : null}
                          <span className="text-muted">
                            {skill.level === "unset" ? <Missing what="level" /> : levelLabel[skill.level]}
                          </span>
                        </dd>
                      </div>
                      {/* Inline fallback readout on mobile / View all mode */}
                      {count > 0 && (activeKey === "all" || isHovered) ? (
                        <dd className={cn("text-meta text-muted pl-7 text-xs", activeKey !== "all" && "lg:hidden")}>
                          Used in:{" "}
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
                        </dd>
                      ) : null}
                    </div>
                  );
                })}
              </dl>
            </section>
          ))}
        </div>

        {/* Right: Rotating 3D Wireframe Orb + dashed vector tether line (desktop single-category) */}
        {activeKey !== "all" ? (
          <div className="sticky top-24 hidden flex-col items-center justify-center lg:col-span-5 lg:flex">
            {/* Razor-thin SVG vector tether linking hovered skill row -> orbiting wireframe orb */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute top-0 -left-12 h-[340px] w-24 overflow-visible"
            >
              <path
                d={`M -4 ${tetherY} C 28 ${tetherY}, 44 150, 82 150`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="3 4"
                className={cn(
                  "ease-pixel transition-all duration-300",
                  hoveredSkill ? "text-green opacity-80" : "text-border-strong opacity-35",
                )}
              />
              <circle
                cx="-4"
                cy={tetherY}
                r={hoveredSkill ? 3.5 : 2}
                className={cn(
                  "ease-pixel transition-all duration-300",
                  hoveredSkill ? "fill-amber" : "fill-muted/40",
                )}
              />
              <circle
                cx="82"
                cy="150"
                r={hoveredSkill ? 6 : 3.5}
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                className={cn(
                  "ease-pixel transition-all duration-300",
                  hoveredSkill ? "text-green opacity-90" : "text-border-strong opacity-40",
                )}
              />
            </svg>

            <WireframeOrb highlighted={!!hoveredSkill} className="h-[300px] w-[300px]" />

            {/* Floating "Used in" telemetry readout */}
            <div className="border-border min-h-[84px] w-full max-w-[300px] border-t pt-4 text-left">
              {hoveredSkill ? (
                <div className="animate-fade-in flex flex-col gap-1.5">
                  <p className="font-mono text-[10px] tracking-widest text-amber uppercase">
                    &gt; inspect {hoveredSkill.name}
                  </p>
                  {hoveredSkill.evidenceSlugs.length > 0 ? (
                    <p className="text-meta text-muted text-xs leading-relaxed">
                      Used in:{" "}
                      {hoveredSkill.evidenceSlugs.map((slug, i) => (
                        <span key={slug}>
                          {i > 0 ? ", " : null}
                          <Link
                            href={`/projects/${slug}`}
                            className="text-white hover:text-green underline underline-offset-4"
                          >
                            {projectTitles[slug] ?? slug}
                          </Link>
                        </span>
                      ))}
                    </p>
                  ) : (
                    <p className="text-meta text-muted text-xs">
                      Proficiency:{" "}
                      {hoveredSkill.level === "unset" ? "Verified" : levelLabel[hoveredSkill.level]}
                    </p>
                  )}
                </div>
              ) : (
                <p className="font-mono text-[11px] text-muted/65">
                  &gt; hover any skill row to tether verified project evidence_
                </p>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export { StackExplorer };
