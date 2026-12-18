export function attachMobileDofFocus(
  rail: HTMLOListElement,
  getCards: () => (HTMLLIElement | null)[],
  onActiveChange: (idx: number) => void,
): () => void {
  let rafId = 0;

  const update = () => {
    const isMobile = window.innerWidth < 768;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = getCards();

    if (!isMobile) {
      cards.forEach((el) => {
        if (!el) return;
        el.style.transform = "";
        el.style.filter = "";
      });
      return;
    }

    const railRect = rail.getBoundingClientRect();
    const railCenter = railRect.left + railRect.width * 0.5;
    let closestIdx = 0;
    let closestDist = Infinity;

    cards.forEach((el, idx) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cardCenter = rect.left + rect.width * 0.5;
      const signed = (cardCenter - railCenter) / Math.max(1, railRect.width * 0.58);
      const d = Math.min(1, Math.abs(signed));
      if (d < closestDist) {
        closestDist = d;
        closestIdx = idx;
      }
      if (reduced) {
        el.style.transform = "";
        el.style.filter = "";
      } else {
        const scale = 1 - d * 0.14;
        const blur = d * 3.5;
        const sat = 1 - d * 0.4;
        const rotY = Math.max(-14, Math.min(14, -signed * 14));
        el.style.transform = `perspective(900px) scale(${scale.toFixed(3)}) rotateY(${rotY.toFixed(1)}deg)`;
        el.style.filter =
          blur > 0.15 ? `blur(${blur.toFixed(2)}px) saturate(${sat.toFixed(2)})` : "none";
      }
    });

    onActiveChange(closestIdx);
  };

  const schedule = () => {
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(update);
  };

  schedule();
  rail.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  return () => {
    cancelAnimationFrame(rafId);
    rail.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  };
}
