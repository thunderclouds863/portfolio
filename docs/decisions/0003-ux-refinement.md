# 0003 — UX, Visual Breathing Room & Motion Refinement

Status: accepted (2026-12-17, confirmed by Desi in Phase 1 review)

`AGENTS.md` requires any divergence from PRD visual rules to be confirmed and recorded. This note
documents the approved Phase 2 refinement built on `feat/ux-refinement` (branched from `origin/main`).

## 1. Expanded 3-tier surface palette & soft borders

- **Previous (PRD section 6):** Strict 9-color palette, 0 border-radius, hard pixel offset shadows.
- **Decision:** Preserve the signature terminal greens (`#2CFF56` / `#1F9E3A` dark; `rgb(15 118 46)` /
  `rgb(22 101 52)` light) and amber (`#FFB200` dark; `rgb(180 83 9)` light) as identity accents
  (10–15% visual weight). Expand surfaces to calm 3-tier neutrals (`bg`, `panel`, `elevated`) with
  `8%` hairline borders, subtle rounding (`rounded-2xl` cards, `rounded-full` pills), and soft
  elevation shadows. All text tokens remain verified ≥ 4.5:1 WCAG AA in `tests/unit/tokens.test.ts`.

## 2. Typography upgrade

- **Previous (PRD section 6):** `Press Start 2P` for display and labels.
- **Decision:** Replace `Press Start 2P` with **Space Grotesk** (display & headings) paired with
  **IBM Plex Sans** (body) and **JetBrains Mono** (labels, metadata, CLI prompts, tags) to eliminate
  8-line hero headline wrapping and improve long-page readability.

## 3. Hero architecture (Option B)

- **Previous (ADR 0002 #2):** Static tinted photo layered behind overlapping `process.map`,
  `session.log`, binary digits, scanlines, and pixel icons.
- **Decision:** Replace the collage with a calm, single-focus Canvas 2D dot-matrix particle portrait
  with subtle cursor repulsion (0% idle CPU) and a minimal `Reveal portrait` / `Back to dots` pill
  that cross-fades into the crisp real portrait and shifts the oversized background typography accent
  from green to amber. Defaults to the crisp portrait under `prefers-reduced-motion` and coarse
  (touch) pointers.

## 4. Navigation & Pull-Cord Lamp Switch

- **Previous (PRD section 8 / ADR 0002 #4):** Sticky 64px top nav bar (7 links) + mobile orbit menu +
  header icon theme toggle.
- **Decision:** Replace with a minimal non-sticky top wordmark header, a **floating bottom pill dock**
  (`Work`, `Demos`, `About`, `Contact`, `CV`) across all viewports, and a physics-inspired **Pull-Down
  Cord Switch** pinned at the top-right (`fixed top-0 right-6 md:right-10 z-50`) with drag-to-pull
  resistance, click/keyboard fallback, View Transitions API radial clip-path reveal (350ms CSS fallback),
  `localStorage` persistence, and `prefers-color-scheme` support.

## 5. Progressive disclosure & `/cv` timeline

- Keep `/` evidence-first (no CV duplication). Refine Experience on `/cv` into an interactive
  single-focus milestone timeline with a `Show all` toggle while preserving a full flat print list
  for A4 printing (`FR-CV-03`).
- Add slide-over `View details` drawers on project cards, a tabbed `StackExplorer` with expandable
  per-skill project evidence, expandable evidence links on Capabilities, and a flip/open `CvBooklet`
  in Contact.
