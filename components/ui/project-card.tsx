import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import Link from "next/link";

import { Missing } from "@/components/content/missing";
import { DraftBadge, Val, isFilled } from "@/components/content/val";
import { ProjectDetailsDrawer } from "@/components/projects/project-details-drawer";
import { NewProjectBadge } from "@/components/projects/project-discovery";
import { ProjectVisualCover } from "@/components/projects/project-visual-cover";
import { capabilityLabel, projectTypeLabel, scopeLabel } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { ProjectView } from "@/lib/views";

import { Tag } from "./tag";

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
  const tags = [
    projectTypeLabel[project.type] ?? project.type,
    ...project.capabilities.map((c) => capabilityLabel[c] ?? c),
  ];

  return (
    <article
      id={`project-${project.slug}`}
      className={cn(
        "bg-panel border-border shadow-pixel group relative grid overflow-hidden rounded-2xl border md:grid-cols-12",
        "ease-pixel transition-all duration-(--dur-base)",
        "hover:border-border-strong hover:shadow-pixel-hover",
      )}
    >
      <div
        className={cn(
          "bg-elevated/40 border-border relative flex overflow-hidden border-b md:col-span-6 md:min-h-[300px] md:border-b-0",
          flip ? "md:order-2 md:border-l" : "md:border-r",
        )}
      >
        <ProjectVisualCover
          project={project}
          lcp={lcp}
          interactive
          fit="contain"
          sizes="(min-width: 1200px) 580px, (min-width: 768px) 50vw, calc(100vw - 2rem)"
          className="h-full md:aspect-auto"
        />
      </div>

      <div className="flex flex-col gap-4 p-6 md:col-span-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <ul aria-label="Tags" className="flex flex-wrap gap-1.5">
              {tags.slice(0, 3).map((t) => (
                <li key={t}>
                  <Tag>{t}</Tag>
                </li>
              ))}
            </ul>
            <NewProjectBadge publishedAt={project.publishedAt} isDraft={project.isDraft} />
            <DraftBadge show={project.isDraft} />
          </div>
          {isFilled(project.period) ? (
            <span className="text-meta text-muted text-xs">{project.period}</span>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          {badge ? (
            <p className="text-meta text-green text-[11px] font-medium tracking-wide">{badge}</p>
          ) : null}
          <H className="font-display text-2xl font-semibold tracking-tight text-white">
            <Link
              href={`/projects/${project.slug}`}
              prefetch={false}
              className="hover:text-amber transition-colors duration-(--dur-fast) focus-visible:outline-none"
            >
              {project.title}
            </Link>
          </H>
        </div>

        {isFilled(project.problem) ? (
          <p className="text-muted max-w-[58ch] text-sm leading-relaxed md:text-[15px]">
            {project.problem}
          </p>
        ) : isFilled(project.summary) ? (
          <p className="text-muted max-w-[58ch] text-sm leading-relaxed md:text-[15px]">
            {project.summary}
          </p>
        ) : project.isDraft ? (
          <p className="max-w-[58ch]">
            <Val value={project.problem} what="one-line problem (IN-05)" />
          </p>
        ) : null}

        {project.outcomes.length > 0 && isFilled(project.outcomes[0]?.statement) ? (
          <p className="border-green/50 bg-elevated/50 max-w-[58ch] rounded-r-lg border-l-2 px-3.5 py-2 text-xs leading-relaxed text-white md:text-sm">
            {project.outcomes[0]!.statement}
          </p>
        ) : null}

        {isFilled(project.role) || project.contribution !== "unset" || project.isDraft ? (
          <p className="text-meta text-muted text-xs">
            {isFilled(project.role) || project.isDraft ? (
              <Val value={project.role} what="your role (IN-05)" />
            ) : null}
            {isFilled(project.role) && project.contribution !== "unset" ? " · " : null}
            {project.contribution === "unset" ? (
              project.isDraft ? (
                <Missing what="contribution scope (IN-05)" />
              ) : null
            ) : (
              <span className="text-amber">{scopeLabel[project.contribution]}</span>
            )}
          </p>
        ) : null}

        <div className="border-border mt-auto flex flex-wrap items-center gap-3 border-t pt-4">
          <ProjectDetailsDrawer project={project} tags={tags} badge={badge} />
          <Link
            href={`/projects/${project.slug}`}
            prefetch={false}
            className="text-meta text-green hover:text-amber inline-flex min-h-9 items-center gap-1 text-xs underline-offset-4 transition-colors duration-(--dur-fast) hover:underline"
          >
            Case study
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
      Live demo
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
      Source
      <Code2 aria-hidden="true" className="size-3.5" />
      <span className="sr-only"> of {title} (opens in a new tab)</span>
    </a>
  );
}

export { DemoLink, ProjectCard, RepoLink };
