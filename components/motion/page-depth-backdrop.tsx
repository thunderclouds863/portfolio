"use client";

import { useEffect, useRef } from "react";

type AmbientBlock = {
  x: number;
  y: number;
  z: number;
  w: number;
  h: number;
  d: number;
  accent: "green" | "amber" | "neutral";
};

type AmbientMote = {
  x: number;
  y: number;
  z: number;
  r: number;
};

function createBlocks(): AmbientBlock[] {
  const list: AmbientBlock[] = [];
  for (let i = 0; i < 32; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    list.push({
      x: side * (360 + ((i * 83) % 280)),
      y: ((i * 71) % 420) - 210,
      z: 140 + i * 115,
      w: 75 + ((i * 31) % 95),
      h: 110 + ((i * 47) % 160),
      d: 60 + ((i * 19) % 70),
      accent: i % 6 === 0 ? "amber" : i % 2 === 0 ? "green" : "neutral",
    });
  }
  return list;
}

function createMotes(): AmbientMote[] {
  const list: AmbientMote[] = [];
  for (let i = 0; i < 55; i++) {
    list.push({
      x: ((i * 157) % 1100) - 550,
      y: ((i * 113) % 700) - 350,
      z: 80 + ((i * 79) % 2200),
      r: 1 + (i % 3) * 0.55,
    });
  }
  return list;
}

export function PageDepthBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const blocks = createBlocks();
    const motes = createMotes();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let targetRatio = 0;
    let smoothRatio = 0;
    let mouseX = 0;
    let mouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let rafId = 0;

    function resize() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function onScroll() {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    }

    function onPointerMove(e: PointerEvent) {
      if (width <= 0 || height <= 0) return;
      mouseX = (e.clientX / width - 0.5) * 2;
      mouseY = (e.clientY / height - 0.5) * 2;
    }

    function project(x: number, y: number, z: number, cx: number, cy: number, fov: number) {
      const scale = fov / Math.max(1, z);
      return { x: cx + x * scale, y: cy + y * scale, scale };
    }

    function draw(now: number) {
      if (!ctx) return;
      smoothRatio = reduced ? targetRatio : smoothRatio + (targetRatio - smoothRatio) * 0.075;
      smoothMouseX += (mouseX - smoothMouseX) * 0.05;
      smoothMouseY += (mouseY - smoothMouseY) * 0.05;

      const isDark = document.documentElement.classList.contains("dark");
      ctx.clearRect(0, 0, width, height);

      const t = now * 0.001;
      const idleX = reduced ? 0 : Math.sin(t * 0.45) * 16;
      const idleY = reduced ? 0 : Math.cos(t * 0.35) * 10;

      // Gentle S-curve camera travel across the full page scroll
      const curve = smoothRatio * Math.PI * 3;
      const camX = Math.sin(curve) * 110 + smoothMouseX * 45 + idleX;
      const camY = Math.cos(curve * 0.5) * 28 + smoothMouseY * 26 + idleY;

      const cx = width * 0.5 - camX * 0.3;
      const cy = height * 0.48 - camY * 0.3;
      const fov = Math.min(width, height) * 0.88;
      const camZ = smoothRatio * 3400;

      // 1. Subtle vanishing-point glow
      const glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(width, height) * 0.52);
      if (isDark) {
        glow.addColorStop(0, "rgba(45, 212, 136, 0.13)");
        glow.addColorStop(0.5, "rgba(45, 212, 136, 0.03)");
        glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      } else {
        glow.addColorStop(0, "rgba(16, 120, 78, 0.10)");
        glow.addColorStop(0.5, "rgba(16, 120, 78, 0.02)");
        glow.addColorStop(1, "rgba(255, 255, 255, 0)");
      }
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // 2. Perspective depth rails converging to vanishing point
      ctx.strokeStyle = isDark ? "rgba(255, 255, 255, 0.055)" : "rgba(16, 95, 65, 0.065)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2 + 0.3;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(angle) * 36, cy + Math.sin(angle) * 36);
        ctx.lineTo(cx + Math.cos(angle) * width, cy + Math.sin(angle) * height);
        ctx.stroke();
      }

      // 3. Moving Z-depth frames along the curved path
      const ringSpacing = 240;
      const maxDepth = 2400;
      for (let i = 0; i < 10; i++) {
        const rawZ = i * ringSpacing - (camZ % ringSpacing);
        const z = rawZ < 65 ? rawZ + maxDepth : rawZ;
        const fade = Math.max(0, 1 - z / maxDepth);
        const alpha = fade * (isDark ? 0.22 : 0.16);
        if (alpha <= 0.01) continue;

        const bendX = Math.sin((camZ + z) * 0.0014) * 85 - camX;
        const bendY = Math.cos((camZ + z) * 0.001) * 24 - camY;
        const p1 = project(-480 + bendX, -270 + bendY, z, cx, cy, fov);
        const p2 = project(480 + bendX, 270 + bendY, z, cx, cy, fov);

        ctx.strokeStyle = isDark
          ? `rgba(45, 212, 136, ${alpha.toFixed(3)})`
          : `rgba(16, 110, 72, ${alpha.toFixed(3)})`;
        ctx.strokeRect(p1.x, p1.y, p2.x - p1.x, p2.y - p1.y);
      }

      // 4. Side 3D architectural wireframe monoliths (kept on outer edges so center copy stays clean)
      const blockLoop = 3700;
      const visibleBlocks = blocks
        .map((b) => {
          let relZ = (b.z - camZ) % blockLoop;
          if (relZ < 80) relZ += blockLoop;
          return { b, relZ };
        })
        .filter((item) => item.relZ < 2300)
        .sort((a, c) => c.relZ - a.relZ);

      for (const { b, relZ } of visibleBlocks) {
        const depthFade = Math.max(0, 1 - relZ / 2250);
        const nearFade = relZ < 240 ? (relZ - 80) / 160 : 1;
        const alpha = depthFade * Math.max(0, nearFade);
        if (alpha <= 0.02) continue;

        const bendX = Math.sin((camZ + relZ) * 0.0014) * 85 - camX;
        const bendY = Math.cos((camZ + relZ) * 0.001) * 24 - camY;
        const bx = b.x + bendX;
        const by = b.y + bendY;

        const fTL = project(bx - b.w / 2, by - b.h / 2, relZ, cx, cy, fov);
        const fBR = project(bx + b.w / 2, by + b.h / 2, relZ, cx, cy, fov);
        const bTL = project(bx - b.w / 2, by - b.h / 2, relZ + b.d, cx, cy, fov);
        const bBR = project(bx + b.w / 2, by + b.h / 2, relZ + b.d, cx, cy, fov);

        const fw = fBR.x - fTL.x;
        const fh = fBR.y - fTL.y;

        ctx.fillStyle = isDark
          ? `rgba(10, 18, 14, ${(0.35 * alpha).toFixed(3)})`
          : `rgba(16, 110, 72, ${(0.05 * alpha).toFixed(3)})`;
        ctx.fillRect(fTL.x, fTL.y, fw, fh);

        const strokeAlpha = (isDark ? 0.34 : 0.24) * alpha;
        ctx.strokeStyle =
          b.accent === "amber"
            ? `rgba(245, 166, 35, ${strokeAlpha.toFixed(3)})`
            : b.accent === "green"
              ? isDark
                ? `rgba(45, 212, 136, ${strokeAlpha.toFixed(3)})`
                : `rgba(16, 115, 75, ${strokeAlpha.toFixed(3)})`
              : isDark
                ? `rgba(255, 255, 255, ${(0.14 * alpha).toFixed(3)})`
                : `rgba(20, 40, 32, ${(0.12 * alpha).toFixed(3)})`;

        ctx.strokeRect(fTL.x, fTL.y, fw, fh);
        ctx.beginPath();
        ctx.moveTo(fTL.x, fTL.y);
        ctx.lineTo(bTL.x, bTL.y);
        ctx.moveTo(fBR.x, fTL.y);
        ctx.lineTo(bBR.x, bTL.y);
        ctx.moveTo(fTL.x, fBR.y);
        ctx.lineTo(bTL.x, bBR.y);
        ctx.moveTo(fBR.x, fBR.y);
        ctx.lineTo(bBR.x, bBR.y);
        ctx.stroke();
      }

      // 5. Drifting depth particles
      const moteLoop = 2200;
      for (const m of motes) {
        let relZ = (m.z - camZ * 0.75) % moteLoop;
        if (relZ < 70) relZ += moteLoop;
        const p = project(m.x - camX * 0.5, m.y - camY * 0.5, relZ, cx, cy, fov);
        const alpha = Math.max(0, (1 - relZ / moteLoop) * (isDark ? 0.42 : 0.28));
        ctx.fillStyle = isDark
          ? `rgba(180, 245, 215, ${alpha.toFixed(3)})`
          : `rgba(16, 110, 72, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.8, m.r * p.scale), 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    }

    resize();
    onScroll();
    rafId = window.requestAnimationFrame(draw);
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
