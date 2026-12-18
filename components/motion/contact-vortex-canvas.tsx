"use client";

import { useEffect, useRef } from "react";

type Particle = {
  angle: number;
  radius: number;
  speed: number;
  size: number;
  tilt: number;
  amber: boolean;
  alpha: number;
};

function ContactVortexCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let theme: "dark" | "light" =
      document.documentElement.dataset.theme === "light" ? "light" : "dark";

    const mo = new MutationObserver(() => {
      theme = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    });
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

    // Seed deterministic accretion-disk particles
    const COUNT = 220;
    const particles: Particle[] = Array.from({ length: COUNT }, (_, i) => {
      const t = i / COUNT;
      const ring = 0.22 + Math.pow(t, 0.72) * 0.78;
      return {
        angle: (i * 2.399963) % (Math.PI * 2),
        radius: ring,
        speed: (0.14 + (1 - ring) * 0.42) * (i % 2 === 0 ? 1 : 0.85),
        size: 0.9 + ((i * 7) % 10) * 0.14,
        tilt: 0.34 + ((i * 13) % 7) * 0.025,
        amber: i % 9 === 0,
        alpha: 0.25 + (1 - ring) * 0.55,
      };
    });

    let rafId = 0;
    let last = performance.now();

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      ctx.clearRect(0, 0, width, height);

      const isLight = theme === "light";
      const cx = width >= 1024 ? width * 0.72 : width * 0.5;
      const cy = height * 0.52;
      const maxR = Math.min(width * 0.55, height * 0.62, 460);

      // Soft gravitational core halo
      const halo = ctx.createRadialGradient(cx, cy, maxR * 0.08, cx, cy, maxR * 1.05);
      if (isLight) {
        halo.addColorStop(0, "rgba(15, 118, 46, 0.14)");
        halo.addColorStop(0.38, "rgba(180, 83, 9, 0.06)");
        halo.addColorStop(1, "rgba(15, 118, 46, 0)");
      } else {
        halo.addColorStop(0, "rgba(44, 255, 86, 0.16)");
        halo.addColorStop(0.35, "rgba(255, 178, 0, 0.06)");
        halo.addColorStop(1, "rgba(7, 10, 8, 0)");
      }
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, width, height);

      // Subtle concentric orbital guide rings
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.18);
      for (let r = 1; r <= 3; r += 1) {
        const rr = maxR * (0.3 + r * 0.22);
        ctx.beginPath();
        ctx.ellipse(0, 0, rr, rr * 0.38, 0, 0, Math.PI * 2);
        ctx.strokeStyle = isLight
          ? `rgba(15, 118, 46, ${0.09 - r * 0.02})`
          : `rgba(44, 255, 86, ${0.11 - r * 0.025})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Spiraling accretion particles
      for (const p of particles) {
        if (!reduced) {
          p.angle += p.speed * dt;
        }
        const rx = p.radius * maxR;
        const ry = rx * p.tilt;
        const x = Math.cos(p.angle) * rx;
        const y = Math.sin(p.angle) * ry;
        const depthBoost = 0.65 + (Math.sin(p.angle) + 1) * 0.35;

        ctx.globalAlpha = p.alpha * depthBoost * (isLight ? 0.72 : 0.85);
        ctx.fillStyle = p.amber
          ? isLight
            ? "#b45309"
            : "#ffb200"
          : isLight
            ? "#0f762e"
            : "#2cff56";
        ctx.beginPath();
        ctx.arc(x, y, p.size * depthBoost, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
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
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 size-full"
    />
  );
}

export { ContactVortexCanvas };
