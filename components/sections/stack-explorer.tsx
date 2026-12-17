"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { Missing } from "@/components/content/missing";
import { DraftBadge } from "@/components/content/val";
import { TechIcon } from "@/components/ui/tech-icon";
import { levelLabel } from "@/lib/format";
import type { buildSkillTaxonomy } from "@/lib/skills-taxonomy";
import { cn } from "@/lib/utils";

type SkillCategory = ReturnType<typeof buildSkillTaxonomy>[number];

type StackExplorerProps = {
  categories: readonly SkillCategory[];
  projectTitles: Record<string, string>;
};

/**
 * Interactive single-focus Stack Explorer (ADR 0003).
 * Replaces a ~2,000px vertical wall of inline links with calm category tabs
 * and expandable per-skill project evidence disclosures.
 */
function StackExplorer({ categories, projectTitles }: StackExplorerProps) {
  const [activeKey, setActiveKey] = useState<string>(categories[0]?.key ?? "all");
  const visibleCategories =
    activeKey === "all" ? categories : categories.filter((c) => c.key === activeKey);

  return (
    <div className="flex flex-col gap-8">
      {/* Category pill tabs */}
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
              onClick={() => setActiveKey(cat.key)}
              className={cn(
                "ease-pixel inline-flex min-h-9 items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs transition-colors duration-(--dur-fast)",
                active
                  ? "border-amber bg-amber text-bg font-medium"
                  : "border-border-strong bg-panel text-muted hover:bg-elevated hover:text-white",
              )}
            >
              <span>{cat.label}</span>
              <span className={cn("text-[10px]", active ? "text-bg/80" : "text-muted/70")}>
                {cat.items.length}
              </span>
            </button>
          );
        })}
        <button
          type="button"
          role="tab"
          aria-selected={activeKey === "all"}
          onClick={() => setActiveKey("all")}
          className={cn(
            "ease-pixel inline-flex min-h-9 items-center rounded-full border px-4 py-1.5 font-mono text-xs transition-colors duration-(--dur-fast)",
            activeKey === "all"
              ? "border-green bg-green/15 text-green font-medium"
              : "border-border text-muted hover:border-border-strong hover:text-white",
          )}
        >
          View all
        </button>
      </div>

      {/* Active category panel(s) */}
      <div className={cn("grid gap-6", activeKey === "all" ? "md:grid-cols-2" : "grid-cols-1")}>
        {visibleCategories.map((category) => (
          <section
            key={category.key}
            aria-labelledby={`stack-${category.key}`}
            data-stack-category={category.key}
            className="border-border bg-panel shadow-pixel flex flex-col gap-5 rounded-2xl border p-6 md:p-8"
          >
            <header className="border-border flex flex-col gap-1 border-b pb-4">
              <h3 id={`stack-${category.key}`} className="text-h3 text-white">
                {category.label}
              </h3>
              <p className="text-muted max-w-[60ch] text-sm">{category.description}</p>
            </header>

            <dl
              className={cn(
                "grid gap-3",
                activeKey === "all" ? "grid-cols-1" : "sm:grid-cols-2",
              )}
            >
              {category.items.map((skill) => {
                const count = skill.evidenceSlugs.length;
                return (
                  <div
                    key={skill.id}
                    className="border-border bg-elevated/40 flex flex-col gap-2 rounded-xl border px-4 py-3"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <dt className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-white">
                        <TechIcon icon={skill.icon} className="text-green shrink-0" />
                        <span className="truncate">{skill.name}</span>
                        <DraftBadge show={skill.isDraft} />
                      </dt>
                      <dd className="text-meta text-muted shrink-0 rounded-full px-2 py-0.5 text-[11px]">
                        {skill.level === "unset" ? <Missing what="level" /> : levelLabel[skill.level]}
                      </dd>
                    </div>

                    {count > 0 ? (
                      <dd className="text-meta text-muted text-xs">
                        <details className="group/ev">
                          <summary className="text-green-dim hover:text-amber inline-flex cursor-pointer list-none items-center gap-1 select-none">
                            <span>
                              Used in {count} {count === 1 ? "project" : "projects"}
                            </span>
                            <ChevronDown
                              aria-hidden="true"
                              className="size-3 transition-transform duration-200 group-open/ev:rotate-180"
                            />
                          </summary>
                          <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                            {skill.evidenceSlugs.map((slug) => (
                              <li key={slug}>
                                <Link
                                  href={`/projects/${slug}`}
                                  className="text-muted hover:text-amber underline underline-offset-4"
                                >
                                  {projectTitles[slug] ?? slug}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </details>
                      </dd>
                    ) : null}
                  </div>
                );
              })}
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
}

export { StackExplorer };
