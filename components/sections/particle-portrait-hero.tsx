"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { useIdDict } from "@/lib/i18n/locale";
import { cn } from "@/lib/utils";

import cutout from "../../public/images/profile/desi-portrait-cutout.png";

type Particle = {
  tx: number;
  ty: number;
  tz: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  sx: number;
  sy: number;
  sz: number;
  r: number;
  alpha: number;
  tone: "amber" | "green" | "edge" | "mid" | "shadow";
};

type ParticlePortraitHeroProps = {
  headline: string;
  headlineId?: string;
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
    amber: "#ffb200",
    green: "#2cff56",
    edge: "#6df288",
    mid: "#4d7a5a",
    shadow: "#1f9e3a",
  },
  light: {
    amber: "#b45309",
    green: "#0f762e",
    edge: "#0f762e",
    mid: "#1e2922",
    shadow: "#2d4a36",
  },
} as const;

/**
 * Phase 3 Unified — 4-Layer Depth-Sandwiched 3D Particle Portrait Hero:
 *   z-0  Studio radial vignette + backlight halo + 4 corner crosshairs + SYS.00 // JKT
 *   z-10 Edge-to-edge giant "ANALYST" typography (~94vw)
 *   z-20 Centered cutout bust (Sobel edge-aware 3D halftone cloud <-> editorial soft-focus PNG)
 *   z-30 Minimal edge framing (bottom-left CLI caption, bottom-center REVEAL pill, bottom-right CV/scroll)
 */
function ParticlePortraitHero({ headline, headlineId, cvPdf }: ParticlePortraitHeroProps) {
  const idDict = useIdDict();
  const displayHeadline = idDict && headlineId ? headlineId : headline;
  const reduced = useSyncExternalStore(subscribeReduced, getReducedSnapshot, getReducedServer);
  const [manualMode, setManualMode] = useState<"dots" | "photo" | null>(null);
  const revealed = manualMode === null ? reduced : manualMode === "photo";
  const [canvasReady, setCanvasReady] = useState(false);
  const [dragX, setDragX] = useState(0);

  const revealedRef = useRef(revealed);
  useEffect(() => {
    revealedRef.current = revealed;
    document.documentElement.dataset.heroMode = revealed ? "revealed" : "dots";
  }, [revealed]);

  const sectionRef = useRef<HTMLElement>(null);
  const bustRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const backOrbitRef = useRef<HTMLCanvasElement>(null);
  const frontOrbitRef = useRef<HTMLCanvasElement>(null);
  const orbitAlphaRef = useRef(reduced ? 1 : 0);
  const particlesRef = useRef<Particle[]>([]);
  const orbitRef = useRef({ targetYaw: 0, targetPitch: 0, yaw: 0, pitch: 0 });
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });
  const sizeRef = useRef({ w: 0, h: 0 });
  const startTimeRef = useRef<number>(0);
  const themeRef = useRef<"dark" | "light">("dark");
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const section = sectionRef.current;
    const bust = bustRef.current;
    const canvas = canvasRef.current;
    if (!section || !bust || !canvas) return;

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

      // Overscan horizontally & top so 3D orbit/vortex never clips at the crown.
      const padX = Math.round(w * 0.25);
      const padTop = Math.round(h * 0.22);
      const cw = w + padX * 2;
      const ch = h + padTop;
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sizeRef.current = { w, h };

      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const octx = off.getContext("2d");
      if (!octx) return;
      octx.drawImage(img, 0, 0, w, h);
      const data = octx.getImageData(0, 0, w, h).data;

      // Precompute grayscale luminance + Sobel gradient magnitude for dark-attire edge awareness.
      const lumBuf = new Float32Array(w * h);
      const alphaBuf = new Uint8Array(w * h);
      let opaqueCount = 0;
      for (let i = 0; i < w * h; i += 1) {
        const a = data[i * 4 + 3] ?? 0;
        alphaBuf[i] = a;
        if (a > 140) opaqueCount += 1;
        lumBuf[i] =
          (0.299 * (data[i * 4] ?? 0) +
            0.587 * (data[i * 4 + 1] ?? 0) +
            0.114 * (data[i * 4 + 2] ?? 0)) /
          255;
      }

      const sobel = (x: number, y: number): number => {
        if (x <= 1 || y <= 1 || x >= w - 2 || y >= h - 2) return 0;
        const tl = lumBuf[(y - 1) * w + (x - 1)]!;
        const t = lumBuf[(y - 1) * w + x]!;
        const tr = lumBuf[(y - 1) * w + (x + 1)]!;
        const l = lumBuf[y * w + (x - 1)]!;
        const r = lumBuf[y * w + (x + 1)]!;
        const bl = lumBuf[(y + 1) * w + (x - 1)]!;
        const b = lumBuf[(y + 1) * w + x]!;
        const br = lumBuf[(y + 1) * w + (x + 1)]!;
        const gx = -tl - 2 * l - bl + tr + 2 * r + br;
        const gy = -tl - 2 * t - tr + bl + 2 * b + br;
        // Also detect silhouette alpha edges so outer hijab & blazer outline stays crisp.
        const aEdge =
          Math.abs((alphaBuf[y * w + (x + 1)]! - alphaBuf[y * w + (x - 1)]!) / 255) +
          Math.abs((alphaBuf[(y + 1) * w + x]! - alphaBuf[(y - 1) * w + x]!) / 255);
        return Math.min(1, Math.hypot(gx, gy) * 1.35 + aEdge * 0.45);
      };

      const targetCount = 5400;
      const step = Math.max(3.6, Math.sqrt(opaqueCount / targetCount));
      const sizeBoost = Math.max(1, step / 5.4);
      const list: Particle[] = [];

      const cx = w * 0.5;
      const cy = h * 0.5;
      const isReduced = window.matchMedia(REDUCED_QUERY).matches;
      let idxCounter = 0;

      for (let fy = step * 0.5; fy < h; fy += step) {
        const rowOffset = (Math.floor(fy / step) % 2) * (step * 0.35);
        for (let fx = step * 0.5 + rowOffset; fx < w; fx += step) {
          const px = Math.min(w - 1, Math.round(fx));
          const py = Math.min(h - 1, Math.round(fy));
          const pIdx = py * w + px;
          if (alphaBuf[pIdx]! <= 140) continue;

          idxCounter += 1;
          const lum = lumBuf[pIdx]!;
          const edge = sobel(px, py);
          const rCh = (data[pIdx * 4] ?? 0) / 255;
          const bCh = (data[pIdx * 4 + 2] ?? 0) / 255;
          const warmth = rCh - bCh;

          const tx = fx - cx;
          const ty = fy - cy;
          const nx = tx / cx;
          const ny = ty / cy;

          // Pseudo-3D depth: luminance + radial face/torso falloff.
          const faceFalloff = Math.exp(-((nx - 0.04) ** 2 / 0.16 + (ny + 0.56) ** 2 / 0.14));
          const torsoFalloff = Math.exp(-(nx ** 2 / 0.42 + (ny - 0.08) ** 2 / 0.52));
          const tz = lum * 44 + faceFalloff * 88 + torsoFalloff * 34 + edge * 18 - 44;

          // Dark-attire edge-aware classification (NEVER drop dark opaque pixels).
          let tone: Particle["tone"] = "shadow";
          let radius = 0.98 * sizeBoost;
          let alpha = 0.42;

          if (lum > 0.36) {
            // Warm-lit face, hands, and wristwatch shine amber + bright emerald.
            tone = warmth > 0.22 && lum > 0.44 ? "amber" : "green";
            radius = (1.35 + Math.min(1.0, (lum - 0.36) * 2.1 + edge * 0.45)) * sizeBoost;
            alpha = 0.86 + Math.min(0.14, (lum - 0.36) * 0.35);
          } else if (edge > 0.16) {
            // Hijab folds, blazer lapels, eyes/brows, and shoulder silhouette contour dots.
            tone = lum > 0.14 ? "edge" : "mid";
            radius = (1.08 + Math.min(0.85, edge * 1.15)) * sizeBoost;
            alpha = 0.58 + Math.min(0.36, edge * 0.65);
          } else if (lum > 0.1) {
            tone = "mid";
            radius = (1.02 + (lum - 0.1) * 1.2) * sizeBoost;
            alpha = 0.48 + (lum - 0.1) * 0.9;
          } else {
            // Deep black blazer interior — kept sculpted & readable.
            tone = "shadow";
            radius = (0.86 + lum * 1.1) * sizeBoost;
            alpha = 0.28 + lum * 1.4;
          }

          // Opening 3D swirling vortex ring (~1.4s).
          const angle = (idxCounter * 0.1375) % (Math.PI * 2);
          const ringR = Math.min(w, h) * (0.28 + ((idxCounter * 7) % 100) * 0.0045);
          const spawnX = isReduced ? tx : Math.cos(angle) * ringR;
          const spawnY = isReduced ? ty : Math.sin(angle) * ringR * 0.55;
          const spawnZ = isReduced ? tz : Math.sin(angle * 2) * 180;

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
          const elapsed = (now - startTimeRef.current) / 1000;
          const orbit = orbitRef.current;
          const ptr = pointerRef.current;
          // Subtle idle micro-orbit when pointer isn't hovered so mobile phones also show 3D volume.
          const isReducedMotion = window.matchMedia(REDUCED_QUERY).matches;
          const idleYaw =
            !isReducedMotion && !ptr.active && !isRevealed ? Math.sin(elapsed * 0.6) * 0.08 : 0;
          const idlePitch =
            !isReducedMotion && !ptr.active && !isRevealed ? Math.cos(elapsed * 0.45) * 0.04 : 0;

          orbit.yaw += ((isRevealed ? 0 : orbit.targetYaw + idleYaw) - orbit.yaw) * 0.065;
          orbit.pitch += ((isRevealed ? 0 : orbit.targetPitch + idlePitch) - orbit.pitch) * 0.065;

          const cosY = Math.cos(orbit.yaw);
          const sinY = Math.sin(orbit.yaw);
          const cosX = Math.cos(orbit.pitch);
          const sinX = Math.sin(orbit.pitch);

          const fov = 820;
          const introSwirl = Math.max(0, 1 - elapsed / 1.4);
          const pal = PALETTE[themeRef.current];
          const particles = particlesRef.current;

          for (let i = 0; i < particles.length; i += 1) {
            const p = particles[i]!;
            const goalX = isRevealed ? p.sx : p.tx;
            const goalY = isRevealed ? p.sy : p.ty;
            const goalZ = isRevealed ? p.sz : p.tz;

            if (introSwirl > 0.01 && !isRevealed) {
              const swirlForce = introSwirl * 1.35;
              p.vx += -p.z * 0.0022 * swirlForce;
              p.vz += p.x * 0.0022 * swirlForce;
            }

            const spring = isRevealed ? 0.055 : introSwirl > 0 ? 0.05 : 0.088;
            const damp = isRevealed ? 0.82 : 0.8;
            p.vx = (p.vx + (goalX - p.x) * spring) * damp;
            p.vy = (p.vy + (goalY - p.y) * spring) * damp;
            p.vz = (p.vz + (goalZ - p.z) * spring) * damp;
            p.x += p.vx;
            p.y += p.vy;
            p.z += p.vz;

            const x1 = p.x * cosY - p.z * sinY;
            const z1 = p.x * sinY + p.z * cosY;
            const y2 = p.y * cosX - z1 * sinX;
            const z2 = p.y * sinX + z1 * cosX;

            const scale = fov / Math.max(200, fov - z2);
            let sx = cx + x1 * scale;
            let sy = cy + y2 * scale;

            if (ptr.active && !isRevealed) {
              const dx = sx - ptr.x;
              const dy = sy - ptr.y;
              const dSq = dx * dx + dy * dy;
              const repR = 84;
              if (dSq < repR * repR && dSq > 0.01) {
                const d = Math.sqrt(dSq);
                const push = (1 - d / repR) * 16;
                sx += (dx / d) * push;
                sy += (dy / d) * push;
              }
            }

            const depthAlpha = Math.max(0.24, Math.min(1, 0.74 + z2 / 260));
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

      // 3D Extruded Cylindrical Orbiting "ANALYST" Ring (REVEAL mode only, dual-canvas sandwich).
      const backOrbit = backOrbitRef.current;
      const frontOrbit = frontOrbitRef.current;
      if (backOrbit && frontOrbit) {
        const targetAlpha = revealedRef.current ? 1 : 0;
        const isReducedMotion = window.matchMedia(REDUCED_QUERY).matches;
        if (isReducedMotion) {
          orbitAlphaRef.current = targetAlpha;
        } else {
          orbitAlphaRef.current += (targetAlpha - orbitAlphaRef.current) * 0.08;
        }
        const oAlpha = orbitAlphaRef.current;
        const sw = section.clientWidth;
        const sh = section.clientHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        if (backOrbit.width !== Math.round(sw * dpr) || backOrbit.height !== Math.round(sh * dpr)) {
          backOrbit.width = Math.round(sw * dpr);
          backOrbit.height = Math.round(sh * dpr);
          frontOrbit.width = Math.round(sw * dpr);
          frontOrbit.height = Math.round(sh * dpr);
        }

        const bCtx = backOrbit.getContext("2d");
        const fCtx = frontOrbit.getContext("2d");
        if (bCtx && fCtx) {
          bCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
          fCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
          bCtx.clearRect(0, 0, sw, sh);
          fCtx.clearRect(0, 0, sw, sh);

          if (oAlpha > 0.008 && sw > 0 && sh > 0) {
            const isLight = themeRef.current === "light";
            const ringText = "ANALYST  ·  ANALYST  ·  ";
            const chars = ringText.length;
            const isMobile = sw < 768;
            const radius = isMobile
              ? Math.max(128, Math.min(sw * 0.38, 175))
              : Math.max(210, Math.min(sw * 0.39, 410));
            const centerX = sw * 0.5;
            // Mid-torso center so back arc sits behind shoulders/head & front arc dips across lower blazer/waist.
            const centerY = sh * (isMobile ? 0.68 : 0.61);
            const pitch = (15 * Math.PI) / 180;
            const roll = (-6 * Math.PI) / 180;
            const cosP = Math.cos(pitch);
            const sinP = Math.sin(pitch);
            const cosR = Math.cos(roll);
            const sinR = Math.sin(roll);
            const fov = 920;

            const ptrYawOff = orbitRef.current.yaw * 0.5;
            const spin = isReducedMotion ? 0.35 : (now / 1000) * 0.18 + ptrYawOff;
            const baseFont = isMobile
              ? Math.max(28, Math.min(sw * 0.088, 42))
              : Math.max(44, Math.min(sw * 0.068, 92));
            const titleEl = document.getElementById("hero-title");
            const displayFont = titleEl
              ? getComputedStyle(titleEl).fontFamily
              : '"Space Grotesk", system-ui, sans-serif';

            type Glyph = {
              ch: string;
              sx: number;
              sy: number;
              sz: number;
              scale: number;
              cosT: number;
              sinT: number;
              normZ: number;
            };
            const backGlyphs: Glyph[] = [];
            const frontGlyphs: Glyph[] = [];

            for (let i = 0; i < chars; i += 1) {
              const ch = ringText[i]!;
              if (ch === " ") continue;
              const theta = (i / chars) * Math.PI * 2 + spin;
              const sinT = Math.sin(theta);
              const cosT = Math.cos(theta);

              // Cylinder point: front facing viewer when cosT > 0.
              const x0 = sinT * radius;
              const z0 = cosT * radius;
              const y0 = 0;

              // Tilt pitch around X (front dips down when z0 > 0, back rises up when z0 < 0).
              const y1 = y0 * cosP + z0 * sinP;
              const z1 = -y0 * sinP + z0 * cosP;

              // Subtle diagonal roll around Z.
              const x2 = x0 * cosR - y1 * sinR;
              const y2 = x0 * sinR + y1 * cosR;

              const scale = fov / Math.max(260, fov - z1);
              const sx = centerX + x2 * scale;
              const sy = centerY + y2 * scale;
              const normZ = z1 / radius;
              const g: Glyph = { ch, sx, sy, sz: z1, scale, cosT, sinT, normZ };
              if (z1 < 0) backGlyphs.push(g);
              else frontGlyphs.push(g);
            }

            const drawPass = (
              targetCtx: CanvasRenderingContext2D,
              list: Glyph[],
              isFront: boolean,
            ) => {
              // Painter's algorithm: farthest first.
              list.sort((a, b) => a.sz - b.sz);
              targetCtx.textAlign = "center";
              targetCtx.textBaseline = "middle";
              const depthSlices = isFront ? 5 : 3;

              for (let i = 0; i < list.length; i += 1) {
                const g = list[i]!;
                const horizSquash = Math.max(0.14, Math.abs(g.cosT));
                const alpha = isFront
                  ? (0.62 + 0.38 * Math.min(1, g.normZ)) * oAlpha
                  : (0.26 + 0.19 * Math.max(0, 1 + g.normZ)) * oAlpha;

                targetCtx.save();
                targetCtx.translate(g.sx, g.sy);
                targetCtx.rotate(roll);
                targetCtx.scale(horizSquash, 1);
                targetCtx.font = `700 ${Math.round(baseFont * g.scale)}px ${displayFont}`;

                // 3D stepped extrusion slices behind the front glyph face.
                for (let d = depthSlices; d >= 1; d -= 1) {
                  const ox = -g.sinT * d * 1.45 * g.scale;
                  const oy = d * 1.65 * g.scale;
                  targetCtx.globalAlpha = alpha * (isFront ? 0.58 : 0.42);
                  targetCtx.fillStyle = isLight ? "#0b3b1b" : d > 2 ? "#0d4a22" : "#166534";
                  targetCtx.fillText(g.ch, ox, oy);
                }

                // Crisp front glyph face.
                targetCtx.globalAlpha = alpha;
                targetCtx.fillStyle = isLight
                  ? isFront
                    ? "#0f762e"
                    : "#14532d"
                  : isFront
                    ? "#2cff56"
                    : "#1f9e3a";
                targetCtx.fillText(g.ch, 0, 0);

                // Subtle specular top-edge highlight on near-front glyphs.
                if (isFront && !isLight && g.normZ > 0.45) {
                  targetCtx.globalAlpha = alpha * 0.32 * (g.normZ - 0.45) * 1.8;
                  targetCtx.fillStyle = "#d9ffe2";
                  targetCtx.fillText(g.ch, 0, -1.2);
                }
                targetCtx.restore();
              }
              targetCtx.globalAlpha = 1;
            };

            drawPass(bCtx, backGlyphs, false);
            drawPass(fCtx, frontGlyphs, true);
          }
        }
      }

      rafRef.current = requestAnimationFrame(render);
    };

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      orbitRef.current.targetYaw = nx * ((12 * Math.PI) / 180);
      orbitRef.current.targetPitch = -ny * ((6 * Math.PI) / 180);
      if (revealedRef.current && !window.matchMedia(REDUCED_QUERY).matches) {
        setDragX(nx * 6);
      }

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
      setDragX(0);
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
      ref={sectionRef}
      id="top"
      aria-labelledby="hero-title"
      data-portrait-revealed={revealed ? "true" : "false"}
      className="relative isolate h-[100svh] min-h-[620px] w-full overflow-hidden"
    >
      {/* Inline SVG directional motion-blur & subtle 35mm film grain filters */}
      <svg className="sr-only" aria-hidden="true">
        <defs>
          <filter id="hero-shutter-drag" x="-30%" y="-5%" width="160%" height="110%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="16 0.6" />
          </filter>
          <filter id="hero-film-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves="2"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>
      </svg>

      {/* Layer 1 (z-0): Studio vignette + soft backlight halo + 4 corner crosshairs + coordinate */}
      <div aria-hidden="true" className="hero-vignette pointer-events-none absolute inset-0 z-0" />
      <div aria-hidden="true" className="hero-backlight pointer-events-none absolute inset-0 z-0" />
      <div
        aria-hidden="true"
        className={cn(
          "hero-reveal-glow ease-pixel pointer-events-none absolute inset-0 z-0 transition-opacity duration-700",
          revealed ? "opacity-100" : "opacity-0",
        )}
      />
      {/* 4 ultra-faint technical corner crosshairs + top coordinate annotation */}
      <div
        aria-hidden="true"
        className="text-muted/25 pointer-events-none absolute inset-0 z-0 font-mono text-[11px] select-none"
      >
        <span className="absolute top-14 left-6">+</span>
        <span className="absolute top-14 right-14 md:right-16">+</span>
        <span className="absolute bottom-28 left-6 hidden sm:inline">+</span>
        <span className="absolute right-6 bottom-28 hidden sm:inline">+</span>
        <span className="text-muted/45 absolute top-4 left-1/2 hidden -translate-x-1/2 text-[10px] tracking-[0.26em] md:inline">
          SYS.00 // JKT
        </span>
      </div>

      {/* Layer 2 (z-10): Edge-to-Edge Giant Background Typography (Dot Mode) + Back 3D Orbit Canvas (Reveal Mode) */}
      <div className="pointer-events-none absolute inset-x-0 top-[56%] z-10 flex -translate-y-1/2 justify-center overflow-hidden px-2 select-none md:top-[42%]">
        <h1
          id="hero-title"
          className={cn(
            "font-display ease-pixel text-center text-[clamp(4.75rem,20.5vw,22rem)] leading-[0.84] font-bold tracking-[-0.045em] whitespace-nowrap uppercase transition-opacity duration-700",
            revealed
              ? "text-green opacity-0"
              : "text-white opacity-40 [html[data-theme=light]_&]:opacity-42",
          )}
        >
          ANALYST
          <span className="sr-only"> — Desi Armanda Sari. {headline}</span>
        </h1>
      </div>
      <canvas
        ref={backOrbitRef}
        aria-hidden="true"
        data-hero-orbit-back=""
        className="pointer-events-none absolute inset-0 z-10 size-full blur-[1.1px]"
      />

      {/* Layer 3 (z-20): Centered Cutout Portrait (Sobel 3D Particle Cloud <-> Slow-Shutter Reveal) */}
      <div
        ref={bustRef}
        className="pointer-events-none absolute bottom-0 left-1/2 z-20 h-[56svh] max-w-[92vw] -translate-x-1/2 sm:h-[62svh] md:h-[clamp(480px,80svh,860px)] md:max-w-none"
        style={{
          aspectRatio: `${cutout.width} / ${cutout.height}`,
        }}
      >
        {/* 3-Layer Slow-Shutter Horizontal Motion-Drag Composite (REVEAL mode) */}
        <div
          className={cn(
            "hero-bust-mask ease-pixel absolute inset-0 overflow-visible transition-opacity duration-600",
            revealed || !canvasReady ? "opacity-100" : "opacity-0",
          )}
        >
          {/* Back Trail Left (z-0) */}
          <Image
            src={cutout}
            loading="eager"
            alt=""
            aria-hidden="true"
            sizes="(min-width: 1024px) 540px, 85vw"
            className="shutter-trail-left ease-pixel absolute inset-0 z-0 size-full object-contain object-bottom transition-transform duration-500"
            style={{
              transform: `translate3d(${(-10 - dragX).toFixed(1)}px, 0, 0)`,
            }}
          />
          {/* Back Trail Right (z-0, warm halation bloom in dark mode) */}
          <Image
            src={cutout}
            alt=""
            aria-hidden="true"
            sizes="(min-width: 1024px) 540px, 85vw"
            className="shutter-trail-right ease-pixel absolute inset-0 z-0 size-full object-contain object-bottom transition-transform duration-500"
            style={{
              transform: `translate3d(${(12 + dragX).toFixed(1)}px, 0, 0)`,
            }}
          />
          {/* Primary Anchor Layer (z-10, crisp facial features with subtle analog matte softness) */}
          <Image
            src={cutout}
            alt="Portrait of Desi Armanda Sari"
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 540px, 85vw"
            className="shutter-anchor absolute inset-0 z-10 size-full object-contain object-bottom"
          />
          {/* Lightweight masked 35mm film grain overlay strictly over the portrait */}
          <div
            aria-hidden="true"
            className="shutter-grain pointer-events-none absolute inset-0 z-20"
            style={{
              WebkitMaskImage: `url(${cutout.src})`,
              maskImage: `url(${cutout.src})`,
              WebkitMaskSize: "contain",
              maskSize: "contain",
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskPosition: "bottom center",
              maskPosition: "bottom center",
            }}
          />
        </div>

        {/* Overscanned 3D Perspective Canvas 2D particle cloud */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={cn(
            "hero-bust-mask ease-pixel pointer-events-none absolute top-[-22%] left-[-25%] h-[122%] w-[150%] transition-opacity duration-600",
            !revealed && canvasReady ? "opacity-100" : "opacity-0",
          )}
        />
      </div>

      {/* Front 3D Orbit Canvas (z-30, sweeps in front of lower blazer/waist, never obscures face) */}
      <canvas
        ref={frontOrbitRef}
        aria-hidden="true"
        data-hero-orbit-front=""
        className="pointer-events-none absolute inset-0 z-30 size-full"
      />

      {/* Layer 4 (z-40): Minimal Edge Framing (strictly clear above orbit canvas, telemetry & dock) */}
      <div className="pointer-events-none absolute inset-0 z-40">
        {/* Mobile-only upper editorial focal block so tall 9:20 phone screens feel balanced */}
        <div className="absolute inset-x-0 top-16 flex flex-col items-center px-6 text-center md:hidden">
          <p className="text-green font-mono text-[10px] tracking-[0.22em] uppercase">
            {idDict
              ? "System Analyst · Teknik Industri"
              : "System Analyst · Industrial Engineering"}
          </p>
          <p className="font-display [html[data-theme=light]_&]:text-ink mt-2.5 max-w-[22ch] text-[1.45rem] leading-[1.18] font-semibold tracking-tight text-white sm:text-[1.75rem]">
            {displayHeadline}
          </p>
          <div
            aria-hidden="true"
            className="via-green/45 mt-4 h-px w-24 bg-gradient-to-r from-transparent to-transparent"
          />
        </div>

        {/* Positioning CLI caption: shown on md+ (mobile uses the upper editorial block above) */}
        <p className="text-muted absolute bottom-24 left-6 hidden max-w-[280px] font-mono text-[11px] leading-relaxed md:block">
          <span className="text-green-dim">{"// "}</span>
          {idDict?.hero.caption ?? "turning operational bottlenecks into verified systems"}
          <span
            aria-hidden="true"
            className="animate-blink bg-green ml-0.5 inline-block h-[10px] w-[5px] translate-y-[1px] sm:h-[11px] sm:w-[6px]"
          />
        </p>

        {/* Bottom-center frosted-glass REVEAL / BACK TO DOTS pill */}
        <div className="pointer-events-auto absolute bottom-[5.25rem] left-1/2 -translate-x-1/2 md:bottom-24">
          <button
            type="button"
            onClick={() => setManualMode(revealed ? "dots" : "photo")}
            aria-pressed={revealed}
            data-portrait-toggle=""
            className="border-border-strong bg-panel/88 hover:border-amber hover:text-amber shadow-pixel ease-pixel inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] font-medium tracking-[0.14em] whitespace-nowrap text-white uppercase backdrop-blur-md transition-all duration-300 sm:px-5 sm:tracking-[0.16em]"
          >
            <span
              aria-hidden="true"
              className={cn(
                "size-2 rounded-full transition-colors duration-300",
                revealed ? "bg-amber" : "bg-green",
              )}
            />
            {revealed
              ? (idDict?.hero.backToDots ?? "Back to dots")
              : (idDict?.hero.reveal ?? "Reveal")}
          </button>
        </div>

        {/* Bottom-right minimal Download CV (sm+) + Scroll indicator (all viewports) */}
        <div className="pointer-events-auto absolute right-4 bottom-[5.25rem] flex items-center gap-4 sm:right-6 sm:gap-5 md:bottom-24">
          {cvPdf ? (
            <a
              href={cvPdf}
              download="desi-armanda-sari-cv.pdf"
              className="text-muted hidden min-h-10 items-center gap-1 font-mono text-[11px] tracking-wider uppercase transition-colors hover:text-white sm:inline-flex"
            >
              [ {idDict?.hero.downloadCv ?? "Download CV"}
              <ArrowUpRight aria-hidden="true" className="text-amber size-3.5" /> ]
            </a>
          ) : null}
          <a
            href="#projects"
            className="text-muted hover:text-green inline-flex min-h-10 items-center gap-1 font-mono text-[10px] tracking-wider uppercase transition-colors sm:text-[11px]"
          >
            {idDict?.hero.scroll ?? "Scroll"}
            <ArrowDown aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </div>
      {/* Soft transparent edge so Hero melts seamlessly into #projects */}
      <div
        aria-hidden="true"
        data-hero-bottom-blend=""
        className="from-bg via-bg/75 pointer-events-none absolute inset-x-0 bottom-0 z-30 h-32 bg-gradient-to-t to-transparent"
      />
    </section>
  );
}

export { ParticlePortraitHero };
