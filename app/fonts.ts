import { IBM_Plex_Sans, JetBrains_Mono, Space_Grotesk } from "next/font/google";

// ADR 0003: Space Grotesk (display/headings), IBM Plex Sans (body), JetBrains Mono (meta/code).
// Self-hosted via next/font, Latin subset, display swap.
export const spaceGrotesk = Space_Grotesk({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
});

export const plexSans = IBM_Plex_Sans({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plex-sans",
});

export const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const fontVariables = [
  spaceGrotesk.variable,
  plexSans.variable,
  jetbrainsMono.variable,
].join(" ");
