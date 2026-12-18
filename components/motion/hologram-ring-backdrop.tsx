"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

type HologramRingBackdropProps = {
  className?: string;
  density?: "subtle" | "focal";
};

function HologramRingBackdrop({ className, density = "subtle" }: HologramRingBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ringCount = density === "focal" ? 4 : 3;
    const dotsPerRing = density === "focal" ? 28 : 20;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const draw = (timeMs: number) => {
      const t = reducedMotion ? 0 : timeMs * 0.00045;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const baseRadius = Math.min(width, height) * 0.34;

      // Subtle emerald & amber ambient depth glow
      const glow = ctx.createRadialGradient(cx, cy, baseRadius * 0.1, cx, cy, baseRadius * 1.45);
      glow.addColorStop(0, "rgba(255, 178, 0, 0.10)");
      glow.addColorStop(0.55, "rgba(44, 255, 86, 0.07)");
      glow.addColorStop(1, "rgba(11, 20, 13, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      for (let r = 0; r < ringCount; r++) {
        const radius = baseRadius * (0.48 + r * 0.24);
        const tilt = 0.42 + r * 0.14;
        const dir = r % 2 === 0 ? 1 : -1;
        const speed = (0.55 + r * 0.18) * dir;

        // Faint orbital ring
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * 0.25 * dir);
        ctx.scale(1, tilt);
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.strokeStyle =
          r === ringCount - 1 ? "rgba(255, 178, 0, 0.22)" : "rgba(44, 255, 86, 0.16)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();

        // Particle ring nodes
        for (let i = 0; i < dotsPerRing; i++) {
          const angle = (i / dotsPerRing) * Math.PI * 2 + t * speed;
          const x = cx + Math.cos(angle) * radius;
          const y = cy + Math.sin(angle) * radius * tilt;
          const isAmber = (i + r) % 7 === 0;
          const dotSize = isAmber ? 2.2 : 1.5;

          ctx.beginPath();
          ctx.arc(x, y, dotSize, 0, Math.PI * 2);
          ctx.fillStyle = isAmber ? "rgba(255, 178, 0, 0.85)" : "rgba(44, 255, 86, 0.65)";
          ctx.fill();
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("pointer-events-none h-full w-full", className)}
    />
  );
}

export { HologramRingBackdrop };
