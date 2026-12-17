import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { DraftBadge, Val, isFilled } from "@/components/content/val";
import { SubpageBackBar } from "@/components/layout/subpage-nav";
import { MarkdocContent } from "@/components/markdoc/markdoc-content";
import { ZoomableFigure } from "@/components/markdoc/zoomable-figure";
import { CaseStudySnapshot } from "@/components/projects/case-study-snapshot";
import { ProjectVisualCover } from "@/components/projects/project-visual-cover";
import { JsonLd } from "@/components/seo/json-ld";
import { DemoWarmup } from "@/components/ui/demo-link";
import { DemoLink, RepoLink } from "@/components/ui/project-card";
import { Tag } from "@/components/ui/tag";
import { capabilityLabel, projectTypeLabel } from "@/lib/format";
import { nodeFromJson } from "@/lib/markdoc";
import { caseStudyJsonLd, pageMetadata } from "@/lib/seo";
import { getCaseStudy, getProjectSlugs } from "@/lib/site-data";

// FR-PD-01: generated statically from the content files.
export async function generateStaticParams() {
  const slugs = await getProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

// FR-PD-04: per-page title, description, canonical URL (OG image in Phase 7).
export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = await getCaseStudy(slug);
  if (!study) return { title: "Project not found" };
  const { project } = study;
  return pageMetadata({
    title: project.title,
    description: isFilled(project.summary) ? project.summary : undefined,
    path: `/projects/${slug}`,
    type: "article",
    noindex: project.isDraft,
  });
}

// Case study (PRD section 3 template): snapshot, Markdoc body with sticky TOC on
// desktop (FR-PD-02), diagram lightbox (FR-PD-03), prev/next, back to projects.
// Next.js 16 Cache Components: dynamic `params` access is wrapped in <Suspense>
// so unprerendered / dev-mode navigations stream cleanly without blocking shell errors.
export default function CaseStudyPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense
      fallback={
        <div
          aria-busy="true"
          className="text-meta text-muted mx-auto max-w-[1160px] px-5 pt-24 pb-28 md:px-8 md:pt-28"
        >
          Loading case study...
        </div>
      }
    >
      <CaseStudyContent params={params} />
    </Suspense>
  );
}

async function CaseStudyContent({ params }: { params: PageProps<"/projects/[slug]">["params"] }) {
  const { slug } = await params;
  const study = await getCaseStudy(slug);
  if (!study) notFound();
  const { project, headings, prev, next, related } = study;
  const tags = [
    projectTypeLabel[project.type] ?? project.type,
    ...project.capabilities.map((c) => capabilityLabel[c] ?? c),
  ];

  return (
    <article className="mx-auto flex max-w-[1160px] flex-col gap-10 px-5 pt-24 pb-28 md:px-8 md:pt-28">
      <JsonLd data={project.isDraft ? null : caseStudyJsonLd(project)} />
      <SubpageBackBar
        backHref="/projects"
        backSrPrefix="< "
        backLabel="Back to projects"
        showHome
        parentHref="/projects"
        parentLabel="Projects"
        current={project.title}
      />

      <header className="flex flex-col gap-5 pb-2">
        <div className="flex flex-wrap items-center gap-2">
          <ul aria-label="Tags" className="flex flex-wrap gap-2">
            {tags.map((t) => (
              <li key={t}>
                <Tag>{t}</Tag>
              </li>
            ))}
          </ul>
          <DraftBadge show={project.isDraft} />
        </div>
        <h1 className="font-display max-w-[24ch] text-3xl leading-[1.06] font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
          {project.title}
        </h1>
        {isFilled(project.summary) ? (
          <p className="text-muted max-w-[62ch] text-base leading-relaxed md:text-lg">
            {project.summary}
          </p>
        ) : project.isDraft ? (
          <p className="text-muted max-w-[62ch] text-base leading-relaxed md:text-lg">
            <Val value={project.summary} what="one-line summary (IN-05)" />
          </p>
        ) : null}
        {project.demoUrl || project.repoUrl ? (
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.demoUrl ? (
              <>
                <DemoWarmup href={project.demoUrl} />
                <DemoLink
                  href={project.demoUrl}
                  title={project.title}
                  className="bg-amber text-bg hover:text-bg rounded-full px-4 py-1.5 font-medium no-underline hover:no-underline hover:brightness-105"
                />
              </>
            ) : null}
            {project.repoUrl ? (
              <RepoLink
                href={project.repoUrl}
                title={project.title}
                className="border-border-strong bg-panel hover:border-amber/60 rounded-full border px-4 py-1.5 text-white no-underline hover:no-underline"
              />
            ) : null}
          </div>
        ) : null}
      </header>

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="flex min-w-0 flex-col gap-12 lg:col-span-8">
          <figure className="border-border bg-panel/60 overflow-hidden rounded-2xl border">
            <ProjectVisualCover
              project={project}
              lcp
              sizes="(min-width: 1024px) 740px, calc(100vw - 2.5rem)"
            />
            {project.thumbnail && isFilled(project.thumbnailAlt) ? (
              <figcaption className="border-border text-meta text-muted border-t px-5 py-3 text-xs leading-relaxed">
                {project.thumbnailAlt}
              </figcaption>
            ) : null}
          </figure>

          <CaseStudySnapshot project={project} />

          <div className="case-body">
            <MarkdocContent node={nodeFromJson(study.bodyAst)} />
          </div>

          {project.gallery.length > 0 ? (
            <section
              aria-labelledby="gallery-title"
              className="border-border flex flex-col gap-6 border-t pt-10"
            >
              <h2 id="gallery-title" className="font-display text-2xl font-semibold text-white">
                Gallery
              </h2>
              {project.gallery.map((g) =>
                g.image ? (
                  <ZoomableFigure
                    key={g.image}
                    src={g.image}
                    alt={g.alt}
                    caption={g.caption || undefined}
                  />
                ) : null,
              )}
            </section>
          ) : null}

          {related.length > 0 ? (
            <section
              aria-labelledby="related-projects-title"
              className="border-border flex flex-col gap-5 border-t pt-10"
            >
              <h2 id="related-projects-title" className="text-label text-green">
                Related projects
              </h2>
              <ul className="grid gap-4 sm:grid-cols-2">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/projects/${item.slug}`}
                      className="bg-panel/50 border-border hover:border-amber/60 ease-pixel flex h-full flex-col gap-2 rounded-xl border p-5 transition-colors duration-(--dur-fast)"
                    >
                      <span className="text-meta text-green-dim text-[11px]">
                        {projectTypeLabel[item.type] ?? item.type}
                      </span>
                      <span className="font-display text-lg font-semibold text-white">
                        {item.title}
                      </span>
                      {isFilled(item.summary) ? (
                        <p className="text-muted line-clamp-2 text-xs leading-relaxed">
                          {item.summary}
                        </p>
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <nav
            aria-label="More projects"
            className="border-border grid gap-4 border-t pt-10 sm:grid-cols-2"
          >
            {prev ? (
              <Link
                href={`/projects/${prev.slug}`}
                rel="prev"
                className="border-border bg-panel/40 hover:border-amber/60 ease-pixel flex flex-col gap-1.5 rounded-xl border p-5 transition-colors duration-(--dur-fast)"
              >
                <span className="text-meta text-green-dim text-xs">{"< previous"}</span>
                <span className="font-display text-base font-semibold text-white">
                  {prev.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={`/projects/${next.slug}`}
                rel="next"
                className="border-border bg-panel/40 hover:border-amber/60 ease-pixel flex flex-col gap-1.5 rounded-xl border p-5 transition-colors duration-(--dur-fast) sm:text-right"
              >
                <span className="text-meta text-green-dim text-xs">{"next >"}</span>
                <span className="font-display text-base font-semibold text-white">
                  {next.title}
                </span>
              </Link>
            ) : null}
          </nav>
        </div>

        {headings.length > 0 ? (
          <aside className="hidden lg:col-span-4 lg:block">
            <nav
              aria-label="On this page"
              data-toc=""
              className="border-border sticky top-[calc(var(--nav-height)+2rem)] border-l pl-6"
            >
              <p className="text-label text-green mb-4 text-xs">Contents</p>
              <ol className="flex flex-col gap-2.5">
                {headings.map((h) => (
                  <li key={h.id} className={h.level === 3 ? "pl-3" : undefined}>
                    <a
                      href={`#${h.id}`}
                      className="text-muted hover:text-amber block font-mono text-xs leading-snug transition-colors duration-(--dur-fast)"
                    >
                      {h.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
        ) : null}
      </div>
    </article>
  );
}
