"use client";

import Image from "next/image";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

type ZoomableFigureDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  src: string;
  alt: string;
  caption?: string;
  kind: string;
};

function ZoomableFigureDialog({
  open,
  onOpenChange,
  src,
  alt,
  caption,
  kind,
}: ZoomableFigureDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-[min(1100px,calc(100vw-2rem))]"
        closeLabel={`Close ${kind.toLowerCase()}`}
      >
        <DialogTitle>{caption || kind}</DialogTitle>
        <DialogDescription className="sr-only">{alt}</DialogDescription>
        <div className="relative mt-4 aspect-[4/3] w-full">
          <Image src={src} alt={alt} fill sizes="100vw" className="object-contain" />
        </div>
      </DialogContent>
    </Dialog>
  );
}

export { ZoomableFigureDialog };
