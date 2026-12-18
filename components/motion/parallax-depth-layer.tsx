"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";

type ParallaxDepthLayerProps = {
  /** Max vertical offset in px (desktop lg+ only). */
  offset?: number;
  className?: string;
  children: ReactNode;
};

function ParallaxDepthLayer({ offset = 28, className, children }: ParallaxDepthLayerProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      if (window.innerWidth < 1024) {
        el.style.transform = "";
        return;
      }
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Normalized [-1, 1] around viewport center
      const progress = Math.max(-1, Math.min(1, (rect.top + rect.height * 0.5 - vh * 0.5) / vh));
      el.style.transform = `translate3d(0, ${(progress * offset).toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      el.style.transform = "";
    };
  }, [offset]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}

export { ParallaxDepthLayer };
