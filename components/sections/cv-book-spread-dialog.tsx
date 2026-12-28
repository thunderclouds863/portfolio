"use client";

import { ArrowRight, ChevronLeft, ChevronRight, Download, XIcon } from "lucide-react";
import Link from "next/link";
import { Dialog as DialogPrimitive } from "radix-ui";
import { useRef, useState, type PointerEvent } from "react";

import { useIdDict } from "@/lib/i18n/locale";
import { cn } from "@/lib/utils";

type CvBookSpreadDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  cvPdf: string | null;
  languages: readonly { language: string; level: string; evidence?: string }[];
  certifications: readonly { name: string; issuer: string; year: string }[];
  experience: readonly { role: string; roleId?: string; organization: string; period: string }[];
};

const TOTAL_SPREADS = 3;

/**
 * Lazy-loaded interactive 3D page-flipping CV spread dialog.
 * Works across both desktop (two-page open spread + center gutter + 3D leaf turn)
 * and mobile (bound left spine + full-leaf 3D turn + swipe & corner curls).
 */
function CvBookSpreadDialog({
  open,
  onOpenChange,
  cvPdf,
  languages,
  certifications,
  experience,
}: CvBookSpreadDialogProps) {
  const idDict = useIdDict();
  const b = idDict?.cvBook;
  const [spread, setSpread] = useState(0);
  const [flipping, setFlipping] = useState<"next" | "prev" | null>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  function goSpread(dir: "next" | "prev") {
    if (flipping) return;
    const next = dir === "next" ? Math.min(TOTAL_SPREADS - 1, spread + 1) : Math.max(0, spread - 1);
    if (next === spread) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setSpread(next);
      return;
    }

    setFlipping(dir);
    window.setTimeout(() => {
      setSpread(next);
      setFlipping(null);
    }, 320);
  }

  function onBookPointerDown(e: PointerEvent<HTMLDivElement>) {
    swipeStartRef.current = { x: e.clientX, y: e.clientY };
  }

  function onBookPointerUp(e: PointerEvent<HTMLDivElement>) {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) goSpread("next");
      else goSpread("prev");
    }
  }

  return (
    <DialogPrimitive.Root
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        if (next) {
          setSpread(0);
          setFlipping(null);
        }
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="bg-bg/85 data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out fixed inset-0 z-300 backdrop-blur-md" />
        <DialogPrimitive.Content
          data-cv-book-spread=""
          className="fixed inset-0 z-300 flex items-center justify-center p-3 sm:p-5 md:p-8"
        >
          <div
            className="relative flex w-full max-w-4xl flex-col gap-3 sm:gap-4"
            style={{ perspective: "2200px" }}
          >
            {/* Top modal bar */}
            <div className="flex items-center justify-between gap-4 text-white">
              <div className="flex items-center gap-3">
                <DialogPrimitive.Title className="font-mono text-xs tracking-widest text-white/90 uppercase">
                  {b?.titlePrefix ?? "Curriculum Vitae — Spread"} {spread + 1} / {TOTAL_SPREADS}
                </DialogPrimitive.Title>
                <DialogPrimitive.Description className="sr-only">
                  Interactive 3D page-flipping Curriculum Vitae spread for Desi Armanda Sari.
                </DialogPrimitive.Description>
              </div>
              <DialogPrimitive.Close
                aria-label={b?.close ?? "Close CV book"}
                className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white transition-colors hover:border-[#ffb200]"
              >
                <XIcon aria-hidden="true" className="size-4" />
              </DialogPrimitive.Close>
            </div>

            {/* Open Book Spread (3D spine on left for mobile, center spine on md+) */}
            <div
              onPointerDown={onBookPointerDown}
              onPointerUp={onBookPointerUp}
              className="book-open-anim relative grid max-h-[74dvh] grid-cols-1 overflow-x-hidden overflow-y-auto rounded-l-md rounded-r-2xl border-4 border-l-[8px] border-[#151e18] bg-[#faf9f6] text-[#141916] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.85)] md:grid-cols-2 md:overflow-hidden md:rounded-2xl md:border-l-4"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Mobile left-spine inner shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 md:hidden"
                style={{
                  background:
                    "linear-gradient(to right, rgba(15,23,18,0.16) 0%, rgba(15,23,18,0.05) 45%, transparent 100%)",
                }}
              />

              {/* Realistic center binding gutter shadow (desktop) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 z-10 hidden w-12 -translate-x-1/2 md:block"
                style={{
                  background:
                    "linear-gradient(to right, transparent 0%, rgba(15,23,18,0.08) 42%, rgba(15,23,18,0.18) 50%, rgba(15,23,18,0.08) 58%, transparent 100%)",
                }}
              />

              {/* Flipping 3D paper leaf overlay (visible on BOTH mobile and desktop!) */}
              {flipping ? (
                <div
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-y-0 z-30 shadow-2xl",
                    // Mobile: full-width leaf anchored to left spine; Desktop: half-width leaf anchored to center spine
                    flipping === "next"
                      ? "book-leaf-next inset-0 origin-left md:right-0 md:left-auto md:w-1/2"
                      : "book-leaf-prev inset-0 origin-left md:right-auto md:left-0 md:w-1/2 md:origin-right",
                  )}
                  style={{
                    background:
                      "linear-gradient(105deg, #ebe7dc 0%, #faf9f6 42%, #f1eee5 76%, #ded8ca 100%)",
                  }}
                >
                  <div className="flex h-full flex-col justify-between p-8 opacity-40">
                    <span className="h-px w-24 bg-[#141916]/25" />
                    <span className="self-end font-mono text-[10px] text-[#4a5a4f]">
                      turning page...
                    </span>
                  </div>
                </div>
              ) : null}

              {/* Tactile clickable dog-ear corners on BOTH mobile and desktop */}
              {spread > 0 ? (
                <button
                  type="button"
                  onClick={() => goSpread("prev")}
                  aria-label="Turn to previous spread"
                  className="group/corner absolute bottom-0 left-0 z-20 size-12 cursor-pointer overflow-hidden rounded-tr-xl bg-transparent focus-visible:outline-none md:size-14"
                >
                  <span
                    aria-hidden="true"
                    className="block size-full origin-bottom-left transition-transform duration-200 group-hover/corner:scale-110"
                    style={{
                      background:
                        "linear-gradient(45deg, rgba(15,23,18,0.12) 0%, rgba(15,23,18,0.06) 46%, transparent 50%)",
                    }}
                  />
                </button>
              ) : null}
              {spread < TOTAL_SPREADS - 1 ? (
                <button
                  type="button"
                  onClick={() => goSpread("next")}
                  aria-label="Turn to next spread"
                  className="group/corner absolute right-0 bottom-0 z-20 size-12 cursor-pointer overflow-hidden rounded-tl-xl bg-transparent focus-visible:outline-none md:size-14"
                >
                  <span
                    aria-hidden="true"
                    className="block size-full origin-bottom-right transition-transform duration-200 group-hover/corner:scale-110"
                    style={{
                      background:
                        "linear-gradient(-45deg, rgba(180,83,9,0.22) 0%, rgba(15,23,18,0.08) 46%, transparent 50%)",
                    }}
                  />
                </button>
              ) : null}

              {/* Left & Right Page Content per spread */}
              {spread === 0 ? (
                <>
                  <div className="flex flex-col justify-between gap-6 border-b border-[#141916]/10 p-6 pl-8 md:border-r md:border-b-0 md:p-10">
                    <div className="flex flex-col gap-4">
                      <p className="font-mono text-[10px] tracking-[0.22em] text-[#0f762e] uppercase">
                        {b?.p1Eyebrow ?? "01 · Executive Profile"}
                      </p>
                      <h3 className="font-display text-3xl leading-tight font-bold tracking-tight text-[#111813]">
                        Desi Armanda Sari
                      </h3>
                      <p className="font-mono text-xs text-[#b45309]">
                        {b?.p1Sub ?? "System Analyst · Business System Improvement"}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#3c4a41]">
                        {b?.p1Body1 ??
                          "Industrial Engineering graduate (Universitas Diponegoro, GPA 3.60/4.00) who connects how operations run on the ground with how business systems are designed, built, and validated."}
                      </p>
                      <p className="text-sm leading-relaxed text-[#3c4a41]">
                        {b?.p1Body2 ??
                          "Unlike improvements that stop at flowcharts, I carry operational diagnoses into working systems — defining business rules, approval matrices, UML/ERD models, and UAT scripts before rollout."}
                      </p>
                    </div>
                    <p className="font-mono text-[10px] text-[#4a5a4f]">
                      {b ? "Halaman 01" : "Page 01"}
                    </p>
                  </div>
                  <div className="flex flex-col justify-between gap-6 p-6 pl-8 md:p-10">
                    <div className="flex flex-col gap-5">
                      <p className="font-mono text-[10px] tracking-[0.22em] text-[#0f762e] uppercase">
                        {b?.p2Eyebrow ?? "Core Capabilities"}
                      </p>
                      <ul className="flex flex-col gap-4 text-sm">
                        <li className="border-b border-[#141916]/10 pb-3">
                          <p className="font-display font-semibold text-[#111813]">
                            {b
                              ? "Analisis Sistem & Spesifikasi"
                              : "System Analysis & Specification"}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#4a5a4f]">
                            {b
                              ? "Swimlane As-Is/To-Be, analisis kesenjangan PIECES, BRD/PRD/FSD, UML 2.5, ERD 3NF, matriks RBAC, dan skrip UAT."
                              : "As-Is/To-Be swimlanes, PIECES gap analysis, BRD/PRD/FSD, UML 2.5, 3NF ERD, RBAC matrices, and UAT scripts."}
                          </p>
                        </li>
                        <li className="border-b border-[#141916]/10 pb-3">
                          <p className="font-display font-semibold text-[#111813]">
                            {b ? "Perbaikan Proses Bisnis" : "Business Process Improvement"}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#4a5a4f]">
                            {b
                              ? "Diagnosis pemborosan waktu siklus, analisis akar masalah Toyota Business Practices (TBP), pemodelan beban kerja, dan otomasi alur kerja."
                              : "Cycle-time waste diagnosis, Toyota Business Practices (TBP) root-cause analysis, workload modeling, and workflow automation."}
                          </p>
                        </li>
                        <li>
                          <p className="font-display font-semibold text-[#111813]">
                            {b
                              ? "Pengembangan Sistem & Prototipe ERP"
                              : "System Development & ERP Prototyping"}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#4a5a4f]">
                            {b
                              ? "Aplikasi web internal (Laravel, Django, Node.js, Streamlit, React), ekstensi Odoo 18 Community, serta uji black-box dan uji beban."
                              : "Internal web tools (Laravel, Django, Node.js, Streamlit, React), Odoo 18 Community extensions, and black-box / load testing."}
                          </p>
                        </li>
                      </ul>
                    </div>
                    <p className="text-right font-mono text-[10px] text-[#4a5a4f]">
                      {b ? "Halaman 02" : "Page 02"}
                    </p>
                  </div>
                </>
              ) : spread === 1 ? (
                <>
                  <div className="flex flex-col justify-between gap-6 border-b border-[#141916]/10 p-6 pl-8 md:border-r md:border-b-0 md:p-10">
                    <div className="flex flex-col gap-4">
                      <p className="font-mono text-[10px] tracking-[0.22em] text-[#0f762e] uppercase">
                        {b?.p3Eyebrow ?? "02 · Key Experience"}
                      </p>
                      <ul className="flex flex-col gap-3.5">
                        {experience.slice(0, 5).map((e) => (
                          <li
                            key={`${e.role}-${e.period}`}
                            className="border-b border-[#141916]/10 pb-2.5 last:border-b-0"
                          >
                            <p className="font-display text-sm font-semibold text-[#111813]">
                              {b && e.roleId ? e.roleId : e.role}
                            </p>
                            <p className="font-mono text-[11px] text-[#0f762e]">{e.organization}</p>
                            <p className="font-mono text-[10px] text-[#4a5a4f]">{e.period}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="font-mono text-[10px] text-[#4a5a4f]">
                      {b ? "Halaman 03" : "Page 03"}
                    </p>
                  </div>
                  <div className="flex flex-col justify-between gap-6 p-6 pl-8 md:p-10">
                    <div className="flex flex-col gap-4">
                      <p className="font-mono text-[10px] tracking-[0.22em] text-[#0f762e] uppercase">
                        {b?.p4Eyebrow ?? "Featured Verified Systems"}
                      </p>
                      <ul className="flex flex-col gap-4 text-xs leading-relaxed">
                        <li className="border-b border-[#141916]/10 pb-3">
                          <p className="font-display text-sm font-semibold text-[#111813]">
                            Keystone ERP v1.1.0
                          </p>
                          <p className="mt-1 text-[#4a5a4f]">
                            {b
                              ? "15 spesifikasi formal, 26 aturan bisnis, 312 tes otomatis Pest (11.049 asersi), 0 selisih rekonsiliasi pada 5.002 faktur."
                              : "15 formal specs, 26 business rules, 312 automated Pest tests (11,049 assertions), 0 reconciliation discrepancies across 5,002 invoices."}
                          </p>
                        </li>
                        <li className="border-b border-[#141916]/10 pb-3">
                          <p className="font-display text-sm font-semibold text-[#111813]">
                            Inventory System (Django)
                          </p>
                          <p className="mt-1 text-[#4a5a4f]">
                            {b
                              ? "Terbit di E-Journal Undip (Jun 2025). Lab performa memangkas latensi rata-rata 97,3% (4.353 ms → 119,7 ms) dan meningkatkan throughput +470%."
                              : "Published in E-Journal Undip (Jun 2025). Performance lab reduced avg latency by 97.3% (4,353 ms → 119.7 ms) and boosted throughput +470%."}
                          </p>
                        </li>
                        <li>
                          <p className="font-display text-sm font-semibold text-[#111813]">
                            {b
                              ? "Sistem Lembur & FPTK (Cimory)"
                              : "Overtime & FPTK Systems (Cimory)"}
                          </p>
                          <p className="mt-1 text-[#4a5a4f]">
                            {b
                              ? "Mengotomasi rekap lembur HR dari ~4 jam menjadi ~5 menit; memusatkan database sourcing rekrutmen lintas 5 unit bisnis."
                              : "Automated HR overtime recaps from ~4 hours to ~5 minutes; centralized recruitment sourcing across 5 business units."}
                          </p>
                        </li>
                      </ul>
                    </div>
                    <p className="text-right font-mono text-[10px] text-[#4a5a4f]">
                      {b ? "Halaman 04" : "Page 04"}
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex flex-col justify-between gap-6 border-b border-[#141916]/10 p-6 pl-8 md:border-r md:border-b-0 md:p-10">
                    <div className="flex flex-col gap-5">
                      <p className="font-mono text-[10px] tracking-[0.22em] text-[#0f762e] uppercase">
                        {b?.p5Eyebrow ?? "03 · Stack & Credentials"}
                      </p>
                      <div>
                        <p className="font-display text-sm font-semibold text-[#111813]">
                          {b ? "Teknologi Utama" : "Technical Stack"}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#4a5a4f]">
                          Python, Django, Streamlit, PHP, Laravel 13, TypeScript, React 19, Node.js,
                          PostgreSQL, MySQL, Odoo 18 CE, Docker, Power BI, Excel VBA / Power Query,
                          Visio, UAT, k6.
                        </p>
                      </div>
                      {languages.length > 0 ? (
                        <div>
                          <p className="font-display text-sm font-semibold text-[#111813]">
                            {b ? "Bahasa" : "Languages"}
                          </p>
                          <ul className="mt-1 flex flex-col gap-1 text-xs text-[#4a5a4f]">
                            {languages.map((l) => (
                              <li key={l.language}>
                                <strong className="text-[#111813]">{l.language}</strong> — {l.level}
                                {l.evidence ? ` (${l.evidence})` : ""}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                      {certifications.length > 0 ? (
                        <div>
                          <p className="font-display text-sm font-semibold text-[#111813]">
                            {b ? "Sertifikasi" : "Certifications"}
                          </p>
                          <ul className="mt-1 flex flex-col gap-1 text-xs text-[#4a5a4f]">
                            {certifications.map((c) => (
                              <li key={c.name}>
                                <strong className="text-[#111813]">{c.name}</strong> · {c.issuer} (
                                {c.year})
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </div>
                    <p className="font-mono text-[10px] text-[#4a5a4f]">
                      {b ? "Halaman 05" : "Page 05"}
                    </p>
                  </div>
                  <div className="flex flex-col items-start justify-between gap-6 bg-[#f3f1ea]/70 p-6 pl-8 md:p-10">
                    <div className="flex flex-col gap-4">
                      <p className="font-mono text-[10px] tracking-[0.22em] text-[#0f762e] uppercase">
                        {b?.p6Eyebrow ?? "Full Document"}
                      </p>
                      <h3 className="font-display text-2xl font-bold text-[#111813]">
                        {b?.p6Title ?? "Take the complete CV with you."}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#4a5a4f]">
                        {b?.p6Body ??
                          "Includes full role highlights, education achievements, publications, and direct contact information in print-ready A4 PDF format."}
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
                          {b?.downloadPdf ?? "Download Full PDF CV"}
                        </a>
                      ) : null}
                      <Link
                        href="/cv"
                        onClick={() => onOpenChange(false)}
                        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[#141916]/25 px-6 py-2.5 font-mono text-xs font-medium text-[#111813] transition-colors hover:border-[#b45309] hover:text-[#b45309]"
                      >
                        {b?.openFullCv ?? "Open Full Interactive /cv Page"}
                        <ArrowRight aria-hidden="true" className="size-3.5" />
                      </Link>
                    </div>
                    <p className="self-end font-mono text-[10px] text-[#4a5a4f]">
                      {b ? "Halaman 06" : "Page 06"}
                    </p>
                  </div>
                </>
              )}
            </div>

            {/* Spread pagination + swipe hint on mobile */}
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => goSpread("prev")}
                  disabled={spread === 0 || !!flipping}
                  className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-4 py-2 font-mono text-xs text-white transition-colors hover:border-[#ffb200] disabled:opacity-35"
                >
                  <ChevronLeft aria-hidden="true" className="size-4" />
                  {b?.prev ?? "Prev"}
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
                  className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-4 py-2 font-mono text-xs text-white transition-colors hover:border-[#ffb200] disabled:opacity-35"
                >
                  {b?.next ?? "Next"}
                  <ChevronRight aria-hidden="true" className="size-4" />
                </button>
              </div>
              <p className="font-mono text-[10px] text-white/60 md:hidden">
                {b?.swipeHint ?? "Swipe or tap corner curl to flip page"}
              </p>
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

export { CvBookSpreadDialog };
