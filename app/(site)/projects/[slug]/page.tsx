import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { DraftBadge, Val, isFilled } from "@/components/content/val";
import { BilingualSlot, BilingualText } from "@/components/i18n/bilingual";
import { SubpageBackBar } from "@/components/layout/subpage-nav";
import { MarkdocContent } from "@/components/markdoc/markdoc-content";
import { ZoomableFigure } from "@/components/markdoc/zoomable-figure";
import { PageDepthBackdrop } from "@/components/motion/page-depth-backdrop";
import {
  AnnotatedArtifactSplit,
  type ArtifactCallout,
} from "@/components/projects/annotated-artifact-split";
import { CaseStudySnapshot } from "@/components/projects/case-study-snapshot";
import { ProjectVisualCover } from "@/components/projects/project-visual-cover";
import { JsonLd } from "@/components/seo/json-ld";
import { DemoWarmup } from "@/components/ui/demo-link";
import { DemoLink, RepoLink } from "@/components/ui/project-card";
import { capabilityLabel, projectTypeLabel } from "@/lib/format";
import { getIdCaseStudyBody } from "@/lib/i18n/case-study-id";
import { ID_CAPABILITY_LABELS, ID_PROJECTS_META, ID_TYPE_LABELS } from "@/lib/i18n/id-content";
import { nodeFromJson } from "@/lib/markdoc";
import { caseStudyJsonLd, pageMetadata } from "@/lib/seo";
import { getCaseStudy, getProjectSlugs } from "@/lib/site-data";

export async function generateStaticParams() {
  const slugs = await getProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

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
  const [study, idBody] = await Promise.all([getCaseStudy(slug), getIdCaseStudyBody(slug)]);
  if (!study) notFound();
  const { project, headings, prev, next, related } = study;
  const idMeta = ID_PROJECTS_META[project.slug];
  const typeText = projectTypeLabel[project.type] ?? project.type;
  const typeTextId = ID_TYPE_LABELS[project.type] ?? typeText;
  const capabilityTexts = project.capabilities.map((c) => capabilityLabel[c] ?? c);
  const capabilityTextsId = project.capabilities.map(
    (c) => ID_CAPABILITY_LABELS[c] ?? capabilityLabel[c] ?? c,
  );

  const galleryCallouts: ArtifactCallout[] = project.gallery
    .filter((g): g is typeof g & { image: string } => Boolean(g.image))
    .map((g, idx) => ({
      id: `gallery-${idx + 1}`,
      label: g.alt || `Artifact ${idx + 1}`,
      detail: g.caption || g.alt || "Verified project artifact.",
      visual: <ZoomableFigure src={g.image} alt={g.alt} caption={g.caption || undefined} />,
    }));

  return (
    <article className="mx-auto flex w-full max-w-[1160px] flex-col gap-12 overflow-x-clip px-5 pt-24 pb-28 md:px-8 md:pt-28">
      <PageDepthBackdrop />
      <JsonLd data={project.isDraft ? null : caseStudyJsonLd(project)} />

      <SubpageBackBar
        backHref="/projects"
        backSrPrefix="< "
        backLabel="Back to index"
        backLabelId="Kembali ke daftar"
        showHome
        parentHref="/projects"
        parentLabel="Projects"
        parentLabelId="Proyek"
        current={project.title}
      />

      {/* Editorial Header */}
      <header className="border-border/70 grid gap-8 border-b pb-10 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="flex flex-col gap-4 lg:col-span-8">
          <div className="flex flex-wrap items-center gap-3">
            <span aria-hidden="true" className="bg-green/60 h-px w-8" />
            <span className="text-label text-green text-xs">
              <BilingualText en={typeText} id={typeTextId} />
            </span>
            <DraftBadge show={project.isDraft} />
          </div>

          <h1 className="font-display text-3xl leading-[1.04] font-bold tracking-tight text-white sm:text-5xl">
            {project.title}
          </h1>

          {isFilled(project.summary) ? (
            <p className="text-muted max-w-[62ch] text-base leading-relaxed md:text-lg">
              <BilingualText en={project.summary} id={idMeta?.summary ?? project.summary} />
            </p>
          ) : project.isDraft ? (
            <p className="text-muted max-w-[62ch] text-base leading-relaxed md:text-lg">
              <Val value={project.summary} what="one-line summary (IN-05)" />
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-4 lg:col-span-4 lg:items-end lg:text-right">
          {capabilityTexts.length > 0 ? (
            <p className="text-meta text-muted font-mono text-xs leading-relaxed">
              <BilingualText en={capabilityTexts.join(" · ")} id={capabilityTextsId.join(" · ")} />
            </p>
          ) : null}
          {project.demoUrl || project.repoUrl ? (
            <div className="flex flex-wrap items-center gap-3 lg:justify-end">
              {project.demoUrl ? (
                <>
                  <DemoWarmup href={project.demoUrl} />
                  <DemoLink
                    href={project.demoUrl}
                    title={project.title}
                    className="bg-amber text-bg hover:text-bg rounded-full px-4 py-1.5 font-mono text-xs font-medium no-underline hover:no-underline hover:brightness-105"
                  />
                </>
              ) : null}
              {project.repoUrl ? (
                <RepoLink
                  href={project.repoUrl}
                  title={project.title}
                  className="border-border-strong bg-bg/70 hover:border-amber/60 rounded-full border px-4 py-1.5 font-mono text-xs text-white no-underline backdrop-blur-md hover:no-underline"
                />
              ) : null}
            </div>
          ) : null}
        </div>
      </header>

      {/* Cover Showcase */}
      <figure className="border-border/70 bg-panel/40 overflow-hidden rounded-2xl border">
        <ProjectVisualCover
          project={project}
          lcp
          sizes="(min-width: 1160px) 1096px, calc(100vw - 2.5rem)"
        />
        {project.thumbnail && isFilled(project.thumbnailAlt) ? (
          <figcaption className="border-border/60 text-meta text-muted border-t px-5 py-3 text-xs leading-relaxed">
            {project.thumbnailAlt}
          </figcaption>
        ) : null}
      </figure>

      {/* Main Reading Column + Lightweight TOC */}
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="flex min-w-0 flex-col gap-12 lg:col-span-9">
          <CaseStudySnapshot project={project} />

          <div className="case-body">
            {idBody ? (
              <BilingualSlot
                en={<MarkdocContent node={nodeFromJson(study.bodyAst)} />}
                id={<MarkdocContent node={idBody.node} />}
              />
            ) : (
              <MarkdocContent node={nodeFromJson(study.bodyAst)} />
            )}
          </div>
        </div>

        {headings.length > 0 ? (
          <aside className="hidden lg:col-span-3 lg:block">
            <nav
              aria-label="On this page"
              data-toc=""
              className="border-border/60 sticky top-[calc(var(--nav-height)+2rem)] border-l pl-5"
            >
              <p className="text-label text-green mb-4 text-[11px] tracking-[0.18em] uppercase">
                <BilingualText en="On this page" id="Di halaman ini" />
              </p>
              <BilingualSlot
                en={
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
                }
                id={
                  <ol className="flex flex-col gap-2.5">
                    {(idBody?.headings.length ? idBody.headings : headings).map((h) => (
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
                }
              />
            </nav>
          </aside>
        ) : null}
      </div>

      {/* Annotated Artifacts (Gallery + Callouts) */}
      {galleryCallouts.length > 0 ? (
        <section
          aria-labelledby="gallery-title"
          className="border-border/70 flex flex-col gap-6 border-t pt-10"
        >
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="bg-green/60 h-px w-6" />
            <h2 id="gallery-title" className="font-display text-2xl font-semibold text-white">
              <BilingualText en="Visual Artifacts" id="Visual Artifacts" />
            </h2>
          </div>
          <AnnotatedArtifactSplit items={galleryCallouts} />
        </section>
      ) : null}

      {/* Related Projects */}
      {related.length > 0 ? (
        <section
          aria-labelledby="related-projects-title"
          className="border-border/70 flex flex-col gap-5 border-t pt-10"
        >
          <h2
            id="related-projects-title"
            className="text-label text-green text-xs tracking-[0.18em] uppercase"
          >
            <BilingualText en="Related case studies" id="Case study terkait" />
          </h2>
          <ul className="divide-border/60 border-border/60 grid divide-y border-y sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            {related.map((item) => {
              const relId = ID_PROJECTS_META[item.slug];
              return (
                <li key={item.slug}>
                  <Link
                    href={`/projects/${item.slug}`}
                    className="hover:bg-panel/40 group flex h-full flex-col gap-2 p-6 transition-colors duration-(--dur-fast)"
                  >
                    <span className="text-meta text-green-dim text-[11px]">
                      <BilingualText
                        en={projectTypeLabel[item.type] ?? item.type}
                        id={ID_TYPE_LABELS[item.type] ?? projectTypeLabel[item.type] ?? item.type}
                      />
                    </span>
                    <span className="font-display group-hover:text-amber text-lg font-semibold text-white transition-colors">
                      {item.title}
                    </span>
                    {isFilled(item.summary) ? (
                      <p className="text-muted line-clamp-2 text-xs leading-relaxed">
                        <BilingualText en={item.summary} id={relId?.summary ?? item.summary} />
                      </p>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      {/* Next / Previous */}
      <nav
        aria-label="More projects"
        className="border-border/70 grid gap-6 border-t pt-10 sm:grid-cols-2"
      >
        {prev ? (
          <Link
            href={`/projects/${prev.slug}`}
            rel="prev"
            className="group flex flex-col gap-2 py-2 transition-colors"
          >
            <span className="text-meta text-muted group-hover:text-green inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase transition-colors">
              <ArrowLeft aria-hidden="true" className="size-3.5" />
              <BilingualText en="Previous project" id="Proyek sebelumnya" />
            </span>
            <span className="font-display group-hover:text-amber text-xl font-semibold text-white transition-colors sm:text-2xl">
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
            className="group flex flex-col gap-2 py-2 transition-colors sm:items-end sm:text-right"
          >
            <span className="text-meta text-green group-hover:text-amber inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase transition-colors">
              <BilingualText en="Next project" id="Proyek berikutnya" />
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </span>
            <span className="font-display group-hover:text-amber text-xl font-semibold text-white transition-colors sm:text-2xl">
              {next.title}
            </span>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
