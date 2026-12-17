"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { cn } from "@/lib/utils";

import cutout from "../../public/images/profile/desi-portrait-cutout.png";

type Particle = {
  /** Target 3D coordinates relative to stage center (px). */
  tx: number;
  ty: number;
  tz: number;
  /** Current 3D coordinates. */
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  /** Outward scatter vector for REVEAL transition. */
  sx: number;
  sy: number;
  sz: number;
  r: number;
  alpha: number;
  tone: "highlight" | "rim" | "mid" | "shadow";
  phase: number;
};

type ParticlePortraitHeroProps = {
  headline: string;
  cvPdf: string | null;
};

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getReducedSnapshot = () => window.matchMedia(REDUCED_QUERY).matches;
const getReducedServer = () => false;

const PALETTE = {
  dark: {
    highlight: "#2cff56",
    rim: "#ffb200",
    mid: "#6df288",
    shadow: "#1f9e3a",
  },
  light: {
    highlight: "#0f762e",
    rim: "#b45309",
    mid: "#166534",
    shadow: "#2d5a3c",
  },
} as const;

/**
 * Full-viewport 4-layer depth-sandwiched 3D Particle Portrait Hero (Phase 3):
 *   z-0  Studio vignette backdrop + reveal ambient glow (zero grid/scanlines)
 *   z-10 Edge-to-edge giant "ANALYST" typography (~94vw)
 *   z-20 Centered cutout bust (4,500-particle 3D perspective Canvas 2D <-> crisp PNG)
 *   z-30 Minimal edge framing (bottom-left caption, bottom-center REVEAL pill, bottom-right CV/scroll)
 */
function ParticlePortraitHero({ headline, cvPdf }: ParticlePortraitHeroProps) {
  const reduced = useSyncExternalStore(subscribeReduced, getReducedSnapshot, getReducedServer);
  const [manualMode, setManualMode] = useState<"dots" | "photo" | null>(null);
  const revealed = manualMode === null ? reduced : manualMode === "photo";
  const [canvasReady, setCanvasReady] = useState(false);

  const revealedRef = useRef(revealed);
  useEffect(() => {
    revealedRef.current = revealed;
  }, [revealed]);

  const bustRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const orbitRef = useRef({ targetYaw: 0, targetPitch: 0, yaw: 0, pitch: 0 });
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });
  const sizeRef = useRef({ w: 0, h: 0 });
  const startTimeRef = useRef<number>(0);
  const themeRef = useRef<"dark" | "light">("dark");
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const bust = bustRef.current;
    const canvas = canvasRef.current;
    if (!bust || !canvas) return;

    const readTheme = () => {
      themeRef.current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    };
    readTheme();

    const img = new window.Image();
    img.decoding = "async";
    img.src = cutout.src;

    const buildParticles = () => {
      if (!img.complete || img.naturalWidth === 0) return;
      const rect = bust.getBoundingClientRect();
      const w = Math.max(240, Math.round(rect.width));
      const h = Math.max(360, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      // Overscan canvas horizontally AND at the top so 3D orbit/vortex never clips at the crown.
      const padX = Math.round(w * 0.25);
      const padTop = Math.round(h * 0.22);
      const cw = w + padX * 2;
      const ch = h + padTop;
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sizeRef.current = { w, h };

      // Sample on an offscreen canvas matching the exact bust pixel dimensions.
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const octx = off.getContext("2d");
      if (!octx) return;
      octx.drawImage(img, 0, 0, w, h);
      const data = octx.getImageData(0, 0, w, h).data;

      // Count opaque pixels first so we pick a uniform 2D halftone grid step (~5,000 dots, zero moire).
      let opaqueCount = 0;
      for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
          if ((data[(y * w + x) * 4 + 3] ?? 0) > 140) opaqueCount += 4;
        }
      }

      const targetCount = 5000;
      const step = Math.max(4, Math.sqrt(opaqueCount / targetCount));
      const sizeBoost = Math.max(1, step / 5.6);
      const list: Particle[] = [];

      const cx = w * 0.5;
      const cy = h * 0.5;
      const isReduced = window.matchMedia(REDUCED_QUERY).matches;
      let idxCounter = 0;

      for (let fy = step * 0.5; fy < h; fy += step) {
        const rowOffset = (Math.floor(fy / step) % 2) * (step * 0.25);
        for (let fx = step * 0.5 + rowOffset; fx < w; fx += step) {
          const px = Math.min(w - 1, Math.round(fx));
          const py = Math.min(h - 1, Math.round(fy));
          const idx = (py * w + px) * 4;
          const a = data[idx + 3] ?? 0;
          if (a <= 140) continue;

          idxCounter += 1;
          const r = (data[idx] ?? 0) / 255;
          const g = (data[idx + 1] ?? 0) / 255;
          const b = (data[idx + 2] ?? 0) / 255;
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;

          const tx = fx - cx;
          const ty = fy - cy;
          const nx = tx / cx;
          const ny = ty / cy;

          // Pseudo-3D depth: luminance + radial face-center sculptural falloff.
          const faceFalloff = Math.exp(-((nx * nx) / 0.18 + ((ny + 0.42) * (ny + 0.42)) / 0.22));
          const torsoFalloff = Math.exp(-((nx * nx) / 0.42 + ((ny - 0.15) * (ny - 0.15)) / 0.55));
          const tz = lum * 48 + faceFalloff * 92 + torsoFalloff * 38 - 46;

          // Map luminance cleanly: glowing brand green on face highlights, warm amber ONLY on right rim-light.
          let tone: Particle["tone"] = "shadow";
          let radius = 1.1 * sizeBoost;
          let alpha = 0.42;
          if (lum > 0.32) {
            tone = nx > 0.08 && lum > 0.44 ? "rim" : "highlight";
            radius = (1.35 + Math.min(1.05, (lum - 0.32) * 2.3)) * sizeBoost;
            alpha = 0.85 + Math.min(0.15, (lum - 0.32) * 0.4);
          } else if (lum > 0.13) {
            tone = "mid";
            radius = (1.15 + (lum - 0.13) * 1.4) * sizeBoost;
            alpha = 0.62 + (lum - 0.13) * 0.9;
          } else {
            tone = "shadow";
            radius = (0.95 + lum * 1.2) * sizeBoost;
            alpha = 0.34 + lum * 1.2;
          }

          // Opening 3D swirling vortex ring spawn position.
          const angle = (idxCounter * 0.1375) % (Math.PI * 2);
          const ringR = Math.min(w, h) * (0.28 + ((idxCounter * 7) % 100) * 0.0045);
          const spawnX = isReduced ? tx : Math.cos(angle) * ringR;
          const spawnY = isReduced ? ty : Math.sin(angle) * ringR * 0.55;
          const spawnZ = isReduced ? tz : Math.sin(angle * 2) * 180;

          // Outward scatter vector for REVEAL dissolve.
          const dist = Math.hypot(tx, ty, tz) || 1;
          const scatterMag = 110 + ((idxCounter * 13) % 140);

          list.push({
            tx,
            ty,
            tz,
            x: spawnX,
            y: spawnY,
            z: spawnZ,
            vx: 0,
            vy: 0,
            vz: 0,
            sx: tx + (tx / dist) * scatterMag,
            sy: ty + (ty / dist) * scatterMag - 20,
            sz: tz + (tz / dist) * scatterMag,
            r: radius,
            alpha,
            tone,
            phase: (idxCounter * 0.019) % (Math.PI * 2),
          });
        }
      }

      particlesRef.current = list;
      startTimeRef.current = performance.now();
      setCanvasReady(true);
    };

    const render = (now: number) => {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const { w, h } = sizeRef.current;
        if (w > 0 && h > 0) {
          const padX = Math.round(w * 0.25);
          const padTop = Math.round(h * 0.22);
          const cw = w + padX * 2;
          const ch = h + padTop;
          const cx = cw * 0.5;
          const cy = padTop + h * 0.5;
          ctx.clearRect(0, 0, cw, ch);

          const isRevealed = revealedRef.current;
          const orbit = orbitRef.current;
          // Smooth yaw/pitch damping toward pointer target.
          orbit.yaw += ((isRevealed ? 0 : orbit.targetYaw) - orbit.yaw) * 0.065;
          orbit.pitch += ((isRevealed ? 0 : orbit.targetPitch) - orbit.pitch) * 0.065;

          const cosY = Math.cos(orbit.yaw);
          const sinY = Math.sin(orbit.yaw);
          const cosX = Math.cos(orbit.pitch);
          const sinX = Math.sin(orbit.pitch);

          const fov = 780;
          const elapsed = (now - startTimeRef.current) / 1000;
          const introSwirl = Math.max(0, 1 - elapsed / 1.15);
          const ptr = pointerRef.current;
          const ptrLocalX = ptr.x;
          const ptrLocalY = ptr.y;
          const pal = PALETTE[themeRef.current];
          const particles = particlesRef.current;

          for (let i = 0; i < particles.length; i += 1) {
            const p = particles[i]!;
            const goalX = isRevealed ? p.sx : p.tx;
            const goalY = isRevealed ? p.sy : p.ty;
            const goalZ = isRevealed ? p.sz : p.tz;

            // Gentle swirling tangential drift during the 1.5s vortex assembly.
            if (introSwirl > 0.01 && !isRevealed) {
              const swirlForce = introSwirl * 1.4;
              p.vx += -p.z * 0.0022 * swirlForce;
              p.vz += p.x * 0.0022 * swirlForce;
            }

            const spring = isRevealed ? 0.055 : introSwirl > 0 ? 0.048 : 0.085;
            const damp = isRevealed ? 0.82 : 0.80;
            p.vx = (p.vx + (goalX - p.x) * spring) * damp;
            p.vy = (p.vy + (goalY - p.y) * spring) * damp;
            p.vz = (p.vz + (goalZ - p.z) * spring) * damp;
            p.x += p.vx;
            p.y += p.vy;
            p.z += p.vz;

            // 3D rotation matrix (yaw around Y, pitch around X).
            const x1 = p.x * cosY - p.z * sinY;
            const z1 = p.x * sinY + p.z * cosY;
            const y2 = p.y * cosX - z1 * sinX;
            const z2 = p.y * sinX + z1 * cosX;

            // Perspective projection.
            const scale = fov / Math.max(180, fov - z2);
            let sx = cx + x1 * scale;
            let sy = cy + y2 * scale;

            // Soft local cursor repulsion/ripple in dot mode.
            if (ptr.active && !isRevealed) {
              const dx = sx - ptrLocalX;
              const dy = sy - ptrLocalY;
              const dSq = dx * dx + dy * dy;
              const repR = 86;
              if (dSq < repR * repR && dSq > 0.01) {
                const d = Math.sqrt(dSq);
                const push = (1 - d / repR) * 18;
                sx += (dx / d) * push;
                sy += (dy / d) * push;
              }
            }

            const depthAlpha = Math.max(0.2, Math.min(1, 0.72 + z2 / 260));
            const pr = Math.max(0.55, p.r * scale);
            ctx.globalAlpha = p.alpha * depthAlpha;
            ctx.fillStyle = pal[p.tone];
            ctx.beginPath();
            ctx.arc(sx, sy, pr, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.globalAlpha = 1;
        }
      }
      rafRef.current = requestAnimationFrame(render);
    };

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      // ±12 deg yaw, ±6 deg pitch.
      orbitRef.current.targetYaw = nx * ((12 * Math.PI) / 180);
      orbitRef.current.targetPitch = -ny * ((6 * Math.PI) / 180);

      const rect = canvas.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      pointerRef.current = {
        x: lx,
        y: ly,
        active: lx >= 0 && lx <= rect.width && ly >= 0 && ly <= rect.height,
      };
    };

    const onPointerLeave = () => {
      orbitRef.current.targetYaw = 0;
      orbitRef.current.targetPitch = 0;
      pointerRef.current.active = false;
    };

    img.onload = buildParticles;
    const ro = new ResizeObserver(buildParticles);
    ro.observe(bust);

    const mo = new MutationObserver(readTheme);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    rafRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      data-portrait-revealed={revealed ? "true" : "false"}
      className="relative isolate h-[100svh] min-h-[620px] w-full overflow-hidden bg-bg"
    >
      {/* Layer 1 (z-0): Clean Studio Vignette Backdrop + soft Reveal ambient glow */}
      <div aria-hidden="true" className="hero-vignette pointer-events-none absolute inset-0 z-0" />
      <div
        aria-hidden="true"
        className={cn(
          "hero-reveal-glow ease-pixel pointer-events-none absolute inset-0 z-0 transition-opacity duration-700",
          revealed ? "opacity-100" : "opacity-0",
        )}
      />

      {/* Layer 2 (z-10): Edge-to-Edge Giant Background Typography (~94vw) */}
      <div className="pointer-events-none absolute inset-x-0 top-[42%] z-10 flex -translate-y-1/2 justify-center overflow-hidden px-2 select-none">
        <h1
          id="hero-title"
          className={cn(
            "font-display ease-pixel text-center text-[clamp(4.75rem,20.5vw,22rem)] leading-[0.84] font-bold tracking-[-0.045em] whitespace-nowrap uppercase transition-all duration-700",
            revealed
              ? "text-green opacity-95"
              : "text-white opacity-20 [html[data-theme=light]_&]:opacity-15",
          )}
        >
          ANALYST
          <span className="sr-only"> — Desi Armanda Sari. {headline}</span>
        </h1>
      </div>

      {/* Layer 3 (z-20): Centered Transparent Cutout Bust (3D Particle Cloud <-> Crisp Photo) */}
      <div
        ref={bustRef}
        className="hero-bust-mask pointer-events-none absolute bottom-0 left-1/2 z-20 -translate-x-1/2"
        style={{
          height: "clamp(460px, 78svh, 840px)",
          aspectRatio: `${cutout.width} / ${cutout.height}`,
        }}
      >
        {/* Crisp transparent cutout PNG (exact pixel alignment with particle canvas) */}
        <Image
          src={cutout}
          alt="Portrait of Desi Armanda Sari"
          preload
          fetchPriority="high"
          sizes="(min-width: 1024px) 520px, 85vw"
          className={cn(
            "ease-pixel absolute inset-0 size-full object-contain object-bottom transition-opacity duration-600",
            revealed || !canvasReady ? "opacity-100" : "opacity-0",
          )}
        />

        {/* Overscanned 3D Perspective Canvas 2D particle cloud */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={cn(
            "ease-pixel pointer-events-none absolute top-[-22%] left-[-25%] h-[122%] w-[150%] transition-opacity duration-600",
            !revealed && canvasReady ? "opacity-100" : "opacity-0",
          )}
        />
      </div>

      {/* Layer 4 (z-30): Minimal Edge Framing Only (80%+ viewport stays open) */}
      <div className="pointer-events-none absolute inset-0 z-30">
        {/* Bottom-left subtle 2-line caption */}
        <p className="text-muted absolute bottom-20 left-5 hidden max-w-[260px] text-xs leading-relaxed sm:block md:bottom-24 md:left-10 md:text-sm">
          System Analyst — Industrial Engineering &times; Verified Systems.
        </p>

        {/* Bottom-center frosted-glass REVEAL / BACK TO DOTS pill */}
        <div className="pointer-events-auto absolute bottom-20 left-1/2 -translate-x-1/2 md:bottom-24">
          <button
            type="button"
            onClick={() => setManualMode(revealed ? "dots" : "photo")}
            aria-pressed={revealed}
            data-portrait-toggle=""
            className="border-border-strong bg-panel/88 text-white hover:border-amber hover:text-amber shadow-pixel ease-pixel inline-flex min-h-10 items-center gap-2 rounded-full border px-5 py-2 font-mono text-[11px] font-medium tracking-[0.16em] whitespace-nowrap uppercase backdrop-blur-md transition-all duration-300"
          >
            <span
              aria-hidden="true"
              className={cn(
                "size-2 rounded-full transition-colors duration-300",
                revealed ? "bg-amber" : "bg-green",
              )}
            />
            {revealed ? "Back to dots" : "Reveal"}
          </button>
        </div>

        {/* Bottom-right minimal Download CV + Scroll indicator */}
        <div className="pointer-events-auto absolute right-5 bottom-20 hidden items-center gap-5 sm:flex md:right-10 md:bottom-24">
          {cvPdf ? (
            <a
              href={cvPdf}
              download="desi-armanda-sari-cv.pdf"
              className="text-muted hover:text-white inline-flex min-h-10 items-center gap-1 font-mono text-[11px] tracking-wider uppercase transition-colors"
            >
              Download CV
              <ArrowUpRight aria-hidden="true" className="size-3.5 text-amber" />
            </a>
          ) : null}
          <a
            href="#projects"
            className="text-muted hover:text-green inline-flex min-h-10 items-center gap-1 font-mono text-[11px] tracking-wider uppercase transition-colors"
          >
            Scroll
            <ArrowDown aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

export { ParticlePortraitHero };
