"use client";

import { ArrowUpRight, CheckCircle2, Code2, ExternalLink, XIcon } from "lucide-react";
import Link from "next/link";
import { Dialog as DialogPrimitive } from "radix-ui";

import { Tag } from "@/components/ui/tag";
import { scopeLabel } from "@/lib/format";
import { ID_PROJECTS_META, ID_SCOPE_LABELS } from "@/lib/i18n/id-content";
import { useIdDict } from "@/lib/i18n/locale";
import type { ProjectView } from "@/lib/views";

const isFilled = (value: string | null | undefined): value is string =>
  !!value && value.trim().length > 0 && !value.includes("TODO(");

type ProjectDetailsDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: ProjectView;
  tags: readonly string[];
  badge?: string | null;
};

/**
 * Lazy-loaded slide-over dialog content for ProjectDetailsDrawer.
 */
function ProjectDetailsDialog({
  open,
  onOpenChange,
  project,
  tags,
  badge,
}: ProjectDetailsDialogProps) {
  const idDict = useIdDict();
  const idMeta = idDict ? ID_PROJECTS_META[project.slug] : undefined;
  const displaySummary = idMeta?.summary ?? project.summary;
  const displayProblem = idMeta?.problem ?? project.problem;
  const displayRole = idMeta?.role ?? project.role;
  const verifiedOutcomes = idMeta?.outcomes
    ? idMeta.outcomes.map((statement) => ({ statement }))
    : project.outcomes.filter((o) => isFilled(o.statement));

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="bg-bg/75 data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out fixed inset-0 z-300 backdrop-blur-sm" />
        <DialogPrimitive.Content
          data-slot="project-drawer"
          className="border-border-strong bg-panel shadow-dock data-[state=open]:animate-rise-in fixed inset-y-0 right-0 z-300 flex w-full max-w-xl flex-col overflow-y-auto border-l p-6 md:p-8"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-2">
              {badge ? (
                <p className="text-meta text-green text-[11px] font-medium tracking-wide">
                  {badge}
                </p>
              ) : null}
              <DialogPrimitive.Title className="font-display text-2xl font-semibold tracking-tight text-white">
                {project.title}
              </DialogPrimitive.Title>
              {isFilled(project.period) ? (
                <p className="text-meta text-muted text-xs">{project.period}</p>
              ) : null}
            </div>
            <DialogPrimitive.Close
              aria-label={`Close ${project.title} details`}
              className="border-border-strong text-muted hover:border-amber inline-flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors hover:text-white"
            >
              <XIcon aria-hidden="true" className="size-4" />
            </DialogPrimitive.Close>
          </div>

          <DialogPrimitive.Description className="text-muted mt-5 max-w-[60ch] text-sm leading-relaxed md:text-base">
            {isFilled(displaySummary) ? displaySummary : displayProblem}
          </DialogPrimitive.Description>

          <div className="border-border mt-6 flex flex-col gap-6 border-t pt-6">
            {isFilled(displayProblem) ? (
              <div className="flex flex-col gap-1.5">
                <h4 className="text-label text-green-dim">{idDict?.drawer.problem ?? "Problem"}</h4>
                <p className="text-muted max-w-[60ch] text-sm leading-relaxed">{displayProblem}</p>
              </div>
            ) : null}

            {isFilled(displayRole) || project.contribution !== "unset" ? (
              <div className="flex flex-col gap-1.5">
                <h4 className="text-label text-green-dim">
                  {idDict?.drawer.roleScope ?? "Role & scope"}
                </h4>
                <p className="text-sm text-white">
                  {displayRole}
                  {project.contribution !== "unset" ? (
                    <span className="text-meta text-amber ml-2 text-xs">
                      ·{" "}
                      {idDict
                        ? (ID_SCOPE_LABELS[project.contribution] ??
                          scopeLabel[project.contribution])
                        : scopeLabel[project.contribution]}
                    </span>
                  ) : null}
                </p>
              </div>
            ) : null}

            {verifiedOutcomes.length > 0 ? (
              <div className="flex flex-col gap-2.5">
                <h4 className="text-label text-green-dim">
                  {idDict?.drawer.keyOutcomes ?? "Key outcomes"}
                </h4>
                <ul className="flex flex-col gap-2.5">
                  {verifiedOutcomes.map((o) => (
                    <li
                      key={o.statement}
                      className="border-border bg-elevated/50 flex items-start gap-2.5 rounded-xl border p-3.5 text-sm leading-relaxed text-white"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="text-green mt-0.5 size-4 shrink-0"
                      />
                      <span>{o.statement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {tags.length > 0 ? (
              <div className="flex flex-col gap-2">
                <h4 className="text-label text-green-dim">
                  {idDict?.drawer.capabilities ?? "Capabilities"}
                </h4>
                <ul className="flex flex-wrap gap-1.5">
                  {tags.map((t) => (
                    <li key={t}>
                      <Tag>{t}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {project.stack.length > 0 ? (
              <div className="flex flex-col gap-2">
                <h4 className="text-label text-green-dim">
                  {idDict?.drawer.techStack ?? "Technology stack"}
                </h4>
                <ul className="flex flex-wrap gap-1.5">
                  {project.stack.map((item) => (
                    <li
                      key={item}
                      className="border-border bg-bg text-muted rounded-md border px-2.5 py-1 font-mono text-xs"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <div className="border-border mt-auto flex flex-wrap items-center gap-3 border-t pt-6">
            <Link
              href={`/projects/${project.slug}`}
              className="bg-amber text-bg inline-flex min-h-10 items-center gap-1.5 rounded-full px-5 py-2 font-mono text-xs font-medium tracking-wide uppercase transition-all hover:brightness-105"
            >
              {idDict?.drawer.readCaseStudy ?? "Read full case study"}
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </Link>
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-border-strong bg-elevated hover:border-amber inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 py-2 font-mono text-xs text-white transition-colors"
              >
                {idDict?.drawer.liveDemo ?? "Live demo"}
                <ExternalLink aria-hidden="true" className="size-3.5" />
              </a>
            ) : null}
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-border-strong text-muted hover:border-amber inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 py-2 font-mono text-xs transition-colors hover:text-white"
              >
                {idDict?.drawer.source ?? "Source"}
                <Code2 aria-hidden="true" className="size-3.5" />
              </a>
            ) : null}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

export { ProjectDetailsDialog };
