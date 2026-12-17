"use client";

import { useEffect, useRef } from "react";

type WireframeOrbProps = {
  /** Whether a linked skill is currently hovered (gently boosts spin & glow). */
  highlighted?: boolean;
  className?: string;
};

/**
 * Lightweight Canvas 2D rotating 3D wireframe icosahedron/sphere (zero WebGL).
 * Fine 1px monochrome/emerald lines + glowing vertex dots, smoothly reacting to pointer movement.
 */
function WireframeOrb({ highlighted = false, className }: WireframeOrbProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const highlightedRef = useRef(highlighted);

  useEffect(() => {
    highlightedRef.current = highlighted;
  }, [highlighted]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Generate geodesic sphere vertices (latitude/longitude rings for crisp architectural wireframe).
    const verts: [number, number, number][] = [];
    const edges: [number, number][] = [];
    const rings = 7;
    const segs = 12;

    verts.push([0, 1, 0]);
    for (let r = 1; r < rings; r += 1) {
      const phi = (Math.PI * r) / rings;
      const y = Math.cos(phi);
      const sr = Math.sin(phi);
      for (let s = 0; s < segs; s += 1) {
        const theta = (Math.PI * 2 * s) / segs;
        verts.push([sr * Math.cos(theta), y, sr * Math.sin(theta)]);
      }
    }
    verts.push([0, -1, 0]);
    const southIdx = verts.length - 1;

    for (let s = 0; s < segs; s += 1) {
      const next = (s + 1) % segs;
      edges.push([0, 1 + s]);
      for (let r = 0; r < rings - 2; r += 1) {
        const a = 1 + r * segs + s;
        const b = 1 + r * segs + next;
        const c = 1 + (r + 1) * segs + s;
        edges.push([a, b], [a, c]);
      }
      const lastRing = 1 + (rings - 2) * segs;
      edges.push([lastRing + s, lastRing + next], [lastRing + s, southIdx]);
    }

    let yaw = 0.4;
    const pitch = 0.25;
    let targetYawOff = 0;
    let targetPitchOff = 0;
    let raf = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(120, Math.round(rect.width * dpr));
      canvas.height = Math.max(120, Math.round(rect.height * dpr));
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onPointerMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      targetYawOff = nx * 0.9;
      targetPitchOff = ny * 0.6;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const draw = () => {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = canvas.width / dpr;
        const h = canvas.height / dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        if (!reduced) {
          yaw += highlightedRef.current ? 0.008 : 0.0035;
        }
        const ry = yaw + targetYawOff;
        const rx = pitch + targetPitchOff;
        const cosY = Math.cos(ry);
        const sinY = Math.sin(ry);
        const cosX = Math.cos(rx);
        const sinX = Math.sin(rx);

        const radius = Math.min(w, h) * 0.38;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const isLight = document.documentElement.dataset.theme === "light";
        const lineColor = isLight ? "15, 118, 46" : "44, 255, 86";
        const dotColor = highlightedRef.current
          ? isLight
            ? "180, 83, 9"
            : "255, 178, 0"
          : lineColor;

        const proj: { x: number; y: number; z: number }[] = [];
        for (let i = 0; i < verts.length; i += 1) {
          const [vx, vy, vz] = verts[i]!;
          const x1 = vx * cosY - vz * sinY;
          const z1 = vx * sinY + vz * cosY;
          const y2 = vy * cosX - z1 * sinX;
          const z2 = vy * sinX + z1 * cosX;
          const scale = 3.2 / (3.2 - z2);
          proj.push({ x: cx + x1 * radius * scale, y: cy + y2 * radius * scale, z: z2 });
        }

        ctx.lineWidth = 0.85;
        for (let i = 0; i < edges.length; i += 1) {
          const [ai, bi] = edges[i]!;
          const a = proj[ai]!;
          const b = proj[bi]!;
          const depth = ((a.z + b.z) * 0.5 + 1) * 0.5;
          const alpha = (highlightedRef.current ? 0.16 : 0.08) + depth * (highlightedRef.current ? 0.34 : 0.2);
          ctx.strokeStyle = `rgba(${lineColor}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }

        for (let i = 0; i < proj.length; i += 1) {
          const p = proj[i]!;
          const depth = (p.z + 1) * 0.5;
          ctx.fillStyle = `rgba(${dotColor}, ${(0.22 + depth * 0.65).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.1 + depth * 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-wireframe-orb=""
      className={className}
    />
  );
}

export { WireframeOrb };
