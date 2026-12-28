"use client";

import { ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";
import { useState, type PointerEvent } from "react";

import { useIdDict } from "@/lib/i18n/locale";

const LazyCvBookSpreadDialog = dynamic(
  () => import("./cv-book-spread-dialog").then((m) => m.CvBookSpreadDialog),
  { ssr: false },
);

type CvBookProps = {
  cvPdf: string | null;
  languages: readonly { language: string; level: string; evidence?: string }[];
  certifications: readonly { name: string; issuer: string; year: string }[];
  experience: readonly { role: string; roleId?: string; organization: string; period: string }[];
};

/**
 * True 3D Page-Flipping Hardcover CV Book (Phase 3).
 * Closed: obsidian/forest matte hardcover with recessed spine crease, layered paper edges,
 * foil-stamped typography, and smooth pointer-driven 3D tilt (perspective: 1800px).
 * Open: lazy-loaded Radix Dialog displaying a real CSS 3D rotateY(-180deg) opened two-page
 * light cream paper spread (#FAF9F6) with center binding gutter shadow and 3 flippable spreads.
 */
function CvBook3D({ cvPdf, languages, certifications, experience }: CvBookProps) {
  const idDict = useIdDict();
  const [open, setOpen] = useState(false);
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

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        type="button"
        onClick={() => setOpen(true)}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        data-cv-book-trigger=""
        aria-expanded={open}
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
            {/* Subtle bottom-right interactive page-corner cue */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 size-7 opacity-65 transition-transform duration-300 group-hover:scale-125"
              style={{
                background:
                  "linear-gradient(-45deg, rgba(250,249,246,0.22) 0%, rgba(255,178,0,0.24) 48%, transparent 52%)",
              }}
            />
          </div>
        </div>
      </button>

      {open ? (
        <LazyCvBookSpreadDialog
          open={open}
          onOpenChange={setOpen}
          cvPdf={cvPdf}
          languages={languages}
          certifications={certifications}
          experience={experience}
        />
      ) : null}

      <p className="text-meta text-muted inline-flex items-center gap-1.5 text-xs">
        {idDict?.contact.clickCover ?? "Click cover to open"}
        <ArrowRight aria-hidden="true" className="text-amber size-3.5" />
      </p>
    </div>
  );
}

export { CvBook3D };
