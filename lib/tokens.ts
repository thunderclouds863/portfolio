// Design colour tokens — PRD section 6 + owner override ADR 0003 (3-tier surface neutrals
// with preserved brand green/amber accents, WCAG AA >= 4.5:1 for text).
// app/globals.css must declare the same hex values (checked in tests/unit/tokens.test.ts).
export type ColorToken = {
  name:
    | "bg"
    | "panel"
    | "elevated"
    | "green"
    | "green-dim"
    | "muted"
    | "amber"
    | "white"
    | "yellow"
    | "red";
  prdName: string;
  hex: string;
  use: string;
  /** Used for text (needs >= 4.5:1) or only for UI/borders (needs >= 3:1). */
  kind: "surface" | "text" | "ui";
};

export const colorTokens: readonly ColorToken[] = [
  {
    name: "bg",
    prdName: "--bg",
    hex: "#070A08",
    use: "Tier 0 canvas background",
    kind: "surface",
  },
  {
    name: "panel",
    prdName: "--panel",
    hex: "#0E1410",
    use: "Tier 1 lifted card/drawer surface",
    kind: "surface",
  },
  {
    name: "elevated",
    prdName: "--elevated",
    hex: "#151E18",
    use: "Tier 2 hover/inset/pill surface",
    kind: "surface",
  },
  {
    name: "green",
    prdName: "--green",
    hex: "#2CFF56",
    use: "Primary brand accent, active states, dot matrix",
    kind: "text",
  },
  {
    name: "green-dim",
    prdName: "--green-dim",
    hex: "#1F9E3A",
    use: "Secondary accent, subtle markers, UI borders",
    kind: "ui",
  },
  {
    name: "muted",
    prdName: "--text-muted",
    hex: "#A3B8A8",
    use: "Secondary / long-form body text",
    kind: "text",
  },
  {
    name: "amber",
    prdName: "--amber",
    hex: "#FFB200",
    use: "Primary CTAs, pull-cord glow, focus ring, highlights",
    kind: "text",
  },
  {
    name: "white",
    prdName: "--white",
    hex: "#F2F6F3",
    use: "Primary text and headings",
    kind: "text",
  },
  {
    name: "yellow",
    prdName: "--yellow",
    hex: "#FFD700",
    use: "Status / warning badges",
    kind: "text",
  },
  {
    name: "red",
    prdName: "--red",
    hex: "#FF5C5C",
    use: "Errors only",
    kind: "text",
  },
];
