"use client";

import type { ReactNode } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

type ArtifactModalDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  summary: string;
  badgeLabel: string;
  badgeClass: string;
  phase?: string;
  children: ReactNode;
};

function ArtifactModalDialog({
  open,
  onOpenChange,
  title,
  summary,
  badgeLabel,
  badgeClass,
  phase,
  children,
}: ArtifactModalDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent closeLabel={`Close ${title}`} className="max-w-4xl p-0">
        <div className="bg-bg border-green-dim sticky top-0 z-10 flex flex-col gap-1.5 border-b-2 px-6 py-4 pr-14">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase",
                badgeClass,
              )}
            >
              {badgeLabel}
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
  );
}

export { ArtifactModalDialog };
