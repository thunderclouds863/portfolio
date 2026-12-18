"use client";

import { Maximize2Icon } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const LazyZoomableFigureDialog = dynamic(
  () => import("./zoomable-figure-dialog").then((m) => m.ZoomableFigureDialog),
  { ssr: false },
);

type ZoomableFigureProps = {
  src: string;
  alt: string;
  caption?: string;
  /** "Diagram" or "Figure", used in the button and dialog labels. */
  kind?: string;
};

/**
 * FR-PD-03: an image or process diagram with click-to-enlarge. The thumbnail is
 * a real button (keyboard + screen reader); Radix Dialog loads on demand.
 */
function ZoomableFigure({ src, alt, caption, kind = "Figure" }: ZoomableFigureProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (wasOpenRef.current && !open) triggerRef.current?.focus();
    wasOpenRef.current = open;
  }, [open]);

  return (
    <figure className="my-8">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`Enlarge ${kind.toLowerCase()}: ${alt}`}
        onClick={() => setOpen(true)}
        className="bg-panel border-green-dim hover:border-amber group relative block aspect-video w-full border-2"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1200px) 760px, 100vw"
          className="object-contain p-2"
        />
        <span
          aria-hidden="true"
          className="bg-bg border-green-dim text-green group-hover:text-amber absolute right-2 bottom-2 flex size-9 items-center justify-center border"
        >
          <Maximize2Icon className="size-4" />
        </span>
      </button>
      {open ? (
        <LazyZoomableFigureDialog
          open={open}
          onOpenChange={setOpen}
          src={src}
          alt={alt}
          caption={caption}
          kind={kind}
        />
      ) : null}
      {caption ? <figcaption className="text-meta text-muted mt-2">{caption}</figcaption> : null}
    </figure>
  );
}

export { ZoomableFigure };
