import type { Metadata } from "next";
import { Suspense } from "react";

import { Missing } from "@/components/content/missing";
import { BilingualText } from "@/components/i18n/bilingual";
import { SubpageBackBar } from "@/components/layout/subpage-nav";
import { PageDepthBackdrop } from "@/components/motion/page-depth-backdrop";
import { FilterChips } from "@/components/projects/filter-chips";
import { ProjectDepthStack } from "@/components/projects/project-depth-stack";
import { ProjectsVisitedTracker } from "@/components/projects/project-discovery";
import { ProjectFilter } from "@/components/projects/project-filter";
import { ProjectCard } from "@/components/ui/project-card";
import { capabilityFilters, filterValuesFor, type FilterValue } from "@/lib/filters";
import { getHomeData } from "@/lib/home-data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "Case studies by Desi Armanda Sari: the problem, her role, the process analysis, the system and the outcome.",
  path: "/projects",
});

// FR-PL-01: all projects, filterable by capability; filter state in the URL query.
// The list is server-rendered once; the client filter only marks which value is
// active and CSS hides the rest, so the page stays static.
export default async function ProjectsPage() {
  const { projects } = await getHomeData();
  const discoveryProjects = projects
    .filter((p) => !p.isDraft && p.publishedAt)
    .map((p) => ({ slug: p.slug, publishedAt: p.publishedAt, isDraft: false }));
  const values = projects.map((p) => filterValuesFor(p.capabilities));
  const counts = {
    all: projects.length,
    ...Object.fromEntries(
      capabilityFilters.map((f) => [
        f.value,
        values.filter((v) => v.split(" ").includes(f.value)).length,
      ]),
    ),
  } as Record<FilterValue, number>;

  return (
    <div className="mx-auto flex max-w-[1160px] flex-col gap-10 px-5 pt-24 pb-28 md:px-8 md:pt-28">
      <PageDepthBackdrop />
      <ProjectsVisitedTracker projects={discoveryProjects} />
      <SubpageBackBar
        backHref="/"
        backLabel="Back to home"
        backLabelId="Kembali ke beranda"
        current="Projects"
        currentId="Proyek"
      />

      <header className="flex flex-col gap-4">
        <p className="text-meta text-green-dim text-xs">
          <span className="text-amber">&gt;</span> ls ./projects --verified
        </p>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="font-display text-4xl leading-[1.04] font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            <BilingualText en="Projects" id="Proyek" />
          </h1>
          <span className="text-muted font-mono text-xs tabular-nums">
            {String(projects.length).padStart(2, "0")}{" "}
            <BilingualText
              en={`archived case ${projects.length === 1 ? "study" : "studies"}`}
              id="case study terarsip"
            />
          </span>
        </div>
        <p className="text-muted max-w-[62ch] text-base leading-relaxed md:text-lg">
          <BilingualText
            en="Systems analysis, business process improvement, data analytics, and working web applications. Filter by capability or open any project for architecture notes and live demos."
            id="System analysis, business process improvement, data analytics, dan web app yang jalan. Filter berdasarkan kapabilitas atau buka proyek mana pun buat lihat detail arsitektur dan live demo."
          />
        </p>
      </header>

      <Suspense fallback={<FilterChips active="all" counts={counts} />}>
        <ProjectFilter counts={counts} />
      </Suspense>

      {projects.length === 0 ? (
        <Missing what="published projects (IN-05)" />
      ) : (
        <ProjectDepthStack>
          <ul data-project-list="" className="flex flex-col gap-6 md:gap-10">
            {projects.map((project, i) => (
              <li
                key={project.slug}
                data-caps={values[i]}
                className="md:sticky md:top-24"
                style={{ zIndex: i + 1 }}
              >
                <div
                  data-depth-card=""
                  className="bg-bg/95 border-border rounded-2xl border p-6 shadow-2xl backdrop-blur-md transition-[transform,opacity,filter] duration-150 ease-out will-change-transform sm:p-8"
                >
                  <ProjectCard
                    project={project}
                    headingLevel="h2"
                    lcp={i === 0}
                    badge={String(i + 1).padStart(2, "0")}
                  />
                </div>
              </li>
            ))}
          </ul>
        </ProjectDepthStack>
      )}
    </div>
  );
}
