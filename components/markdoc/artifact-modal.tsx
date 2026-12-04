"use client";

import type { ReactNode } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

type ArtifactPerspective = "sa" | "dev" | "qa";

const PERSPECTIVE_META: Record<
  ArtifactPerspective,
  { label: string; badgeClass: string; borderClass: string }
> = {
  sa: {
    label: "SYSTEM ANALYST",
    badgeClass: "border-green/60 bg-green/15 text-green",
    borderClass: "border-l-green",
  },
  dev: {
    label: "DEVELOPER",
    badgeClass: "border-amber/60 bg-amber/15 text-amber",
    borderClass: "border-l-amber",
  },
  qa: {
    label: "QA ENGINEER",
    badgeClass: "border-yellow/60 bg-yellow/15 text-yellow",
    borderClass: "border-l-yellow",
  },
};

export type ArtifactModalProps = {
  title: string;
  summary: string;
  perspective?: ArtifactPerspective;
  phase?: string;
  ctaLabel?: string;
  children: ReactNode;
};

function ArtifactModal({
  title,
  summary,
  perspective = "sa",
  phase,
  ctaLabel = "Open full document",
  children,
}: ArtifactModalProps) {
  const meta = PERSPECTIVE_META[perspective] ?? PERSPECTIVE_META.sa;

  return (
    <div className="my-4">
      <Dialog>
        <DialogTrigger asChild>
          <button
            type="button"
            className={cn(
              "group bg-panel border-green-dim/70 hover:border-amber shadow-pixel flex w-full cursor-pointer flex-col gap-2.5 border border-l-4 p-4 text-left transition-colors duration-(--dur-fast)",
              meta.borderClass,
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase",
                    meta.badgeClass,
                  )}
                >
                  {meta.label}
                </span>
                {phase ? (
                  <span className="border-green-dim/50 bg-bg/70 text-muted border px-2 py-0.5 font-mono text-[10px]">
                    {phase}
                  </span>
                ) : null}
              </div>

              <span className="border-green/60 bg-green/10 text-green group-hover:border-amber group-hover:bg-amber/15 group-hover:text-amber inline-flex items-center gap-2 border px-2.5 py-1 font-mono text-[11px] font-semibold">
                <span aria-hidden="true" className="relative flex size-2 shrink-0">
                  <span className="bg-amber absolute inline-flex h-full w-full animate-ping opacity-75 motion-reduce:animate-none" />
                  <span className="bg-amber relative inline-flex size-2" />
                </span>
                <span>{`[ ${ctaLabel} ↗ ]`}</span>
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-h3 group-hover:text-amber text-white">{title}</span>
              <span className="text-muted text-sm leading-relaxed">{summary}</span>
            </div>
          </button>
        </DialogTrigger>

        <DialogContent closeLabel={`Close ${title}`} className="max-w-4xl p-0">
          <div className="bg-bg border-green-dim sticky top-0 z-10 flex flex-col gap-1.5 border-b-2 px-6 py-4 pr-14">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  "border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase",
                  meta.badgeClass,
                )}
              >
                {meta.label}
              </span>
              {phase ? (
                <span className="border-green-dim/50 bg-panel text-muted border px-2 py-0.5 font-mono text-[10px]">
                  {phase}
                </span>
              ) : null}
            </div>
            <DialogTitle className="pr-0 font-sans text-base font-semibold tracking-normal text-white normal-case">
              {title}
            </DialogTitle>
            <DialogDescription className="mt-0 text-xs">{summary}</DialogDescription>
          </div>

          <div className="case-body px-6 py-5 text-sm leading-relaxed">{children}</div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export { ArtifactModal };
