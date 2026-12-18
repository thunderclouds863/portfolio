"use client";

import { useEffect, useRef } from "react";

type ProjectDepthStackProps = {
  children: React.ReactNode;
};

export function ProjectDepthStack({ children }: ProjectDepthStackProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = wrapRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let rafId = 0;

    function update() {
      rafId = 0;
      if (!root) return;

      const items = Array.from(root.querySelectorAll<HTMLLIElement>("li[data-caps]")).filter(
        (li) => li.offsetParent !== null,
      );
      const isDesktop = window.innerWidth >= 768;

      for (let i = 0; i < items.length; i += 1) {
        const li = items[i]!;
        const card = li.querySelector<HTMLElement>("[data-depth-card]");
        if (!card) continue;

        let progress = 0;

        if (isDesktop) {
          const next = items[i + 1];
          if (next) {
            const currRect = li.getBoundingClientRect();
            const nextRect = next.getBoundingClientRect();
            const triggerDist = Math.max(240, currRect.height * 0.85);
            const gap = nextRect.top - currRect.top;
            progress = Math.max(0, Math.min(1, 1 - gap / triggerDist));
          }
        } else {
          // Mobile: recede subtly as the card scrolls past the top header
          const rect = li.getBoundingClientRect();
          const exitStart = 84;
          if (rect.top < exitStart) {
            progress = Math.max(
              0,
              Math.min(1, (exitStart - rect.top) / Math.max(260, rect.height)),
            );
          }
        }

        if (progress <= 0.005) {
          card.style.transform = "translate3d(0, 0, 0) scale(1)";
          card.style.opacity = "1";
          card.style.filter = "none";
        } else {
          const scale = 1 - progress * (isDesktop ? 0.085 : 0.055);
          const shiftY = -progress * (isDesktop ? 22 : 10);
          const opacity = 1 - progress * (isDesktop ? 0.58 : 0.45);
          const blur = isDesktop ? progress * 2.4 : 0;

          card.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
          card.style.opacity = opacity.toFixed(3);
          card.style.filter = blur > 0.15 ? `blur(${blur.toFixed(1)}px)` : "none";
        }
      }
    }

    function schedule() {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(update);
      }
    }

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    // Recalculate when filter chips toggle visibility via CSS/data attributes
    const mo = new MutationObserver(schedule);
    mo.observe(document.documentElement, { attributes: true, subtree: false });
    mo.observe(root, { attributes: true, subtree: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      mo.disconnect();
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative">
      {children}
    </div>
  );
}
