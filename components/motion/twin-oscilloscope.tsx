"use client";

import { useEffect, useRef } from "react";

type TwinOscilloscopeProps = {
  /** Normalized pointer coordinates (-1..1). */
  ptrX: number;
  ptrY: number;
  active: boolean;
  className?: string;
};

/**
 * Minimalist borderless twin-curve Canvas 2D parametric oscilloscope (OSC // LIVE).
 * Displays two subtle sine/Lissajous waveforms + live normalized [ptr-x] / [ptr-y] readouts
 * on both desktop (mouse hover) and mobile (responsive canvas sizing + tap boost).
 */
function TwinOscilloscope({ ptrX, ptrY, active, className }: TwinOscilloscopeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef({ ptrX, ptrY, active });
  const sizeRef = useRef({ w: 280, h: 58 });

  useEffect(() => {
    stateRef.current = { ptrX, ptrY, active };
  }, [ptrX, ptrY, active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let phase = 0;
    let raf = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(140, Math.round(rect.width) || 280);
      const h = Math.max(44, Math.round(rect.height) || 58);
      sizeRef.current = { w, h };
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const draw = () => {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const { w, h } = sizeRef.current;
        if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
          canvas.width = w * dpr;
          canvas.height = h * dpr;
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        const { ptrX: px, ptrY: py, active: isAct } = stateRef.current;
        if (!reduced) phase += isAct ? 0.055 : 0.024;

        const isLight = document.documentElement.dataset.theme === "light";
        const c1 = isLight ? "rgba(15, 118, 46, 0.72)" : "rgba(44, 255, 86, 0.7)";
        const c2 = isLight ? "rgba(180, 83, 9, 0.55)" : "rgba(255, 178, 0, 0.55)";
        const grid = isLight ? "rgba(15, 23, 18, 0.08)" : "rgba(226, 240, 230, 0.08)";

        // Center hairline axis
        ctx.strokeStyle = grid;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, h / 2);
        ctx.lineTo(w, h / 2);
        ctx.stroke();

        // Curve 1: Sine modulated by ptrX
        const freq1 = 2.4 + Math.abs(px) * 1.4;
        const ampScale = h / 58;
        const amp1 = ((isAct ? 14 : 9) + Math.abs(py) * 6) * ampScale;
        ctx.strokeStyle = c1;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 2) {
          const t = (x / w) * Math.PI * 2 * freq1 + phase;
          const env = Math.sin((x / w) * Math.PI);
          const y = h / 2 + Math.sin(t) * amp1 * (0.45 + 0.55 * env);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Curve 2: Harmonic counter-wave modulated by ptrY
        const freq2 = 3.6 + Math.abs(py) * 1.2;
        const amp2 = ((isAct ? 10 : 6) + Math.abs(px) * 5) * ampScale;
        ctx.strokeStyle = c2;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 2) {
          const t = (x / w) * Math.PI * 2 * freq2 - phase * 1.25;
          const env = Math.sin((x / w) * Math.PI);
          const y = h / 2 + Math.cos(t) * amp2 * (0.4 + 0.6 * env);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  const fx = ptrX >= 0 ? `+${ptrX.toFixed(1)}` : ptrX.toFixed(1);
  const fy = ptrY >= 0 ? `+${ptrY.toFixed(1)}` : ptrY.toFixed(1);

  return (
    <div className={className} data-oscilloscope="">
      <div className="text-muted mb-1.5 flex items-center justify-between gap-2 font-mono text-[9px] tracking-wide uppercase sm:tracking-widest">
        <span className="inline-flex shrink-0 items-center gap-1.5">
          <span className="bg-green size-1.5 rounded-full" aria-hidden="true" />
          OSC // LIVE
        </span>
        <span className="tabular-nums">
          [x:{fx} y:{fy}]
        </span>
      </div>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="border-border h-[48px] w-full border-y sm:h-[58px]"
      />
    </div>
  );
}

export { TwinOscilloscope };
