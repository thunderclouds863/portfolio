"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight, Code2, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { MonolithStage, type MonolithNode } from "@/components/projects/monolith-stage";
import { ProjectDetailsDrawer } from "@/components/projects/project-details-drawer";
import { capabilityLabel, projectTypeLabel } from "@/lib/format";
import { useIdDict } from "@/lib/i18n/locale";
import { cn } from "@/lib/utils";
import type { ProjectView } from "@/lib/views";

type SpotlightMeta = {
  indexLabel: string;
  shortTitle: string;
  eyebrow: string;
  headline: string;
  metrics: readonly [{ value: string; label: string }, { value: string; label: string }];
  pipeline: readonly MonolithNode[];
};

// Strictly verified metrics and real engineering stages from content/projects/*/index.mdoc.
// Deep stage inspector payloads live in stage-blueprint-data.ts (lazy-loaded on click).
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
        artifact:
          "Dual-Mode Finance (Operational P&L + Accurate Online export) with integer Rupiah ledger.",
      },
      {
        id: "qa",
        step: "04",
        label: "Multi-Layer QA Suite",
        sub: "11,049 assertions · PHPStan L6",
        artifact:
          "312 Pest tests, 0 reconciliation diffs (R-1 to R-7), 3 parallel concurrency tests.",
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
        artifact:
          "Centralized web system published in E-Journal Universitas Diponegoro (Jun 2025).",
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

function PointCloudTunnelCanvas({ activeIdx }: { activeIdx: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const boostRef = useRef(0);
  const curveTargetRef = useRef(0);

  useEffect(() => {
    // Trigger a brief forward warp & subtle tunnel curve shift whenever the user switches projects
    boostRef.current = 1;
    curveTargetRef.current = (activeIdx - 1) * 0.55;
  }, [activeIdx]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let theme: "dark" | "light" =
      document.documentElement.dataset.theme === "light" ? "light" : "dark";

    const readTheme = () => {
      theme = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    };

    const mo = new MutationObserver(readTheme);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(300, Math.round(rect.width));
      height = Math.max(360, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const pointer = { tx: 0, ty: 0, x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const RINGS = 32;
    const PTS_PER_RING = 34;
    const MAX_Z = 2200;
    const RING_STEP = MAX_Z / RINGS;

    let travel = 0;
    let curveX = 0;
    let rafId = 0;
    let lastTime = performance.now();

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      boostRef.current *= Math.pow(0.08, dt);
      const speed = reduced ? 0 : 190 + boostRef.current * 950;
      travel = (travel + speed * dt) % RING_STEP;

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      curveX += (curveTargetRef.current - curveX) * 0.04;

      ctx.clearRect(0, 0, width, height);

      const isLight = theme === "light";
      const cx = width * 0.52 + pointer.x * 36;
      const cy = height * 0.5 + pointer.y * 22;
      const fov = Math.min(width, height) * 0.72;
      const radiusX = Math.min(width * 0.52, 520);
      const radiusY = Math.min(height * 0.52, 340);

      // Subtle radial core glow at the vanishing point
      const coreX = cx + curveX * 140;
      const coreY = cy - 12;
      const grad = ctx.createRadialGradient(
        coreX,
        coreY,
        8,
        coreX,
        coreY,
        Math.max(width, height) * 0.55,
      );
      if (isLight) {
        grad.addColorStop(0, "rgba(15, 118, 46, 0.14)");
        grad.addColorStop(0.5, "rgba(15, 118, 46, 0.03)");
        grad.addColorStop(1, "rgba(15, 118, 46, 0)");
      } else {
        grad.addColorStop(0, "rgba(44, 255, 86, 0.16)");
        grad.addColorStop(0.45, "rgba(20, 83, 45, 0.06)");
        grad.addColorStop(1, "rgba(7, 10, 8, 0)");
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Perspective floor guide lines curving into the tunnel
      const floorLines = 7;
      ctx.lineWidth = 1;
      for (let l = -3; l <= 3; l += 1) {
        ctx.beginPath();
        for (let s = 0; s <= 18; s += 1) {
          const z = 120 + (s / 18) * (MAX_Z - 120);
          const depth = z / MAX_Z;
          const bendX =
            Math.sin(depth * Math.PI * 0.9 + now * 0.00025) * 90 + curveX * depth * depth * 320;
          const bendY = depth * depth * 45;
          const wx = l * (radiusX * 0.28) + bendX;
          const wy = radiusY * 0.78 + bendY;
          const scale = fov / z;
          const sx = cx + wx * scale;
          const sy = cy + wy * scale;
          if (s === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = isLight ? "rgba(15, 118, 46, 0.11)" : "rgba(44, 255, 86, 0.10)";
        ctx.stroke();
      }
      void floorLines;

      // Curved 3D point-cloud tunnel rings (farthest to nearest)
      const spinBase = reduced ? 0.4 : now * 0.00028;
      for (let r = RINGS - 1; r >= 0; r -= 1) {
        const z = r * RING_STEP + (RING_STEP - travel);
        if (z < 65) continue;

        const depth = z / MAX_Z;
        const fade = Math.max(0, Math.min(1, (1 - depth) * 1.15)) * Math.min(1, (z - 65) / 140);
        const scale = fov / z;
        const twist = spinBase + depth * 2.1;
        const bendX =
          Math.sin(depth * Math.PI * 0.9 + (reduced ? 0 : now * 0.00025)) * 90 +
          curveX * depth * depth * 320;
        const bendY = Math.cos(depth * Math.PI * 0.8) * 28 + depth * depth * 36;

        for (let p = 0; p < PTS_PER_RING; p += 1) {
          const theta = (p / PTS_PER_RING) * Math.PI * 2 + twist;
          const wobble = 1 + Math.sin(theta * 3 + r * 0.45) * 0.06;
          const wx = Math.cos(theta) * radiusX * wobble + bendX;
          const wy = Math.sin(theta) * radiusY * wobble + bendY;

          const sx = cx + wx * scale;
          const sy = cy + wy * scale;
          if (sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20) continue;

          const isAmber = (p + r) % 11 === 0;
          const dotR = Math.max(0.7, (isAmber ? 2.1 : 1.55) * scale * 0.65);

          ctx.globalAlpha = fade * (isAmber ? 0.85 : 0.58);
          ctx.fillStyle = isAmber
            ? isLight
              ? "#b45309"
              : "#ffb200"
            : isLight
              ? "#0f762e"
              : "#2cff56";

          ctx.beginPath();
          ctx.arc(sx, sy, dotR, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      if (!reduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 size-full"
    />
  );
}

type ProjectSpotlightProps = {
  projects: readonly ProjectView[];
};

function ProjectSpotlight({ projects }: ProjectSpotlightProps) {
  const idDict = useIdDict();
  const [activeIdx, setActiveIdx] = useState(0);

  const active = projects[activeIdx] ?? projects[0];
  if (!active) return null;

  const baseMeta: SpotlightMeta = SPOTLIGHT_META[active.slug] ?? {
    indexLabel: String(activeIdx + 1).padStart(2, "0"),
    shortTitle: active.title,
    eyebrow: `${String(activeIdx + 1).padStart(2, "0")} · Case Study`,
    headline: active.summary || active.problem || active.title,
    metrics: [
      { value: "Owner", label: "Contribution Scope" },
      { value: `${active.stack.length}`, label: "Core Technologies" },
    ],
    pipeline: [
      {
        id: "p1",
        step: "01",
        label: "Analysis",
        sub: "Requirements",
        artifact: active.problem || active.summary,
      },
      {
        id: "p2",
        step: "02",
        label: "Delivery",
        sub: "Verified build",
        artifact: active.outcomes[0]?.statement || "Delivered working system.",
      },
    ],
  };

  const idProj = idDict?.spotlight.projects[active.slug as keyof typeof idDict.spotlight.projects];
  const meta: SpotlightMeta = idProj
    ? {
        ...baseMeta,
        eyebrow: idProj.eyebrow,
        headline: idProj.headline,
        metrics: idProj.metrics,
        pipeline: baseMeta.pipeline.map((node) => {
          const override = (
            idProj.pipeline as Record<
              string,
              { label: string; sub: string; artifact: string } | undefined
            >
          )[node.id];
          return override ? { ...node, ...override } : node;
        }),
      }
    : baseMeta;

  const tags = [
    projectTypeLabel[active.type] ?? active.type,
    ...active.capabilities.map((c) => capabilityLabel[c] ?? c),
  ];

  function selectProject(idx: number) {
    const next = (idx + projects.length) % projects.length;
    setActiveIdx(next);
  }

  return (
    <div
      data-project-spotlight=""
      className="relative isolate overflow-hidden rounded-3xl py-8 sm:py-10"
    >
      {/* Layer 0: Point-Cloud Tunnel Vortex (Video 3) */}
      <PointCloudTunnelCanvas activeIdx={activeIdx} />

      {/* Seamless top & bottom fades into page background */}
      <div
        aria-hidden="true"
        className="from-bg via-bg/55 pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-gradient-to-b to-transparent"
      />
      <div
        aria-hidden="true"
        className="from-bg via-bg/55 pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t to-transparent"
      />

      {/* Layer 1: Minimalist HUD Chrome + Stage Content (Video 4) */}
      <div className="relative z-20 flex flex-col gap-8 px-4 sm:px-8">
        {/* Top HUD Bar: Index Rail (left) + Counter & Arrows (right) */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Featured systems"
            className="flex flex-wrap items-center gap-2 sm:gap-3"
          >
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
                    "ease-pixel inline-flex min-h-9 items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs backdrop-blur-md transition-all duration-300",
                    selected
                      ? "border-amber bg-amber/15 text-amber font-medium"
                      : "border-border/70 bg-bg/50 text-muted hover:border-green/50 hover:text-white",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "size-1.5 rounded-full transition-colors",
                      selected ? "bg-amber" : "bg-green/45",
                    )}
                  />
                  <span className="tabular-nums">
                    {m?.indexLabel ?? String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{m?.shortTitle ?? p.title}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-3 sm:flex">
              <span className="font-display text-base font-semibold tracking-tight text-white tabular-nums">
                {String(activeIdx + 1).padStart(2, "0")}
                <span className="text-muted/50 mx-1 font-normal">/</span>
                <span className="text-muted text-xs">
                  {String(projects.length).padStart(2, "0")}
                </span>
              </span>
              <div className="bg-border-strong/70 relative h-px w-16 overflow-hidden">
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
                aria-label={idDict?.spotlight.prevProject ?? "Previous featured project"}
                className="border-border-strong/80 bg-bg/60 hover:border-amber inline-flex size-9 items-center justify-center rounded-full border text-white backdrop-blur-md transition-colors"
              >
                <ChevronLeft aria-hidden="true" className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => selectProject(activeIdx + 1)}
                aria-label={idDict?.spotlight.nextProject ?? "Next featured project"}
                className="border-border-strong/80 bg-bg/60 hover:border-amber inline-flex size-9 items-center justify-center rounded-full border text-white backdrop-blur-md transition-colors"
              >
                <ChevronRight aria-hidden="true" className="size-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Borderless Stage */}
        <article
          key={active.slug}
          role="tabpanel"
          aria-label={active.title}
          className="animate-fade-in grid gap-8 py-4 lg:grid-cols-12 lg:items-center lg:gap-12"
        >
          {/* Left: Clean Editorial + HUD Callout */}
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-6">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="bg-green/60 h-px w-8" />
                <p className="text-label text-green">{meta.eyebrow}</p>
              </div>
              <h3 className="font-display text-2xl font-semibold tracking-tight text-white md:text-3xl lg:text-[2.15rem] lg:leading-[1.14]">
                {active.title}
              </h3>
              <p className="text-muted max-w-[52ch] text-sm leading-relaxed md:text-base">
                {meta.headline}
              </p>
            </div>

            {/* 2 Oversized Impact Metrics */}
            <div className="border-border/70 grid grid-cols-2 gap-6 border-y py-5">
              {meta.metrics.map((metric) => (
                <div key={metric.label} className="flex flex-col gap-1">
                  <span className="font-display text-3xl font-bold tracking-tight text-white tabular-nums md:text-4xl lg:text-5xl">
                    {metric.value}
                  </span>
                  <span className="text-meta text-muted text-xs">{metric.label}</span>
                </div>
              ))}
            </div>

            {/* Monochrome mono tech tags */}
            <ul
              aria-label="Technology stack"
              className="text-meta text-muted flex flex-wrap gap-x-3 gap-y-1 text-xs"
            >
              {active.stack.slice(0, 6).map((tech, i) => (
                <li key={tech} className="inline-flex items-center gap-3">
                  {i > 0 ? (
                    <span aria-hidden="true" className="text-border-strong">
                      /
                    </span>
                  ) : null}
                  <span>{tech}</span>
                </li>
              ))}
            </ul>

            {/* Actions */}
            <div className="mt-auto flex flex-wrap items-center gap-3 pt-1">
              <ProjectDetailsDrawer project={active} tags={tags} badge={meta.eyebrow} />
              {active.demoUrl ? (
                <a
                  href={active.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-amber text-bg inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-all hover:brightness-105"
                >
                  {idDict?.spotlight.liveDemo ?? "Live Demo"}
                  <ExternalLink aria-hidden="true" className="size-3.5" />
                </a>
              ) : active.repoUrl ? (
                <a
                  href={active.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-border-strong bg-bg/70 hover:border-amber inline-flex min-h-9 items-center gap-1.5 rounded-full border px-4 py-1.5 font-mono text-xs text-white backdrop-blur-md transition-colors"
                >
                  {idDict?.spotlight.sourceCode ?? "Source Code"}
                  <Code2 aria-hidden="true" className="size-3.5" />
                </a>
              ) : null}
              <Link
                href={`/projects/${active.slug}`}
                prefetch={false}
                className="text-meta text-green hover:text-amber inline-flex min-h-9 items-center gap-1 px-1 text-xs underline-offset-4 hover:underline"
              >
                {idDict?.spotlight.fullCaseStudy ?? "Full case study"}
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </Link>
            </div>
          </div>

          {/* Right: 3D Architectural Monolith Stage floating over the tunnel */}
          <div className="min-w-0 lg:col-span-6">
            <MonolithStage
              key={active.slug}
              nodes={meta.pipeline}
              projectTitle={active.title}
              caseStudyHref={`/projects/${active.slug}`}
            />
          </div>
        </article>
      </div>
    </div>
  );
}

export { ProjectSpotlight };
