"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight, Code2, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { ProjectDetailsDrawer } from "@/components/projects/project-details-drawer";
import { capabilityLabel, projectTypeLabel } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { ProjectView } from "@/lib/views";

type PipelineNode = {
  id: string;
  step: string;
  label: string;
  sub: string;
  artifact: string;
};

type SpotlightMeta = {
  indexLabel: string;
  shortTitle: string;
  eyebrow: string;
  headline: string;
  metrics: readonly [{ value: string; label: string }, { value: string; label: string }];
  pipeline: readonly PipelineNode[];
};

// Strictly verified metrics and real engineering stages from content/projects/*/index.mdoc.
const SPOTLIGHT_META: Record<string, SpotlightMeta> = {
  "keystone-erp": {
    indexLabel: "01",
    shortTitle: "Keystone ERP",
    eyebrow: "001 — Enterprise ERP",
    headline: "Modular single-tenant B2B ERP built from 15 formal specs to a 24/7 live sandbox.",
    metrics: [
      { value: "312", label: "Automated Pest Tests" },
      { value: "15.6ms", label: "5,002-Invoice P&L Query" },
    ],
    pipeline: [
      {
        id: "specs",
        step: "01",
        label: "BRD & Process Discovery",
        sub: "5 B2B industries scored",
        artifact: "15 formal specifications (BRD, PRD, FSD) + 26 Business Rules (BR-01 to BR-26).",
      },
      {
        id: "erd",
        step: "02",
        label: "UML 2.5 & 3NF ERD",
        sub: "Order-to-Cash & RBAC",
        artifact: "Swimlane Activity, Concurrent Posting Sequence, 3NF ERD & 5-role RBAC matrix.",
      },
      {
        id: "core",
        step: "03",
        label: "Laravel 13 + React Core",
        sub: "PostgreSQL 18 · Single-tenant",
        artifact: "Dual-Mode Finance (Operational P&L + Accurate Online export) with integer Rupiah ledger.",
      },
      {
        id: "qa",
        step: "04",
        label: "Multi-Layer QA Suite",
        sub: "11,049 assertions · PHPStan L6",
        artifact: "312 Pest tests, 0 reconciliation diffs (R-1 to R-7), 3 parallel concurrency tests.",
      },
      {
        id: "sandbox",
        step: "05",
        label: "Live Production Sandbox",
        sub: "Cloudflare + Render + Neon",
        artifact: "8/8 live production scenarios passing with automated Demo Reset in 67s.",
      },
    ],
  },
  "inventory-system-django": {
    indexLabel: "02",
    shortTitle: "Inventory System",
    eyebrow: "002 — Published Research & Perf Lab",
    headline: "Centralized 3-branch RAD inventory system tuned to cut average latency by 97.3%.",
    metrics: [
      { value: "-97.3%", label: "Avg Latency Reduction" },
      { value: "+470%", label: "Throughput Gain (TPS)" },
    ],
    pipeline: [
      {
        id: "pieces",
        step: "01",
        label: "PIECES Gap Analysis",
        sub: "3 production branches",
        artifact: "Mapped manual stock tracking across raw material, WIP, and finished goods.",
      },
      {
        id: "uml",
        step: "02",
        label: "UML 2.5 & 9 Modules",
        sub: "4 actors · 38 endpoints",
        artifact: "9 use cases covering Purchasing, Warehouse, Administration, and Sales.",
      },
      {
        id: "rad",
        step: "03",
        label: "Django RAD Prototype",
        sub: "Python · SQLite · Docker",
        artifact: "Centralized web system published in E-Journal Universitas Diponegoro (Jun 2025).",
      },
      {
        id: "perf",
        step: "04",
        label: "Load & Query Tuning",
        sub: "15 VUs · 1,508 orders",
        artifact: "Dropped /SI/order-list/ from 4,353 ms to 119.7 ms (4.4 → 25.1 TPS, 0% errors).",
      },
    ],
  },
  "hospital-erp-prototype": {
    indexLabel: "03",
    shortTitle: "Hospital ERP",
    eyebrow: "003 — Odoo 18 Prototype",
    headline: "Containerized hospital ERP bridging procurement, pharmacy, and custom finance.",
    metrics: [
      { value: "5", label: "Connected Workflows" },
      { value: "Odoo 18", label: "Dockerized Stack" },
    ],
    pipeline: [
      {
        id: "fitgap",
        step: "01",
        label: "Odoo Fit-Gap Audit",
        sub: "Community Edition scope",
        artifact: "Isolated standard coverage vs. missing full accounting modules in Odoo CE.",
      },
      {
        id: "flow",
        step: "02",
        label: "Workflow Modeling",
        sub: "Procurement → Pharmacy",
        artifact: "Unified purchasing, inventory, pharmacy stock, billing, AR/AP, and reporting.",
      },
      {
        id: "addon",
        step: "03",
        label: "Python / XML Add-ons",
        sub: "Custom financial views",
        artifact: "Extended native Invoicing with hospital-specific financial reporting modules.",
      },
      {
        id: "docker",
        step: "04",
        label: "Docker Compose Setup",
        sub: "PostgreSQL · Seeded data",
        artifact: "Verified PO flow (P00001), invoice generation, and custom add-ons locally.",
      },
    ],
  },
};

type ProjectSpotlightProps = {
  projects: readonly ProjectView[];
};

function ProjectSpotlight({ projects }: ProjectSpotlightProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const active = projects[activeIdx] ?? projects[0];
  if (!active) return null;

  const meta: SpotlightMeta = SPOTLIGHT_META[active.slug] ?? {
    indexLabel: String(activeIdx + 1).padStart(2, "0"),
    shortTitle: active.title,
    eyebrow: `${String(activeIdx + 1).padStart(2, "0")} · Case Study`,
    headline: active.summary || active.problem || active.title,
    metrics: [
      { value: "Owner", label: "Contribution Scope" },
      { value: `${active.stack.length}`, label: "Core Technologies" },
    ],
    pipeline: [
      { id: "p1", step: "01", label: "Analysis", sub: "Requirements", artifact: active.problem || active.summary },
      { id: "p2", step: "02", label: "Delivery", sub: "Verified build", artifact: active.outcomes[0]?.statement || "Delivered working system." },
    ],
  };

  const tags = [
    projectTypeLabel[active.type] ?? active.type,
    ...active.capabilities.map((c) => capabilityLabel[c] ?? c),
  ];

  const activeNode =
    meta.pipeline.find((n) => n.id === hoveredNode) ?? meta.pipeline[0]!;

  function selectProject(idx: number) {
    const next = (idx + projects.length) % projects.length;
    setActiveIdx(next);
    setHoveredNode(null);
  }

  return (
    <div className="flex flex-col gap-7" data-project-spotlight="">
      {/* Selector pills + stepper */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="Featured systems" className="flex flex-wrap items-center gap-2">
          {projects.map((p, idx) => {
            const m = SPOTLIGHT_META[p.slug];
            const selected = idx === activeIdx;
            return (
              <button
                key={p.slug}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => selectProject(idx)}
                className={cn(
                  "ease-pixel inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs transition-all duration-300",
                  selected
                    ? "border-amber bg-amber text-bg font-medium shadow-pixel-amber"
                    : "border-border-strong bg-panel text-muted hover:bg-elevated hover:text-white",
                )}
              >
                <span className={selected ? "text-bg/75" : "text-green-dim"}>
                  {m?.indexLabel ?? String(idx + 1).padStart(2, "0")}
                </span>
                <span>{m?.shortTitle ?? p.title}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          {/* Tactical 01 / 03 counter + hairline progress segment */}
          <div className="hidden items-center gap-3 sm:flex">
            <span className="font-display text-lg font-semibold tracking-tight text-white tabular-nums">
              {String(activeIdx + 1).padStart(2, "0")}
              <span className="text-muted/50 mx-1 font-normal">/</span>
              <span className="text-muted text-sm">{String(projects.length).padStart(2, "0")}</span>
            </span>
            <div className="bg-border-strong relative h-px w-16 overflow-hidden">
              <div
                className="bg-green ease-pixel absolute inset-y-0 left-0 origin-left transition-transform duration-500"
                style={{
                  width: "100%",
                  transform: `scaleX(${(activeIdx + 1) / Math.max(1, projects.length)})`,
                }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => selectProject(activeIdx - 1)}
              aria-label="Previous featured project"
              className="border-border-strong bg-panel text-white hover:border-amber inline-flex size-10 items-center justify-center rounded-full border transition-colors"
            >
              <ChevronLeft aria-hidden="true" className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => selectProject(activeIdx + 1)}
              aria-label="Next featured project"
              className="border-border-strong bg-panel text-white hover:border-amber inline-flex size-10 items-center justify-center rounded-full border transition-colors"
            >
              <ChevronRight aria-hidden="true" className="size-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Single-spotlight stage (borderless architectural feel with hairline dividers) */}
      <article
        key={active.slug}
        role="tabpanel"
        aria-label={active.title}
        className="border-border animate-fade-in grid gap-8 border-y py-8 lg:grid-cols-12 lg:gap-12 lg:py-10"
      >
        {/* Left ~52% */}
        <div className="flex flex-col gap-6 lg:col-span-6">
          <div className="flex flex-col gap-3">
            <p className="text-label text-green">{meta.eyebrow}</p>
            <h3 className="font-display text-2xl font-semibold tracking-tight text-white md:text-3xl lg:text-[2rem] lg:leading-[1.16]">
              {active.title}
            </h3>
            <p className="text-muted max-w-[54ch] text-sm leading-relaxed md:text-base">
              {meta.headline}
            </p>
          </div>

          {/* 2 Oversized Impact Metrics */}
          <div className="border-border grid grid-cols-2 gap-6 border-y py-6">
            {meta.metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col gap-1">
                <span className="font-display text-3xl font-bold tracking-tight text-white tabular-nums md:text-4xl lg:text-5xl">
                  {metric.value}
                </span>
                <span className="text-meta text-muted text-xs">{metric.label}</span>
              </div>
            ))}
          </div>

          {/* Monochrome mono tech tags (no chunky filled pills) */}
          <ul aria-label="Technology stack" className="text-meta text-muted flex flex-wrap gap-x-3 gap-y-1 text-xs">
            {active.stack.slice(0, 6).map((tech, i) => (
              <li key={tech} className="inline-flex items-center gap-3">
                {i > 0 ? <span aria-hidden="true" className="text-border-strong">/</span> : null}
                <span>{tech}</span>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
            <ProjectDetailsDrawer project={active} tags={tags} badge={meta.eyebrow} />
            {active.demoUrl ? (
              <a
                href={active.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-amber text-bg hover:brightness-105 inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-all"
              >
                Live Demo
                <ExternalLink aria-hidden="true" className="size-3.5" />
              </a>
            ) : active.repoUrl ? (
              <a
                href={active.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-border-strong bg-elevated text-white hover:border-amber inline-flex min-h-9 items-center gap-1.5 rounded-full border px-4 py-1.5 font-mono text-xs transition-colors"
              >
                Source Code
                <Code2 aria-hidden="true" className="size-3.5" />
              </a>
            ) : null}
            <Link
              href={`/projects/${active.slug}`}
              prefetch={false}
              className="text-meta text-green hover:text-amber inline-flex min-h-9 items-center gap-1 px-1 text-xs underline-offset-4 hover:underline"
            >
              Full case study
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </Link>
          </div>
        </div>

        {/* Right ~48% — Live Animated Architecture / Flow Pipeline */}
        <div className="border-border bg-bg/85 flex flex-col justify-between gap-6 rounded-2xl border p-6 md:p-7 lg:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <span className="text-meta text-green-dim text-[11px] tracking-widest uppercase">
              System Pipeline
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-muted">
              <span className="bg-green size-1.5 rounded-full" aria-hidden="true" />
              Interactive flow
            </span>
          </div>

          <div className="relative flex flex-col gap-3 pl-7">
            {/* Vertical SVG connector rail with continuous glowing pulse */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute top-4 bottom-4 left-2.5 w-3 overflow-visible"
              preserveAspectRatio="none"
            >
              <line
                x1="2"
                y1="0"
                x2="2"
                y2="100%"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-border-strong"
              />
              <line
                x1="2"
                y1="0"
                x2="2"
                y2="100%"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeDasharray="20 138"
                className="text-green pipeline-pulse-line"
              />
              <line
                x1="2"
                y1="0"
                x2="2"
                y2="100%"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray="5 153"
                strokeLinecap="round"
                className="text-amber pipeline-pulse-line"
              />
            </svg>

            {meta.pipeline.map((node) => {
              const isSelected = activeNode.id === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onMouseEnter={() => setHoveredNode(node.id)}
                  onFocus={() => setHoveredNode(node.id)}
                  onClick={() => setHoveredNode(node.id)}
                  className={cn(
                    "group/node ease-pixel relative flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-300",
                    isSelected
                      ? "border-green/50 bg-panel shadow-pixel"
                      : "border-border bg-panel/40 hover:border-border-strong hover:bg-panel/80",
                  )}
                >
                  {/* Node dot on the rail */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "ease-pixel absolute top-1/2 -left-[22px] size-2.5 -translate-y-1/2 rounded-full border transition-all duration-300",
                      isSelected
                        ? "border-green bg-green scale-125"
                        : "border-border-strong bg-bg group-hover/node:border-green",
                    )}
                  />
                  <div className="flex min-w-0 flex-col">
                    <span className="font-display truncate text-sm font-semibold text-white">
                      {node.label}
                    </span>
                    <span className="text-meta text-muted truncate text-[11px]">{node.sub}</span>
                  </div>
                  <span
                    className={cn(
                      "text-meta shrink-0 text-[11px] tabular-nums",
                      isSelected ? "text-amber" : "text-muted/60",
                    )}
                  >
                    {node.step}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Crisp 1-line artifact micro-caption */}
          <div className="border-border bg-elevated/40 rounded-xl border px-4 py-3">
            <p className="text-meta text-green-dim text-[10px] tracking-widest uppercase">
              Deliverable · Stage {activeNode.step}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-white">{activeNode.artifact}</p>
          </div>
        </div>
      </article>
    </div>
  );
}

export { ProjectSpotlight };
