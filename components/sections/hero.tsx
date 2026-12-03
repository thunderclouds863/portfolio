import { Missing } from "@/components/content/missing";
import { DraftBadge, Val, isFilled } from "@/components/content/val";
import { Button } from "@/components/ui/button";
import { StatusChip } from "@/components/ui/status-chip";
import { joinOr, workModeLabel } from "@/lib/format";
import { DEFAULT_AVAILABILITY_LABEL, DEFAULT_AVAILABILITY_SUMMARY } from "@/lib/schema";
import type { ProfileView, SettingsView } from "@/lib/views";

import { HeroDepthField } from "@/components/motion/hero-depth-field";
import { TerminalSequence, type TerminalStep } from "@/components/motion/terminal-sequence";

import { HeroVisual } from "./hero-visual";

const HERO_TERMINAL_STEPS: readonly TerminalStep[] = [
  { command: "> analyze --brd --erd --dfd", output: "Mapping 3-branch process, RBAC & NFR SLA..." },
  {
    command: "> build --stack=django,docker",
    output: "Shipping full-stack inventory & ERP systems...",
  },
  { command: "> jmeter -n -t loadtest.jmx", output: "15 VUs | CSRF correlation | 1,508 orders..." },
  {
    command: "> tune --query --pagination",
    output: "Latency -97.3% (4,353ms -> 119ms) | +470% TPS!",
  },
  {
    command: "> verify --ci-cd --signoff",
    output: "17/17 unit tests PASS | Published Undip Journal ✓",
  },
];

const HERO_EVIDENCE = [
  { metric: "17+", label: "Shipped Systems & Tools" },
  { metric: "-97.3%", label: "Latency Tuned (JMeter)" },
  { metric: "+470%", label: "Throughput Gain (TPS)" },
  { metric: "E-Journal", label: "Published (Undip 2025)" },
] as const;

type HeroProps = { profile: ProfileView | null; settings: SettingsView | null };

// FR-HERO-01: H1 role line, sub-line, status chip, two CTAs, location/availability.
// Server-rendered and readable without JavaScript. Split layout: text 7 / visual 5.
function Hero({ profile, settings }: HeroProps) {
  const availability = profile?.availability;
  const showChip = !!availability?.openToWork && (settings?.showStatusChip ?? true);
  const workModes = (availability?.workModes ?? []).map((m) => workModeLabel[m] ?? m);

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-x-clip">
      <HeroDepthField />
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <TerminalSequence steps={HERO_TERMINAL_STEPS} />

          <DraftBadge show={!!profile?.isDraft} className="self-start" />

          <h1 id="hero-title" className="text-display-1 text-green glow max-w-[22ch]">
            <Val value={profile?.headline} what="hero headline (IN-01)" short />
          </h1>

          <p className="max-w-[60ch] text-lg">
            <Val value={profile?.subheadline} what="sub-headline (IN-01)" />
          </p>

          <dl
            aria-label="Verified evidence highlights"
            className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-4"
          >
            {HERO_EVIDENCE.map((item) => (
              <div
                key={item.label}
                className="bg-panel border-green-dim flex flex-col gap-0.5 border px-3 py-2.5"
              >
                <dt className="text-h3 text-green font-bold">{item.metric}</dt>
                <dd className="text-meta text-muted text-[11px] leading-tight">{item.label}</dd>
              </div>
            ))}
          </dl>

          {showChip ? (
            <StatusChip className="self-start">
              {isFilled(availability.label) ? availability.label : DEFAULT_AVAILABILITY_LABEL}
            </StatusChip>
          ) : null}

          {availability ? (
            <>
              {availability.openToWork ? (
                <p className="text-muted max-w-[60ch] text-sm">
                  {isFilled(availability.summary)
                    ? availability.summary
                    : DEFAULT_AVAILABILITY_SUMMARY}
                </p>
              ) : null}
              <ul
                aria-label="Location and availability"
                className="text-meta text-muted flex flex-col gap-1"
              >
                {profile.preferredLocations.length > 0 ? (
                  <li>
                    <span className="text-green-dim">loc: </span>
                    {profile.preferredLocations.join(" / ")}
                    {workModes.length > 0 ? ` · ${joinOr(workModes)}` : null}
                  </li>
                ) : null}
                {isFilled(availability.availableFrom) ? (
                  <li>
                    <span className="text-green-dim">start: </span>
                    {availability.availableFrom}
                  </li>
                ) : null}
                {availability.freelance ? (
                  <li>
                    <span className="text-green-dim">freelance: </span>
                    {availability.freelanceServices.length > 0
                      ? availability.freelanceServices.join(", ")
                      : "open"}
                  </li>
                ) : null}
              </ul>
            </>
          ) : (
            <Missing what="location and availability (IN-01)" />
          )}

          <div className="mt-2 flex flex-wrap items-center gap-4">
            <Button asChild>
              <a href="#projects">[ View projects ]</a>
            </Button>
            {profile?.cvPdf ? (
              <Button asChild variant="secondary">
                <a href={profile.cvPdf} download="desi-armanda-sari-cv.pdf">
                  [ Download CV ]
                </a>
              </Button>
            ) : (
              <Missing what="CV PDF for the Download CV button (IN-11)" />
            )}
          </div>
        </div>

        <HeroVisual className="lg:col-span-5" />
      </div>
    </section>
  );
}

export { Hero };
