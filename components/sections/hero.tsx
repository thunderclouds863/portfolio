import { ID_PROFILE } from "@/lib/i18n/id-content";
import type { ProfileView, SettingsView } from "@/lib/views";

import { ParticlePortraitHero } from "./particle-portrait-hero";

type HeroProps = { profile: ProfileView | null; settings: SettingsView | null };

// Phase 3: Full-viewport 4-layer depth-sandwiched 3D Particle Portrait Hero.
// Detailed pitch & availability live right below the fold in About (#about).
function Hero({ profile }: HeroProps) {
  return (
    <ParticlePortraitHero
      headline={
        profile?.headline ??
        "System Analyst who turns operational bottlenecks into working, verified systems."
      }
      headlineId={ID_PROFILE.headline}
      cvPdf={profile?.cvPdf ?? null}
    />
  );
}

export { Hero };
