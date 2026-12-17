import type { ReactNode } from "react";

import { PageGrid } from "@/components/motion/page-grid";

import { BottomDock } from "./bottom-dock";
import { Footer } from "./footer";
import { Nav } from "./nav";
import { PullCordSwitch } from "./pull-cord-switch";
import { ScanlineOverlay } from "./scanline-overlay";
import { SkipLink } from "./skip-link";
import { SpatialHud } from "./spatial-hud";

// Public site chrome: skip link, minimal top wordmark, top-right pull-cord lamp switch,
// main landmark, footer, floating bottom pill dock, and subtle background texture.
function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col pb-28 antialiased print:pb-0">
      <PageGrid />
      <SkipLink />
      <Nav />
      <PullCordSwitch />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <Footer />
      <SpatialHud />
      <BottomDock />
      <ScanlineOverlay />
    </div>
  );
}

export { SiteChrome };
