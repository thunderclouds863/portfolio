"use client";

import { ArrowRight, ChevronLeft, ChevronRight, Download, XIcon } from "lucide-react";
import Link from "next/link";
import { Dialog as DialogPrimitive } from "radix-ui";
import { useState, type PointerEvent } from "react";

import { cn } from "@/lib/utils";

type CvBookProps = {
  cvPdf: string | null;
  languages: readonly { language: string; level: string; evidence?: string }[];
  certifications: readonly { name: string; issuer: string; year: string }[];
  experience: readonly { role: string; organization: string; period: string }[];
};

const TOTAL_SPREADS = 3;

/**
 * True 3D Page-Flipping Hardcover CV Book (Phase 3).
 * Closed: obsidian/forest matte hardcover with recessed spine crease, layered paper edges,
 * foil-stamped typography, and smooth pointer-driven 3D tilt (perspective: 1800px).
 * Open: Radix Dialog displaying a real CSS 3D rotateY(-180deg) opened two-page light cream
 * paper spread (#FAF9F6) with center binding gutter shadow and 3 flippable spreads.
 */
function CvBook3D({ cvPdf, languages, certifications, experience }: CvBookProps) {
  const [open, setOpen] = useState(false);
  const [spread, setSpread] = useState(0);
  const [flipping, setFlipping] = useState<"next" | "prev" | null>(null);
  const [tilt, setTilt] = useState({ rx: -4, ry: -14 });

  function onPointerMove(e: PointerEvent<HTMLButtonElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 16, ry: nx * 20 - 8 });
  }

  function onPointerLeave() {
    setTilt({ rx: -4, ry: -14 });
  }

  function goSpread(dir: "next" | "prev") {
    if (flipping) return;
    const next = dir === "next" ? Math.min(TOTAL_SPREADS - 1, spread + 1) : Math.max(0, spread - 1);
    if (next === spread) return;
    setFlipping(dir);
    window.setTimeout(() => {
      setSpread(next);
      setFlipping(null);
    }, 260);
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <DialogPrimitive.Root
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (next) setSpread(0);
        }}
      >
        <DialogPrimitive.Trigger asChild>
          <button
            type="button"
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
            data-cv-book-trigger=""
            className="group relative cursor-pointer bg-transparent p-4 focus-visible:outline-none"
            style={{ perspective: "1800px" }}
          >
            <span className="sr-only">Open interactive 3D Curriculum Vitae book — </span>
            {/* 3D Book Assembly */}
            <div
              className="ease-pixel relative aspect-[3/4] w-[248px] transition-transform duration-300 sm:w-[268px]"
              style={{
                transformStyle: "preserve-3d",
                transform: `rotateX(${tilt.rx.toFixed(1)}deg) rotateY(${tilt.ry.toFixed(1)}deg)`,
              }}
            >
              {/* Layered white/cream page block on right edge */}
              <div
                aria-hidden="true"
                className="absolute inset-y-2 right-0 w-[18px] origin-right rounded-r-sm"
                style={{
                  transform: "translateX(1px) rotateY(82deg)",
                  background:
                    "repeating-linear-gradient(to bottom, #f4f2ec 0px, #e3dfd4 1.5px, #faf9f6 3px)",
                  boxShadow: "inset 0 0 6px rgb(0 0 0 / 0.2)",
                }}
              />
              {/* Bottom page edge */}
              <div
                aria-hidden="true"
                className="absolute inset-x-2 bottom-0 h-[14px] origin-bottom"
                style={{
                  transform: "translateY(1px) rotateX(-82deg)",
                  background:
                    "repeating-linear-gradient(to right, #f4f2ec 0px, #e3dfd4 2px, #faf9f6 4px)",
                }}
              />

              {/* Front Matte Hardcover */}
              <div
                className="relative flex size-full flex-col justify-between overflow-hidden rounded-l-[3px] rounded-r-xl border border-white/10 p-7 text-left shadow-[18px_24px_48px_-14px_rgba(0,0,0,0.75)]"
                style={{
                  background: "linear-gradient(145deg, #121c15 0%, #0a100c 55%, #070b08 100%)",
                  transform: "translateZ(9px)",
                }}
              >
                {/* Recessed left spine crease */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-5"
                  style={{
                    background:
                      "linear-gradient(to right, rgba(0,0,0,0.65) 0%, rgba(255,255,255,0.06) 45%, rgba(0,0,0,0.35) 75%, transparent 100%)",
                  }}
                />
                {/* Subtle foil border inset */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 left-7 rounded-sm border border-[#ffb200]/20"
                />

                {/* Top foil header */}
                <div className="relative z-10 pl-3">
                  <p className="font-mono text-[9px] tracking-[0.28em] text-[#ffb200]/80 uppercase">
                    Edition · 2026
                  </p>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.22em] text-[#f2f6f3]/55 uppercase">
                    Curriculum Vitae
                  </p>
                </div>

                {/* Center foil title */}
                <div className="relative z-10 pl-3">
                  <div className="mb-4 h-px w-8 bg-[#2cff56]/60" />
                  <p className="font-display text-2xl leading-[1.1] font-semibold tracking-tight text-[#f2f6f3]">
                    Desi
                    <br />
                    Armanda Sari
                  </p>
                  <p className="mt-2.5 font-mono text-[10px] tracking-[0.16em] text-[#2cff56]/85 uppercase">
                    System Analyst
                  </p>
                </div>

                {/* Bottom subtle monogram */}
                <div className="relative z-10 flex items-center justify-between pl-3 font-mono text-[9px] tracking-widest text-[#a3b8a8]/60 uppercase">
                  <span>S.T. · UNDIP</span>
                  <span className="text-[#ffb200]/75">Jakarta, ID</span>
                </div>
              </div>
            </div>
          </button>
        </DialogPrimitive.Trigger>

        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="bg-bg/85 data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out fixed inset-0 z-300 backdrop-blur-md" />
          <DialogPrimitive.Content
            data-cv-book-spread=""
            className="fixed inset-0 z-300 flex items-center justify-center p-4 md:p-8"
          >
            <div
              className="relative flex w-full max-w-4xl flex-col gap-4"
              style={{ perspective: "2200px" }}
            >
              {/* Top modal bar */}
              <div className="flex items-center justify-between gap-4 text-white">
                <div className="flex items-center gap-3">
                  <DialogPrimitive.Title className="font-mono text-xs tracking-widest text-white/90 uppercase">
                    Curriculum Vitae — Spread {spread + 1} / {TOTAL_SPREADS}
                  </DialogPrimitive.Title>
                  <DialogPrimitive.Description className="sr-only">
                    Interactive two-page Curriculum Vitae spread for Desi Armanda Sari.
                  </DialogPrimitive.Description>
                </div>
                <DialogPrimitive.Close
                  aria-label="Close CV book"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white transition-colors hover:border-[#ffb200]"
                >
                  <XIcon aria-hidden="true" className="size-4" />
                </DialogPrimitive.Close>
              </div>

              {/* Open Two-Page Hardcover Spread */}
              <div
                className="book-open-anim relative grid max-h-[76dvh] grid-cols-1 overflow-y-auto rounded-2xl border-4 border-[#151e18] bg-[#faf9f6] text-[#141916] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.85)] md:grid-cols-2 md:overflow-hidden"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Realistic center binding gutter shadow (desktop) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-1/2 z-10 hidden w-12 -translate-x-1/2 md:block"
                  style={{
                    background:
                      "linear-gradient(to right, transparent 0%, rgba(15,23,18,0.08) 42%, rgba(15,23,18,0.18) 50%, rgba(15,23,18,0.08) 58%, transparent 100%)",
                  }}
                />

                {/* Flipping overlay leaf during transition */}
                {flipping ? (
                  <div
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-y-0 z-20 hidden w-1/2 bg-[#f3f1ea] shadow-xl md:block",
                      flipping === "next"
                        ? "book-leaf-next right-0 origin-left"
                        : "book-leaf-prev left-0 origin-right",
                    )}
                  />
                ) : null}

                {/* Clickable page corners for tactile page turning */}
                {spread > 0 ? (
                  <button
                    type="button"
                    onClick={() => goSpread("prev")}
                    aria-label="Turn to previous spread"
                    className="absolute bottom-0 left-0 z-20 hidden size-14 cursor-pointer rounded-tr-2xl bg-transparent transition-colors hover:bg-[#141916]/5 md:block"
                  />
                ) : null}
                {spread < TOTAL_SPREADS - 1 ? (
                  <button
                    type="button"
                    onClick={() => goSpread("next")}
                    aria-label="Turn to next spread"
                    className="absolute right-0 bottom-0 z-20 hidden size-14 cursor-pointer rounded-tl-2xl bg-transparent transition-colors hover:bg-[#141916]/5 md:block"
                  />
                ) : null}

                {/* Left & Right Page Content per spread */}
                {spread === 0 ? (
                  <>
                    <div className="flex flex-col justify-between gap-6 border-b border-[#141916]/10 p-7 md:border-r md:border-b-0 md:p-10">
                      <div className="flex flex-col gap-4">
                        <p className="font-mono text-[10px] tracking-[0.22em] text-[#0f762e] uppercase">
                          01 · Executive Profile
                        </p>
                        <h3 className="font-display text-3xl leading-tight font-bold tracking-tight text-[#111813]">
                          Desi Armanda Sari
                        </h3>
                        <p className="font-mono text-xs text-[#b45309]">
                          System Analyst · Business System Improvement
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[#3c4a41]">
                          Industrial Engineering graduate (Universitas Diponegoro, GPA 3.60/4.00)
                          who connects how operations run on the ground with how business systems
                          are designed, built, and validated.
                        </p>
                        <p className="text-sm leading-relaxed text-[#3c4a41]">
                          Unlike improvements that stop at flowcharts, I carry operational diagnoses
                          into working systems — defining business rules, approval matrices, UML/ERD
                          models, and UAT scripts before rollout.
                        </p>
                      </div>
                      <p className="font-mono text-[10px] text-[#4a5a4f]">Page 01</p>
                    </div>
                    <div className="flex flex-col justify-between gap-6 p-7 md:p-10">
                      <div className="flex flex-col gap-5">
                        <p className="font-mono text-[10px] tracking-[0.22em] text-[#0f762e] uppercase">
                          Core Capabilities
                        </p>
                        <ul className="flex flex-col gap-4 text-sm">
                          <li className="border-b border-[#141916]/10 pb-3">
                            <p className="font-display font-semibold text-[#111813]">
                              System Analysis &amp; Specification
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-[#4a5a4f]">
                              As-Is/To-Be swimlanes, PIECES gap analysis, BRD/PRD/FSD, UML 2.5, 3NF
                              ERD, RBAC matrices, and UAT scripts.
                            </p>
                          </li>
                          <li className="border-b border-[#141916]/10 pb-3">
                            <p className="font-display font-semibold text-[#111813]">
                              Business Process Improvement
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-[#4a5a4f]">
                              Cycle-time waste diagnosis, Toyota Business Practices (TBP) root-cause
                              analysis, workload modeling, and workflow automation.
                            </p>
                          </li>
                          <li>
                            <p className="font-display font-semibold text-[#111813]">
                              System Development &amp; ERP Prototyping
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-[#4a5a4f]">
                              Internal web tools (Laravel, Django, Node.js, Streamlit, React), Odoo
                              18 Community extensions, and black-box / load testing.
                            </p>
                          </li>
                        </ul>
                      </div>
                      <p className="text-right font-mono text-[10px] text-[#4a5a4f]">Page 02</p>
                    </div>
                  </>
                ) : spread === 1 ? (
                  <>
                    <div className="flex flex-col justify-between gap-6 border-b border-[#141916]/10 p-7 md:border-r md:border-b-0 md:p-10">
                      <div className="flex flex-col gap-4">
                        <p className="font-mono text-[10px] tracking-[0.22em] text-[#0f762e] uppercase">
                          02 · Key Experience
                        </p>
                        <ul className="flex flex-col gap-3.5">
                          {experience.slice(0, 5).map((e) => (
                            <li
                              key={`${e.role}-${e.period}`}
                              className="border-b border-[#141916]/10 pb-2.5 last:border-b-0"
                            >
                              <p className="font-display text-sm font-semibold text-[#111813]">
                                {e.role}
                              </p>
                              <p className="font-mono text-[11px] text-[#0f762e]">
                                {e.organization}
                              </p>
                              <p className="font-mono text-[10px] text-[#4a5a4f]">{e.period}</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <p className="font-mono text-[10px] text-[#4a5a4f]">Page 03</p>
                    </div>
                    <div className="flex flex-col justify-between gap-6 p-7 md:p-10">
                      <div className="flex flex-col gap-4">
                        <p className="font-mono text-[10px] tracking-[0.22em] text-[#0f762e] uppercase">
                          Featured Verified Systems
                        </p>
                        <ul className="flex flex-col gap-4 text-xs leading-relaxed">
                          <li className="border-b border-[#141916]/10 pb-3">
                            <p className="font-display text-sm font-semibold text-[#111813]">
                              Keystone ERP v1.1.0
                            </p>
                            <p className="mt-1 text-[#4a5a4f]">
                              15 formal specs, 26 business rules, 312 automated Pest tests (11,049
                              assertions), 0 reconciliation discrepancies across 5,002 invoices.
                            </p>
                          </li>
                          <li className="border-b border-[#141916]/10 pb-3">
                            <p className="font-display text-sm font-semibold text-[#111813]">
                              Inventory System (Django)
                            </p>
                            <p className="mt-1 text-[#4a5a4f]">
                              Published in E-Journal Undip (Jun 2025). Performance lab reduced avg
                              latency by 97.3% (4,353 ms → 119.7 ms) and boosted throughput +470%.
                            </p>
                          </li>
                          <li>
                            <p className="font-display text-sm font-semibold text-[#111813]">
                              Overtime &amp; FPTK Systems (Cimory)
                            </p>
                            <p className="mt-1 text-[#4a5a4f]">
                              Automated HR overtime recaps from ~4 hours to ~5 minutes; centralized
                              recruitment sourcing across 5 business units.
                            </p>
                          </li>
                        </ul>
                      </div>
                      <p className="text-right font-mono text-[10px] text-[#4a5a4f]">Page 04</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex flex-col justify-between gap-6 border-b border-[#141916]/10 p-7 md:border-r md:border-b-0 md:p-10">
                      <div className="flex flex-col gap-5">
                        <p className="font-mono text-[10px] tracking-[0.22em] text-[#0f762e] uppercase">
                          03 · Stack &amp; Credentials
                        </p>
                        <div>
                          <p className="font-display text-sm font-semibold text-[#111813]">
                            Technical Stack
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#4a5a4f]">
                            Python, Django, Streamlit, PHP, Laravel 13, TypeScript, React 19,
                            Node.js, PostgreSQL, MySQL, Odoo 18 CE, Docker, Power BI, Excel VBA /
                            Power Query, Visio, UAT, k6.
                          </p>
                        </div>
                        {languages.length > 0 ? (
                          <div>
                            <p className="font-display text-sm font-semibold text-[#111813]">
                              Languages
                            </p>
                            <ul className="mt-1 flex flex-col gap-1 text-xs text-[#4a5a4f]">
                              {languages.map((l) => (
                                <li key={l.language}>
                                  <strong className="text-[#111813]">{l.language}</strong> —{" "}
                                  {l.level}
                                  {l.evidence ? ` (${l.evidence})` : ""}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : null}
                        {certifications.length > 0 ? (
                          <div>
                            <p className="font-display text-sm font-semibold text-[#111813]">
                              Certifications
                            </p>
                            <ul className="mt-1 flex flex-col gap-1 text-xs text-[#4a5a4f]">
                              {certifications.map((c) => (
                                <li key={c.name}>
                                  <strong className="text-[#111813]">{c.name}</strong> · {c.issuer}{" "}
                                  ({c.year})
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : null}
                      </div>
                      <p className="font-mono text-[10px] text-[#4a5a4f]">Page 05</p>
                    </div>
                    <div className="flex flex-col items-start justify-between gap-6 bg-[#f3f1ea]/70 p-7 md:p-10">
                      <div className="flex flex-col gap-4">
                        <p className="font-mono text-[10px] tracking-[0.22em] text-[#0f762e] uppercase">
                          Full Document
                        </p>
                        <h3 className="font-display text-2xl font-bold text-[#111813]">
                          Take the complete CV with you.
                        </h3>
                        <p className="text-sm leading-relaxed text-[#4a5a4f]">
                          Includes full role highlights, education achievements, publications, and
                          direct contact information in print-ready A4 PDF format.
                        </p>
                      </div>

                      <div className="flex w-full flex-col gap-3">
                        {cvPdf ? (
                          <a
                            href={cvPdf}
                            download="desi-armanda-sari-cv.pdf"
                            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#111813] px-6 py-3 font-mono text-xs font-medium tracking-wider text-[#faf9f6] uppercase transition-colors hover:bg-[#0f762e]"
                          >
                            <Download aria-hidden="true" className="size-4" />
                            Download Full PDF CV
                          </a>
                        ) : null}
                        <Link
                          href="/cv"
                          onClick={() => setOpen(false)}
                          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[#141916]/25 px-6 py-2.5 font-mono text-xs font-medium text-[#111813] transition-colors hover:border-[#b45309] hover:text-[#b45309]"
                        >
                          Open Full Interactive /cv Page
                          <ArrowRight aria-hidden="true" className="size-3.5" />
                        </Link>
                      </div>
                      <p className="self-end font-mono text-[10px] text-[#4a5a4f]">Page 06</p>
                    </div>
                  </>
                )}
              </div>

              {/* Spread pagination */}
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => goSpread("prev")}
                  disabled={spread === 0 || !!flipping}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-4 py-2 font-mono text-xs text-white transition-colors hover:border-[#ffb200] disabled:opacity-35"
                >
                  <ChevronLeft aria-hidden="true" className="size-4" />
                  Prev
                </button>
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: TOTAL_SPREADS }).map((_, i) => (
                    <span
                      key={i}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300",
                        i === spread ? "w-6 bg-[#ffb200]" : "w-1.5 bg-white/30",
                      )}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => goSpread("next")}
                  disabled={spread === TOTAL_SPREADS - 1 || !!flipping}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-4 py-2 font-mono text-xs text-white transition-colors hover:border-[#ffb200] disabled:opacity-35"
                >
                  Next
                  <ChevronRight aria-hidden="true" className="size-4" />
                </button>
              </div>
            </div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>

      <p className="text-meta text-muted inline-flex items-center gap-1.5 text-xs">
        Click cover to open
        <ArrowRight aria-hidden="true" className="text-amber size-3.5" />
      </p>
    </div>
  );
}

export { CvBook3D };
