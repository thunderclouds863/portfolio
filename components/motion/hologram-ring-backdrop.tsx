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
    const dotsPerRing = density === "focal" ? 32 : 24;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const isLightTheme = () => {
      const root = document.documentElement;
      if (root.dataset.theme === "light" || root.classList.contains("light")) return true;
      if (root.dataset.theme === "dark" || root.classList.contains("dark")) return false;
      return window.matchMedia("(prefers-color-scheme: light)").matches;
    };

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
      const light = isLightTheme();
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      // Pakai proporsi lebar agar tidak mengecil di header pendek
      const baseRadius = Math.min(
        Math.max(width * 0.32, height * 0.62),
        Math.max(width, height) * 0.52,
      );

      const glow = ctx.createRadialGradient(cx, cy, baseRadius * 0.08, cx, cy, baseRadius * 1.35);
      if (light) {
        glow.addColorStop(0, "rgba(217, 119, 6, 0.14)");
        glow.addColorStop(0.55, "rgba(5, 150, 105, 0.10)");
        glow.addColorStop(1, "rgba(255, 255, 255, 0)");
      } else {
        glow.addColorStop(0, "rgba(255, 178, 0, 0.14)");
        glow.addColorStop(0.55, "rgba(44, 255, 86, 0.10)");
        glow.addColorStop(1, "rgba(11, 20, 13, 0)");
      }
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      for (let r = 0; r < ringCount; r++) {
        const radius = baseRadius * (0.52 + r * 0.24);
        const tilt = 0.44 + r * 0.12;
        const dir = r % 2 === 0 ? 1 : -1;
        const speed = (0.55 + r * 0.18) * dir;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * 0.22 * dir);
        ctx.scale(1, tilt);
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.strokeStyle =
          r === ringCount - 1
            ? light
              ? "rgba(180, 83, 9, 0.34)"
              : "rgba(255, 178, 0, 0.32)"
            : light
              ? "rgba(4, 120, 87, 0.28)"
              : "rgba(44, 255, 86, 0.24)";
        ctx.lineWidth = 1.15;
        ctx.stroke();
        ctx.restore();

        for (let i = 0; i < dotsPerRing; i++) {
          const angle = (i / dotsPerRing) * Math.PI * 2 + t * speed;
          const x = cx + Math.cos(angle) * radius;
          const y = cy + Math.sin(angle) * radius * tilt;
          const isAmber = (i + r) % 7 === 0;
          const dotSize = isAmber ? 2.4 : 1.7;

          ctx.beginPath();
          ctx.arc(x, y, dotSize, 0, Math.PI * 2);
          ctx.fillStyle = isAmber
            ? light
              ? "rgba(180, 83, 9, 0.85)"
              : "rgba(255, 178, 0, 0.9)"
            : light
              ? "rgba(4, 120, 87, 0.72)"
              : "rgba(44, 255, 86, 0.75)";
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
