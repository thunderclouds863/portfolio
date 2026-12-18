"use client";

import { useEffect, useRef, type RefObject } from "react";

type ScrollFrameCanvasProps = {
  progressRef: RefObject<number>;
  basePath: string;
  frameCount: number;
  prefix?: string;
  ext?: string;
  className?: string;
};

function frameUrl(basePath: string, prefix: string, index: number, ext: string) {
  return `${basePath}/${prefix}${String(index + 1).padStart(3, "0")}.${ext}`;
}

function ScrollFrameCanvas({
  progressRef,
  basePath,
  frameCount,
  prefix = "frame_",
  ext = "webp",
  className = "pointer-events-none absolute inset-0 h-full w-full",
}: ScrollFrameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || frameCount <= 0) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const images: (HTMLImageElement | null)[] = new Array(frameCount).fill(null);

    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = false;
    let preloaded = false;
    let smoothProgress = progressRef.current ?? 0;
    let lastDrawnIdx = -1;
    let rafId = 0;

    function drawCover(img: HTMLImageElement) {
      if (!ctx || width <= 1 || height <= 1 || img.naturalWidth === 0) return;
      const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(img, (width - dw) * 0.5, (height - dh) * 0.5, dw, dh);
    }

    function findNearestLoaded(targetIdx: number): HTMLImageElement | null {
      const exact = images[targetIdx];
      if (exact && exact.complete && exact.naturalWidth > 0) return exact;
      for (let offset = 1; offset < frameCount; offset += 1) {
        const prev = images[targetIdx - offset];
        if (prev && prev.complete && prev.naturalWidth > 0) return prev;
        const next = images[targetIdx + offset];
        if (next && next.complete && next.naturalWidth > 0) return next;
      }
      return null;
    }

    function loadFrame(index: number) {
      if (images[index]) return;
      const img = new Image();
      img.decoding = "async";
      img.src = frameUrl(basePath, prefix, index, ext);
      img.onload = () => {
        if (index === 0 && lastDrawnIdx === -1) {
          drawCover(img);
          lastDrawnIdx = 0;
        }
      };
      images[index] = img;
    }

    function preloadAll() {
      if (preloaded || reducedMotion) return;
      preloaded = true;
      for (let i = 0; i < frameCount; i += 4) loadFrame(i);
      window.setTimeout(() => {
        for (let i = 0; i < frameCount; i += 1) {
          if (i % 4 !== 0) loadFrame(i);
        }
      }, 120);
    }

    function resize() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      lastDrawnIdx = -1;
      const img = findNearestLoaded(Math.round(smoothProgress * (frameCount - 1)));
      if (img) drawCover(img);
    }

    function loop() {
      if (isVisible) {
        const target = Math.min(1, Math.max(0, progressRef.current ?? 0));
        smoothProgress += (target - smoothProgress) * 0.16;
        const idx = Math.min(
          frameCount - 1,
          Math.max(0, Math.round(smoothProgress * (frameCount - 1))),
        );
        if (idx !== lastDrawnIdx) {
          const img = findNearestLoaded(idx);
          if (img) {
            drawCover(img);
            lastDrawnIdx = idx;
          }
        }
      }
      if (!reducedMotion) rafId = window.requestAnimationFrame(loop);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible) preloadAll();
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(canvas);

    resize();
    loadFrame(0);
    window.addEventListener("resize", resize);
    if (!reducedMotion) rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      observer.disconnect();
    };
  }, [progressRef, basePath, frameCount, prefix, ext]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}

export { ScrollFrameCanvas };
