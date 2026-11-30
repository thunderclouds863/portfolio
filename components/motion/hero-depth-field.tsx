import type { CSSProperties } from "react";

import { PixelIcon } from "@/components/pixel/pixel-icon";
import type { PixelIconName } from "@/components/pixel/pixel-icons";

import { ParallaxLayer } from "./parallax-layer";

// Hero-wide depth field (PRD 7 parallax, decorative only). Three depths spread
// over the whole hero, placed in its empty areas (top band, the gap between the
// text and the portrait, the side gutters and the bottom padding) so nothing
// sits behind the headline or body text:
//   L0  data horizon (pixel bar skyline)   scroll 0.15  far, dim
//   L1  pixel particles                    scroll 0.35  mid, twinkle
//   L1b code fragments                     scroll 0.6   mid-near
//   L3  pixel sprites                      scroll 1.15  near, bright
// ParallaxLayer keeps travel within 120px, writes transform only, and is static
// on phones and under reduced motion. The whole field is hidden below 768px.

/** Bar heights (px) of the data horizon, left to right; repeats across the width. */
const BARS = [36, 58, 44, 82, 64, 30, 96, 72, 50, 110, 86, 40, 68, 120, 92, 54, 76, 46, 100, 62];
const BAR_W = 24;
const BAR_GAP = 8;
const HORIZON_W = 1600;
const HORIZON_H = 128;

type Spot = { x: string; y: string; size: number; delay: string };

// Mid-depth particles. x/y are % of the hero section.
const PARTICLES: readonly Spot[] = [
  { x: "34%", y: "9%", size: 6, delay: "0s" },
  { x: "46%", y: "6%", size: 4, delay: "1.2s" },
  { x: "53%", y: "15%", size: 8, delay: "2.1s" },
  { x: "61%", y: "5%", size: 4, delay: "0.6s" },
  { x: "57%", y: "38%", size: 6, delay: "1.8s" },
  { x: "59%", y: "63%", size: 4, delay: "2.7s" },
  { x: "2%", y: "28%", size: 6, delay: "0.9s" },
  { x: "3%", y: "68%", size: 4, delay: "2.4s" },
  { x: "97%", y: "18%", size: 6, delay: "1.5s" },
  { x: "98%", y: "56%", size: 4, delay: "0.3s" },
  { x: "42%", y: "94%", size: 6, delay: "2s" },
  { x: "71%", y: "95%", size: 4, delay: "1.1s" },
  { x: "88%", y: "92%", size: 8, delay: "2.9s" },
];

// Mid-near code fragments: plain ASCII, decorative, no claims.
const FRAGMENTS: readonly { text: string; x: string; y: string }[] = [
  { text: "[ as-is ]", x: "28%", y: "4%" },
  { text: "0x1F >> to-be", x: "66%", y: "11%" },
  { text: "{ ok }", x: "24%", y: "95%" },
];

const SPRITES: readonly { name: PixelIconName; x: string; y: string; size: 16 | 24 | 32 }[] = [
  { name: "cursor", x: "50%", y: "12%", size: 32 },
  { name: "gear", x: "61%", y: "88%", size: 24 },
  { name: "arrow", x: "36%", y: "93%", size: 24 },
];

function at(x: string, y: string): CSSProperties {
  return { left: x, top: y };
}

function DataHorizon() {
  const step = BAR_W + BAR_GAP;
  const count = Math.ceil(HORIZON_W / step);
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${HORIZON_W} ${HORIZON_H}`}
      preserveAspectRatio="xMidYMax slice"
      className="text-green-dim h-32 w-full"
    >
      {Array.from({ length: count }, (_, i) => {
        const h = BARS[i % BARS.length]!;
        return (
          <rect
            key={i}
            x={i * step + 0.5}
            y={HORIZON_H - h + 0.5}
            width={BAR_W - 1}
            height={h - 1}
            fill="currentColor"
            fillOpacity={0.08}
            stroke="currentColor"
            strokeOpacity={0.35}
            strokeWidth={1}
          />
        );
      })}
    </svg>
  );
}

function HeroDepthField() {
  return (
    <div
      aria-hidden="true"
      data-hero-depth=""
      className="pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden md:block"
    >
      {/* L0 — far: data horizon along the bottom edge. */}
      <ParallaxLayer speed={0.15} layer="hero-L0" className="absolute inset-x-0 bottom-0">
        <DataHorizon />
      </ParallaxLayer>

      {/* L1 — mid: twinkling pixel particles in the empty areas. */}
      <ParallaxLayer speed={0.35} layer="hero-L1" className="absolute inset-0">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="hero-particle bg-green absolute"
            style={{ ...at(p.x, p.y), width: p.size, height: p.size, animationDelay: p.delay }}
          />
        ))}
      </ParallaxLayer>

      {/* L1b — mid-near: faint code fragments. */}
      <ParallaxLayer speed={0.6} layer="hero-L1b" className="absolute inset-0">
        {FRAGMENTS.map((f) => (
          <span
            key={f.text}
            className="text-green-dim absolute font-mono text-[11px] whitespace-nowrap"
            style={at(f.x, f.y)}
          >
            {f.text}
          </span>
        ))}
      </ParallaxLayer>

      {/* L3 — near: bright sprites that move ahead of the content. */}
      <ParallaxLayer speed={1.15} layer="hero-L3" className="absolute inset-0">
        {SPRITES.map((s) => (
          <span key={s.name} className="text-amber absolute" style={at(s.x, s.y)}>
            <PixelIcon name={s.name} size={s.size} />
          </span>
        ))}
      </ParallaxLayer>
    </div>
  );
}

export { HeroDepthField };
