import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import Link from "next/link";

import { Missing } from "@/components/content/missing";
import { DraftBadge, Val, isFilled } from "@/components/content/val";
import { BilingualText } from "@/components/i18n/bilingual";
import { ProjectDetailsDrawer } from "@/components/projects/project-details-drawer";
import { NewProjectBadge } from "@/components/projects/project-discovery";
import { ProjectVisualCover } from "@/components/projects/project-visual-cover";
import { capabilityLabel, projectTypeLabel, scopeLabel } from "@/lib/format";
import {
  ID_CAPABILITY_LABELS,
  ID_PROJECTS_META,
  ID_SCOPE_LABELS,
  ID_TYPE_LABELS,
} from "@/lib/i18n/id-content";
import { cn } from "@/lib/utils";
import type { ProjectView } from "@/lib/views";

type ProjectCardProps = {
  project: ProjectView;
  /** Zig-zag: put the thumbnail on the right on desktop. */
  flip?: boolean;
  headingLevel?: "h3" | "h2";
  /** First card above the fold: its thumbnail is the LCP image, so fetch it early and high. */
  lcp?: boolean;
  /** Optional concise eyebrow label shown on pinned featured cards. */
  badge?: string | null;
};

// Scannable split project card with progressive disclosure drawer (ADR 0003).
// Shows visual preview, key metadata, problem statement, top standout outcome,
// and actions; full outcomes, stack, and summary open inside ProjectDetailsDrawer.
function ProjectCard({
  project,
  flip = false,
  headingLevel: H = "h3",
  lcp = false,
  badge = null,
}: ProjectCardProps) {
  const idMeta = ID_PROJECTS_META[project.slug];
  const tags = [
    projectTypeLabel[project.type] ?? project.type,
    ...project.capabilities.map((c) => capabilityLabel[c] ?? c),
  ];
  const tagsId = [
    ID_TYPE_LABELS[project.type] ?? projectTypeLabel[project.type] ?? project.type,
    ...project.capabilities.map((c) => ID_CAPABILITY_LABELS[c] ?? capabilityLabel[c] ?? c),
  ];

  return (
    <article
      id={`project-${project.slug}`}
      className="group relative grid items-start gap-7 md:grid-cols-12 md:gap-10"
    >
      <div
        className={cn(
          "bg-panel/60 border-border group-hover:border-border-strong ease-pixel relative flex overflow-hidden rounded-2xl border transition-colors duration-(--dur-base) md:col-span-5 md:min-h-[240px]",
          flip && "md:order-2",
        )}
      >
        <ProjectVisualCover
          project={project}
          lcp={lcp}
          interactive
          fit="contain"
          sizes="(min-width: 1200px) 460px, (min-width: 768px) 42vw, calc(100vw - 2.5rem)"
          className="h-full md:aspect-auto"
        />
      </div>

      <div className="flex min-w-0 flex-col gap-4 md:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2.5">
            {badge ? (
              <span className="text-amber font-mono text-xs font-medium tabular-nums">{badge}</span>
            ) : null}
            <ul
              aria-label="Tags"
              className="text-meta text-muted flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px]"
            >
              {tags.slice(0, 3).map((t, idx) => (
                <li key={t} className="inline-flex items-center gap-2.5">
                  {idx > 0 || badge ? (
                    <span aria-hidden="true" className="text-border-strong">
                      /
                    </span>
                  ) : null}
                  <span>
                    <BilingualText en={t} id={tagsId[idx] ?? t} />
                  </span>
                </li>
              ))}
            </ul>
            <NewProjectBadge publishedAt={project.publishedAt} isDraft={project.isDraft} />
            <DraftBadge show={project.isDraft} />
          </div>
          {isFilled(project.period) ? (
            <span className="text-meta text-muted text-xs tabular-nums">{project.period}</span>
          ) : null}
        </div>

        <H className="font-display text-2xl leading-tight font-semibold tracking-tight text-white md:text-3xl">
          <Link
            href={`/projects/${project.slug}`}
            prefetch={false}
            className="hover:text-amber transition-colors duration-(--dur-fast) focus-visible:outline-none"
          >
            {project.title}
          </Link>
        </H>

        {isFilled(project.problem) ? (
          <p className="text-muted max-w-[60ch] text-sm leading-relaxed md:text-[15px]">
            <BilingualText en={project.problem} id={idMeta?.problem ?? project.problem} />
          </p>
        ) : isFilled(project.summary) ? (
          <p className="text-muted max-w-[60ch] text-sm leading-relaxed md:text-[15px]">
            <BilingualText en={project.summary} id={idMeta?.summary ?? project.summary} />
          </p>
        ) : project.isDraft ? (
          <p className="max-w-[60ch]">
            <Val value={project.problem} what="one-line problem (IN-05)" />
          </p>
        ) : null}

        {project.outcomes.length > 0 && isFilled(project.outcomes[0]?.statement) ? (
          <p className="border-green/60 max-w-[60ch] border-l-2 py-0.5 pl-3.5 text-xs leading-relaxed text-white/95 md:text-sm">
            <BilingualText
              en={project.outcomes[0]!.statement}
              id={idMeta?.outcomes?.[0] ?? project.outcomes[0]!.statement}
            />
          </p>
        ) : null}

        {isFilled(project.role) || project.contribution !== "unset" || project.isDraft ? (
          <p className="text-meta text-muted text-xs">
            {isFilled(project.role) ? (
              <BilingualText en={project.role} id={idMeta?.role ?? project.role} />
            ) : project.isDraft ? (
              <Val value={project.role} what="your role (IN-05)" />
            ) : null}
            {isFilled(project.role) && project.contribution !== "unset" ? " · " : null}
            {project.contribution === "unset" ? (
              project.isDraft ? (
                <Missing what="contribution scope (IN-05)" />
              ) : null
            ) : (
              <span className="text-amber">
                <BilingualText
                  en={scopeLabel[project.contribution]}
                  id={ID_SCOPE_LABELS[project.contribution] ?? scopeLabel[project.contribution]}
                />
              </span>
            )}
          </p>
        ) : null}

        <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-2 pt-2">
          <ProjectDetailsDrawer project={project} tags={tags} badge={badge} />
          <Link
            href={`/projects/${project.slug}`}
            prefetch={false}
            className="text-meta text-green hover:text-amber inline-flex min-h-9 items-center gap-1 text-xs underline-offset-4 transition-colors duration-(--dur-fast) hover:underline"
          >
            <BilingualText en="Case study" id="Studi kasus" />
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </Link>
          {project.demoUrl ? <DemoLink href={project.demoUrl} title={project.title} /> : null}
          {project.repoUrl ? <RepoLink href={project.repoUrl} title={project.title} /> : null}
        </div>
      </div>
    </article>
  );
}

/** "Live demo" link to the running app, in a new tab. */
function DemoLink({ href, title, className }: { href: string; title: string; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-demo-link=""
      className={cn(
        "text-amber hover:text-yellow inline-flex min-h-9 items-center gap-1 font-mono text-xs underline-offset-4 transition-colors duration-(--dur-fast) hover:underline",
        className,
      )}
    >
      <BilingualText en="Live demo" id="Demo langsung" />
      <ExternalLink aria-hidden="true" className="size-3.5" />
      <span className="sr-only"> of {title} (opens in a new tab)</span>
    </a>
  );
}

/** "Source" link to the public repository, in a new tab. */
function RepoLink({ href, title, className }: { href: string; title: string; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-repo-link=""
      className={cn(
        "text-muted inline-flex min-h-9 items-center gap-1 font-mono text-xs underline-offset-4 transition-colors duration-(--dur-fast) hover:text-white hover:underline",
        className,
      )}
    >
      <BilingualText en="Source" id="Kode sumber" />
      <Code2 aria-hidden="true" className="size-3.5" />
      <span className="sr-only"> of {title} (opens in a new tab)</span>
    </a>
  );
}

export { DemoLink, ProjectCard, RepoLink };
