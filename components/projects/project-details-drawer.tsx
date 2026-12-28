"use client";

import { SlidersHorizontal } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";

import { useIdDict } from "@/lib/i18n/locale";
import type { ProjectView } from "@/lib/views";

const LazyProjectDetailsDialog = dynamic(
  () => import("./project-details-dialog").then((m) => m.ProjectDetailsDialog),
  { ssr: false },
);

type ProjectDetailsDrawerProps = {
  project: ProjectView;
  tags: readonly string[];
  badge?: string | null;
};

/**
 * Slide-over detail drawer trigger for ProjectCard progressive disclosure (ADR 0003).
 * Lazy-loads Radix Dialog + details content on demand so the initial bundle stays slim.
 */
function ProjectDetailsDrawer({ project, tags, badge }: ProjectDetailsDrawerProps) {
  const idDict = useIdDict();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        data-project-details-trigger={project.slug}
        aria-expanded={open}
        className="border-border-strong bg-elevated/70 hover:border-amber/70 hover:text-amber ease-pixel relative z-10 inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs text-white transition-colors duration-(--dur-fast)"
      >
        <SlidersHorizontal aria-hidden="true" className="size-3.5" />
        {idDict?.spotlight.viewDetails ?? "View details"}
      </button>

      {open ? (
        <LazyProjectDetailsDialog
          open={open}
          onOpenChange={setOpen}
          project={project}
          tags={tags}
          badge={badge}
        />
      ) : null}
    </>
  );
}

export { ProjectDetailsDrawer };
