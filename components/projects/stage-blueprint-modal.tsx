"use client";

import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  XIcon,
} from "lucide-react";
import Link from "next/link";
import { Dialog as DialogPrimitive } from "radix-ui";
import { useState } from "react";

import type { MonolithNode } from "@/components/projects/monolith-stage";
import {
  STAGE_BLUEPRINT_DETAILS,
  type StageBlueprintDetail,
} from "@/components/projects/stage-blueprint-data";
import { useIdDict } from "@/lib/i18n/locale";
import { cn } from "@/lib/utils";

type StageBlueprintModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  nodes: readonly MonolithNode[];
  activeIndex: number;
  onSelectIndex: (idx: number) => void;
  projectTitle?: string;
  caseStudyHref?: string;
};

function InteractiveBlueprint({
  detail,
  blueprintLabel,
  clickNodeLabel,
}: {
  detail: StageBlueprintDetail | undefined;
  blueprintLabel: string;
  clickNodeLabel: string;
}) {
  const steps = detail?.blueprint ?? [];
  const [focusedStepId, setFocusedStepId] = useState<string>(steps[0]?.id ?? "");
  const focused = steps.find((s) => s.id === focusedStepId) ?? steps[0];
  const visual = detail?.visual ?? "schema";

  return (
    <div className="border-border bg-bg/90 flex flex-col gap-5 rounded-xl border p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-widest uppercase">
        <span className="text-green-dim inline-flex items-center gap-1.5">
          <Layers aria-hidden="true" className="size-3" />
          {blueprintLabel} &middot; {visual}
        </span>
        {steps.length > 0 ? <span className="text-muted">{clickNodeLabel}</span> : null}
      </div>

      {/* Animated metric/comparison bars for discovery or qa */}
      {detail?.bars && detail.bars.length > 0 ? (
        <div className="flex flex-col gap-3">
          {detail.bars.map((bar, i) => (
            <div key={bar.label} className="flex flex-col gap-1">
              <div className="flex items-baseline justify-between gap-2 font-mono text-xs">
                <span className={bar.accent ? "font-medium text-white" : "text-muted"}>
                  {bar.label}
                </span>
                <span
                  className={cn(
                    "tabular-nums",
                    bar.accent ? "text-amber font-semibold" : "text-muted",
                  )}
                >
                  {bar.value}
                </span>
              </div>
              <div className="bg-elevated relative h-2 w-full overflow-hidden rounded-full">
                <div
                  className={cn(
                    "stage-bar-grow h-full origin-left rounded-full",
                    bar.accent ? "bg-green" : "bg-green-dim/75",
                  )}
                  style={{
                    width: `${Math.max(4, Math.min(100, bar.pct))}%`,
                    animationDelay: `${i * 90}ms`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {/* Visual layout by stage kind */}
      {steps.length > 0 && visual === "qa" ? (
        <ul className="border-border divide-border flex flex-col divide-y rounded-lg border font-mono text-xs">
          {steps.map((step, i) => {
            const isActive = focused?.id === step.id;
            return (
              <li key={step.id}>
                <button
                  type="button"
                  onClick={() => setFocusedStepId(step.id)}
                  aria-pressed={isActive}
                  className={cn(
                    "ease-pixel animate-fade-in flex w-full cursor-pointer items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors duration-200",
                    isActive ? "bg-panel text-white" : "text-muted hover:bg-panel/60",
                  )}
                  style={{ animationDelay: `${i * 75}ms` }}
                >
                  <span className="inline-flex min-w-0 items-center gap-2.5">
                    <CheckCircle2 aria-hidden="true" className="text-green size-3.5 shrink-0" />
                    <span className="truncate">{step.label}</span>
                  </span>
                  {step.value ? (
                    <span className="text-amber shrink-0 text-[11px] tabular-nums">
                      {step.value}
                    </span>
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : steps.length > 0 && visual === "build" ? (
        <div className="relative flex flex-col gap-2 pl-5">
          {/* Vertical energy spine */}
          <div
            aria-hidden="true"
            className="bg-border-strong absolute top-2 bottom-2 left-1.5 w-px overflow-hidden"
          >
            <div className="bg-green h-1/2 w-full animate-pulse motion-reduce:animate-none" />
          </div>
          {steps.map((step, i) => {
            const isActive = focused?.id === step.id;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setFocusedStepId(step.id)}
                aria-pressed={isActive}
                className={cn(
                  "ease-pixel animate-fade-in relative flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-all duration-200",
                  isActive
                    ? "border-green/70 bg-panel text-white shadow-[0_0_20px_-10px_rgb(44,255,86,0.45)]"
                    : "border-border bg-panel/45 text-muted hover:border-border-strong hover:text-white",
                )}
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-1/2 -left-[18px] size-2 -translate-y-1/2 rounded-full",
                    isActive ? "bg-amber" : "bg-green-dim",
                  )}
                />
                <span className="font-mono text-xs font-medium">{step.label}</span>
                {step.value ? (
                  <span className="text-muted shrink-0 font-mono text-[11px]">{step.value}</span>
                ) : null}
              </button>
            );
          })}
        </div>
      ) : steps.length > 0 ? (
        /* Flow graph for schema, discovery, deploy */
        <div className="flex flex-wrap items-center gap-2">
          {steps.map((step, i) => {
            const isActive = focused?.id === step.id;
            return (
              <div key={step.id} className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFocusedStepId(step.id)}
                  aria-pressed={isActive}
                  className={cn(
                    "ease-pixel animate-fade-in inline-flex cursor-pointer flex-col items-start rounded-lg border px-3 py-2 text-left transition-all duration-200",
                    isActive
                      ? "border-amber bg-panel text-white"
                      : "border-border-strong bg-panel/45 text-muted hover:border-green/60 hover:text-white",
                  )}
                  style={{ animationDelay: `${i * 65}ms` }}
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "size-1.5 rounded-full",
                        isActive ? "bg-amber animate-ping motion-reduce:animate-none" : "bg-green",
                      )}
                    />
                    {step.label}
                  </span>
                  {step.value ? (
                    <span className="text-muted mt-0.5 font-mono text-[10px]">{step.value}</span>
                  ) : null}
                </button>
                {i < steps.length - 1 ? (
                  <ArrowRight aria-hidden="true" className="text-green-dim size-3.5 shrink-0" />
                ) : null}
              </div>
            );
          })}
        </div>
      ) : null}

      {/* Selected node live readout */}
      {focused ? (
        <div className="border-green/60 bg-panel/70 animate-fade-in border-l-2 py-2 pr-3 pl-3.5">
          <p className="font-mono text-[11px] font-medium text-white">
            {focused.label}
            {focused.value ? <span className="text-amber ml-2">{focused.value}</span> : null}
          </p>
          <p className="text-muted mt-1 text-xs leading-relaxed">{focused.detail}</p>
        </div>
      ) : null}
    </div>
  );
}

/**
 * Interactive stage inspector modal opened when clicking a monolith tower in Arch.Stage.
 * Renders only verified project work, decisions, and evidence.
 */
function StageBlueprintModal({
  open,
  onOpenChange,
  nodes,
  activeIndex,
  onSelectIndex,
  projectTitle,
  caseStudyHref,
}: StageBlueprintModalProps) {
  const idDict = useIdDict();
  const node = nodes[activeIndex] ?? nodes[0];
  if (!node) return null;

  const detail = STAGE_BLUEPRINT_DETAILS[node.id];
  const total = nodes.length;
  const goPrev = () => onSelectIndex((activeIndex - 1 + total) % total);
  const goNext = () => onSelectIndex((activeIndex + 1) % total);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="bg-bg/85 data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out fixed inset-0 z-300 backdrop-blur-md" />
        <DialogPrimitive.Content
          data-stage-blueprint-modal=""
          className="fixed inset-0 z-300 flex items-center justify-center p-4 sm:p-6"
        >
          <div className="border-border-strong bg-panel shadow-pixel-hover animate-rise-in flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border">
            {/* Header */}
            <div className="border-border flex items-start justify-between gap-4 border-b px-5 py-4 sm:px-7 sm:py-5">
              <div className="flex min-w-0 flex-col gap-1">
                <p className="text-green-dim font-mono text-[11px] tracking-widest uppercase">
                  Arch.Stage &middot; {node.step} / {String(total).padStart(2, "0")}
                  {projectTitle ? ` — ${projectTitle}` : ""}
                </p>
                <DialogPrimitive.Title className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  {node.label}
                </DialogPrimitive.Title>
                <DialogPrimitive.Description className="text-muted text-xs sm:text-sm">
                  {node.sub} &middot; {node.artifact}
                </DialogPrimitive.Description>
              </div>
              <DialogPrimitive.Close
                aria-label={idDict?.stageModal.close ?? "Close stage blueprint"}
                className="border-border-strong bg-bg text-muted hover:border-amber inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors hover:text-white"
              >
                <XIcon aria-hidden="true" className="size-4" />
              </DialogPrimitive.Close>
            </div>

            {/* Scrollable body */}
            <div className="flex flex-1 flex-col gap-6 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
              <InteractiveBlueprint
                key={node.id}
                detail={detail}
                blueprintLabel={idDict?.stageModal.interactiveBlueprint ?? "Interactive Blueprint"}
                clickNodeLabel={idDict?.stageModal.clickNode ?? "Click any node to inspect"}
              />

              {detail?.summary ? (
                <p className="text-muted max-w-[64ch] text-sm leading-relaxed">{detail.summary}</p>
              ) : null}

              {(detail?.highlights && detail.highlights.length > 0) ||
              (detail?.deliverables && detail.deliverables.length > 0) ? (
                <div className="border-border grid gap-6 border-t pt-5 sm:grid-cols-12">
                  {detail.highlights && detail.highlights.length > 0 ? (
                    <div className="flex flex-col gap-2.5 sm:col-span-7">
                      <h3 className="text-label text-green text-[11px]">
                        {idDict?.stageModal.whatWasDone ?? "What was done"}
                      </h3>
                      <ul className="flex flex-col gap-2 text-xs leading-relaxed text-white/95 sm:text-sm">
                        {detail.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span aria-hidden="true" className="text-amber mt-0.5 shrink-0">
                              ▸
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                  {detail.deliverables && detail.deliverables.length > 0 ? (
                    <div className="flex flex-col gap-2.5 sm:col-span-5">
                      <h3 className="text-label text-green text-[11px]">
                        {idDict?.stageModal.deliverables ?? "Deliverables"}
                      </h3>
                      <ul className="flex flex-wrap gap-1.5">
                        {detail.deliverables.map((d) => (
                          <li
                            key={d}
                            className="border-border-strong bg-bg text-muted rounded-md border px-2 py-1 font-mono text-[11px]"
                          >
                            {d}
                          </li>
                        ))}
                      </ul>
                      {detail.evidence ? (
                        <p className="text-muted mt-1 font-mono text-[11px] leading-relaxed">
                          {idDict?.stageModal.evidence ?? "Evidence"}: {detail.evidence}
                        </p>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>

            {/* Footer stepper */}
            <div className="border-border bg-bg/70 flex flex-wrap items-center justify-between gap-3 border-t px-5 py-3.5 sm:px-7">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  className="border-border-strong bg-panel hover:border-amber inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-full border px-3 font-mono text-xs text-white transition-colors"
                >
                  <ChevronLeft aria-hidden="true" className="size-3.5" />
                  <span>{idDict?.stageModal.prevStage ?? "Prev stage"}</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="border-border-strong bg-panel hover:border-amber inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-full border px-3 font-mono text-xs text-white transition-colors"
                >
                  <span>{idDict?.stageModal.nextStage ?? "Next stage"}</span>
                  <ChevronRight aria-hidden="true" className="size-3.5" />
                </button>
              </div>
              {caseStudyHref ? (
                <Link
                  href={caseStudyHref}
                  prefetch={false}
                  onClick={() => onOpenChange(false)}
                  className="text-green hover:text-amber inline-flex items-center gap-1 font-mono text-xs underline-offset-4 hover:underline"
                >
                  <span>{idDict?.stageModal.openCaseStudy ?? "Open full case study"}</span>
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </Link>
              ) : null}
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

export { StageBlueprintModal };
