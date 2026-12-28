"use client";

import { ArrowUpRight } from "lucide-react";
import dynamic from "next/dynamic";
import { useState, type PointerEvent } from "react";

import { useIdDict } from "@/lib/i18n/locale";
import { cn } from "@/lib/utils";

const LazyStageBlueprintModal = dynamic(
  () => import("./stage-blueprint-modal").then((m) => m.StageBlueprintModal),
  { ssr: false },
);

export type MonolithNode = {
  id: string;
  step: string;
  label: string;
  sub: string;
  artifact: string;
};

type MonolithStageProps = {
  nodes: readonly MonolithNode[];
  projectTitle?: string;
  caseStudyHref?: string;
};

const TOWER_HEIGHTS = [152, 188, 214, 178, 160];

/**
 * 3D Architectural Monolith Stage + Glowing Horizontal Laser Beam (Phase 3.5).
 * Pure CSS 3D / SVG hybrid (zero WebGL), subtle pointer parallax tilt, dual orbiting
 * energy spheres (ANALYSIS <-> VERIFIED BUILD), and interactive monolith rim-lights.
 */
function MonolithStage({ nodes, projectTitle, caseStudyHref }: MonolithStageProps) {
  const idDict = useIdDict();
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? "");
  const [modalOpen, setModalOpen] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const activeIndex = Math.max(
    0,
    nodes.findIndex((n) => n.id === selectedId),
  );
  const active = nodes[activeIndex] ?? nodes[0]!;
  const count = nodes.length;
  const activePct = count > 1 ? 12 + (activeIndex / (count - 1)) * 76 : 50;

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 7, ry: nx * 9 });
  }

  function onPointerLeave() {
    setTilt({ rx: 0, ry: 0 });
  }

  return (
    <div
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      data-monolith-stage=""
      className="border-border bg-bg/90 relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border p-4 sm:p-5 md:p-6"
    >
      {/* Top tactical header */}
      <div className="relative z-20 flex items-center justify-between gap-2 font-mono text-[10px] tracking-widest uppercase">
        <span className="text-green-dim">Arch.Stage // Monoliths</span>
        <span className="text-muted inline-flex items-center gap-2">
          <span className="text-green">{idDict?.spotlight.analysis ?? "ANALYSIS"}</span>
          <span aria-hidden="true" className="opacity-40">
            &harr;
          </span>
          <span className="text-amber">{idDict?.spotlight.verifiedBuild ?? "VERIFIED BUILD"}</span>
        </span>
      </div>

      {/* 3D Perspective Chasm + Monolith Towers */}
      <div
        className="relative my-4 flex h-[248px] w-full items-end justify-center overflow-hidden rounded-xl"
        style={{ perspective: "1000px" }}
      >
        {/* Subtle depth floor horizon glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
          style={{
            background:
              "radial-gradient(ellipse 80% 70% at 50% 100%, rgb(44 255 86 / 0.14) 0%, transparent 72%)",
          }}
        />

        {/* Tilting 3D stage plane */}
        <div
          className="ease-pixel relative grid h-full w-full items-end gap-1.5 px-2 pb-5 transition-transform duration-300 sm:gap-2.5 sm:px-4"
          style={{
            gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))`,
            transform: `rotateX(${tilt.rx.toFixed(1)}deg) rotateY(${tilt.ry.toFixed(1)}deg)`,
          }}
        >
          {/* Glowing Horizontal Energy Laser Beam cutting across the chasm */}
          <svg
            aria-hidden="true"
            viewBox="0 0 600 40"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-[54%] z-10 h-10 w-full -translate-y-1/2 overflow-visible"
          >
            {/* Soft bloom halo */}
            <line
              x1="0"
              y1="20"
              x2="600"
              y2="20"
              stroke="currentColor"
              strokeWidth="8"
              className="text-green/18"
            />
            {/* Crisp laser core */}
            <line
              x1="0"
              y1="20"
              x2="600"
              y2="20"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-green/80"
            />
            {/* Traveling amber photon pulse */}
            <line
              x1="0"
              y1="20"
              x2="600"
              y2="20"
              stroke="currentColor"
              strokeWidth="3"
              strokeDasharray="28 240"
              strokeLinecap="round"
              className="text-amber laser-pulse-line"
            />
            {/* Dual orbiting luminous energy spheres (ANALYSIS <-> VERIFIED BUILD) */}
            <circle cx="150" cy="20" r="4.5" className="fill-green/90" />
            <circle
              cx="150"
              cy="20"
              r="10"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-green/35"
            />
            <circle cx="450" cy="20" r="4.5" className="fill-amber/90" />
            <circle
              cx="450"
              cy="20"
              r="10"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-amber/35"
            />
          </svg>

          {/* Locked laser pulse marker on active monolith */}
          <div
            aria-hidden="true"
            className="ease-pixel pointer-events-none absolute top-[54%] z-30 -translate-x-1/2 -translate-y-1/2 transition-[left] duration-500"
            style={{ left: `${activePct}%` }}
          >
            <span className="border-amber bg-bg flex size-4 items-center justify-center rounded-full border shadow-[0_0_16px_rgb(255,178,0,0.75)]">
              <span className="bg-green size-1.5 rounded-full" />
            </span>
          </div>

          {/* 4-5 Staggered Translucent 3D Monolith Towers */}
          {nodes.map((node, idx) => {
            const isSelected = node.id === active.id;
            const towerH = TOWER_HEIGHTS[idx % TOWER_HEIGHTS.length] ?? 172;

            return (
              <button
                key={node.id}
                type="button"
                onClick={() => {
                  setSelectedId(node.id);
                  setModalOpen(true);
                }}
                onMouseEnter={() => setSelectedId(node.id)}
                onFocus={() => setSelectedId(node.id)}
                aria-pressed={isSelected}
                className="group/mono ease-pixel relative z-20 flex min-w-0 cursor-pointer flex-col items-center justify-end bg-transparent focus-visible:outline-none"
                style={{
                  transform: isSelected ? "translateY(-6px)" : "translateY(0px)",
                  transition: "transform 360ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                {/* 3D Monolith Body */}
                <div
                  className={cn(
                    "ease-pixel relative flex w-full min-w-0 flex-col justify-between overflow-hidden rounded-t-sm border-x border-t px-1.5 py-2 text-left backdrop-blur-sm transition-all duration-300 sm:px-2 sm:py-2.5",
                    isSelected
                      ? "border-green/75 bg-panel/90 shadow-[0_0_24px_-8px_rgb(44,255,86,0.45)]"
                      : "border-border-strong bg-panel/50 hover:border-green/45 hover:bg-panel/75",
                  )}
                  style={{ height: `${towerH}px` }}
                >
                  {/* Top illuminated rim bevel */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300",
                      isSelected ? "bg-amber opacity-100" : "bg-green/50 opacity-35",
                    )}
                  />
                  {/* Right-side angled shade face for architectural 3D feel */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-2.5 bg-gradient-to-l from-black/35 to-transparent"
                  />
                  {/* Subtle vertical hairline ribs */}
                  <span
                    aria-hidden="true"
                    className="border-border pointer-events-none absolute inset-y-3 left-1/2 w-px -translate-x-1/2 border-l opacity-40"
                  />

                  <span
                    className={cn(
                      "relative z-10 font-mono text-[10px] font-medium tabular-nums",
                      isSelected ? "text-amber" : "text-muted",
                    )}
                  >
                    {node.step}
                  </span>

                  <div className="relative z-10 flex flex-col gap-0.5">
                    <span className="font-display line-clamp-2 text-[10px] leading-tight font-semibold text-white sm:text-[11px]">
                      {node.label}
                    </span>
                    <span className="text-muted hidden truncate font-mono text-[9px] sm:block">
                      {node.sub}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Crisp 1-line verified deliverable caption + inspect trigger */}
      <div className="border-border relative z-20 flex flex-wrap items-end justify-between gap-3 border-t pt-3.5">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="text-green-dim font-mono text-[10px] tracking-widest uppercase">
            {idDict?.spotlight.deliverable ?? "Deliverable"} &middot;{" "}
            {idDict?.spotlight.stage ?? "Stage"} {active.step} &mdash;{" "}
            <span className="text-white">{active.label}</span>
          </p>
          <p className="text-muted text-xs leading-relaxed">{active.artifact}</p>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="border-border-strong bg-panel hover:border-amber text-amber inline-flex min-h-8 shrink-0 cursor-pointer items-center gap-1 rounded-full border px-3 py-1 font-mono text-[11px] transition-colors"
        >
          <span>{idDict?.spotlight.inspectStage ?? "Inspect stage"}</span>
          <ArrowUpRight aria-hidden="true" className="size-3" />
        </button>
      </div>

      {modalOpen ? (
        <LazyStageBlueprintModal
          open={modalOpen}
          onOpenChange={setModalOpen}
          nodes={nodes}
          activeIndex={activeIndex}
          onSelectIndex={(idx) => {
            const next = nodes[idx];
            if (next) setSelectedId(next.id);
          }}
          projectTitle={projectTitle}
          caseStudyHref={caseStudyHref}
        />
      ) : null}
    </div>
  );
}

export { MonolithStage };
