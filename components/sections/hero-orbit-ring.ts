let cachedDisplayFont: string | null = null;

export type HeroOrbitParams = {
  section: HTMLElement;
  backOrbit: HTMLCanvasElement;
  frontOrbit: HTMLCanvasElement;
  revealed: boolean;
  isReducedMotion: boolean;
  isLight: boolean;
  yaw: number;
  now: number;
  alphaRef: { current: number };
};

export type DrawHeroOrbitFn = (params: HeroOrbitParams) => void;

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

export function drawHeroOrbitRing({
  section,
  backOrbit,
  frontOrbit,
  revealed,
  isReducedMotion,
  isLight,
  yaw,
  now,
  alphaRef,
}: HeroOrbitParams): void {
  const targetAlpha = revealed ? 1 : 0;
  alphaRef.current = isReducedMotion
    ? targetAlpha
    : alphaRef.current + (targetAlpha - alphaRef.current) * 0.08;

  const oAlpha = alphaRef.current;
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
  if (!bCtx || !fCtx) return;

  bCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  fCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  bCtx.clearRect(0, 0, sw, sh);
  fCtx.clearRect(0, 0, sw, sh);
  if (oAlpha <= 0.008 || sw <= 0 || sh <= 0) return;

  const ringText = "ANALYST  ·  ANALYST  ·  ";
  const chars = ringText.length;
  const radius = Math.max(195, Math.min(sw * 0.39, 410));
  const centerX = sw * 0.5;
  const centerY = sh * (sw < 640 ? 0.63 : 0.61);
  const pitch = (15 * Math.PI) / 180;
  const roll = (-6 * Math.PI) / 180;
  const cosP = Math.cos(pitch);
  const sinP = Math.sin(pitch);
  const cosR = Math.cos(roll);
  const sinR = Math.sin(roll);
  const fov = 920;
  const spin = isReducedMotion ? 0.35 : (now / 1000) * 0.18 + yaw * 0.5;
  const baseFont = Math.max(44, Math.min(sw * 0.068, 92));
  const displayFont =
    cachedDisplayFont ??
    (() => {
      const titleEl = document.getElementById("hero-title");
      cachedDisplayFont = titleEl
        ? getComputedStyle(titleEl).fontFamily
        : '"Space Grotesk", system-ui, sans-serif';
      return cachedDisplayFont;
    })();

  const backGlyphs: Glyph[] = [];
  const frontGlyphs: Glyph[] = [];

  for (let i = 0; i < chars; i += 1) {
    const ch = ringText[i]!;
    if (ch === " ") continue;
    const theta = (i / chars) * Math.PI * 2 + spin;
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    const x0 = sinT * radius;
    const z0 = cosT * radius;
    const y1 = z0 * sinP;
    const z1 = z0 * cosP;
    const x2 = x0 * cosR - y1 * sinR;
    const y2 = x0 * sinR + y1 * cosR;
    const scale = fov / Math.max(260, fov - z1);
    const g: Glyph = {
      ch,
      sx: centerX + x2 * scale,
      sy: centerY + y2 * scale,
      sz: z1,
      scale,
      cosT,
      sinT,
      normZ: z1 / radius,
    };
    if (z1 < 0) backGlyphs.push(g);
    else frontGlyphs.push(g);
  }

  const drawPass = (targetCtx: CanvasRenderingContext2D, list: Glyph[], isFront: boolean) => {
    list.sort((a, b) => a.sz - b.sz);
    targetCtx.textAlign = "center";
    targetCtx.textBaseline = "middle";
    const depthSlices = isFront ? 5 : 3;

    for (let i = 0; i < list.length; i += 1) {
      const g = list[i]!;
      const alpha = isFront
        ? (0.62 + 0.38 * Math.min(1, g.normZ)) * oAlpha
        : (0.26 + 0.19 * Math.max(0, 1 + g.normZ)) * oAlpha;

      targetCtx.save();
      targetCtx.translate(g.sx, g.sy);
      targetCtx.rotate(roll);
      targetCtx.scale(Math.max(0.14, Math.abs(g.cosT)), 1);
      targetCtx.font = `700 ${Math.round(baseFont * g.scale)}px ${displayFont}`;

      for (let d = depthSlices; d >= 1; d -= 1) {
        targetCtx.globalAlpha = alpha * (isFront ? 0.58 : 0.42);
        targetCtx.fillStyle = isLight ? "#0b3b1b" : d > 2 ? "#0d4a22" : "#166534";
        targetCtx.fillText(g.ch, -g.sinT * d * 1.45 * g.scale, d * 1.65 * g.scale);
      }

      targetCtx.globalAlpha = alpha;
      targetCtx.fillStyle = isLight
        ? isFront
          ? "#0f762e"
          : "#14532d"
        : isFront
          ? "#2cff56"
          : "#1f9e3a";
      targetCtx.fillText(g.ch, 0, 0);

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
