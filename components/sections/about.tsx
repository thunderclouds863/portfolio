import { Missing } from "@/components/content/missing";
import { DraftBadge, Val, isFilled } from "@/components/content/val";
import { MarkdocContent } from "@/components/markdoc/markdoc-content";
import { formatYearOrMonth } from "@/lib/format";
import { nodeFromJson } from "@/lib/markdoc";
import type { EducationView, ProfileView } from "@/lib/views";
import { HologramRingBackdrop } from "@/components/motion/hologram-ring-backdrop";
import { ParallaxDepthLayer } from "@/components/motion/parallax-depth-layer";
import { Reveal } from "@/components/motion/reveal";

import { Section } from "./section";

type AboutProps = { profile: ProfileView | null; education: EducationView | undefined };

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-border flex flex-col gap-1 border-b pb-3 last:border-b-0 last:pb-0">
      <dt className="text-meta text-green-dim">{label}</dt>
      <dd className="text-white">{children}</dd>
    </div>
  );
}

// FR-ABT-01: two short paragraphs + facts panel in a terminal frame.
function About({ profile, education }: AboutProps) {
  const range =
    education && formatYearOrMonth(education.start) && formatYearOrMonth(education.end)
      ? `${formatYearOrMonth(education.start)} – ${formatYearOrMonth(education.end)}`
      : null;

  return (
    <Section id="about" number="02" title="My Edge: Industrial Engineering × System Delivery">
      <Reveal stagger className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex max-w-[62ch] flex-col gap-5 leading-[1.7] lg:col-span-7 [&_p+p]:mt-4">
          <div className="flex items-center gap-3">
            <p className="text-meta text-green-dim text-xs">
              <span className="text-amber">&gt;</span> whoami
            </p>
            <DraftBadge show={!!profile?.isDraft} />
          </div>
          {isFilled(profile?.headline) ? (
            <p className="font-display text-xl leading-snug font-semibold text-white md:text-2xl">
              {profile.headline}
            </p>
          ) : null}
          {isFilled(profile?.subheadline) ? (
            <p className="text-meta text-green text-xs">{profile.subheadline}</p>
          ) : null}
          {!profile ? (
            <Missing what="About text (IN-01)" />
          ) : profile.aboutTodo ? (
            <Missing what={profile.aboutTodo} />
          ) : (
            <MarkdocContent node={nodeFromJson(profile.aboutAst)} />
          )}
        </div>

        <ParallaxDepthLayer offset={24} className="lg:col-span-5">
          <div className="border-border/70 bg-panel/35 relative mb-5 overflow-hidden rounded-2xl border">
            <HologramRingBackdrop density="subtle" className="h-44 sm:h-52" />
            <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-4">
              <span className="text-meta text-green font-mono text-[10px] tracking-[0.18em] uppercase">
                Hologram // Identity Field
              </span>
              <span className="text-muted font-mono text-[11px]">
                Emerald &amp; amber depth telemetry
              </span>
            </div>
          </div>
          <aside
            aria-label="Facts"
            className="border-border bg-panel/25 relative flex flex-col gap-4 overflow-hidden rounded-2xl border p-6 backdrop-blur-sm lg:p-7"
          >
            <div
              aria-hidden="true"
              className="from-green/10 to-amber/5 pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br via-transparent"
            />
            <p className="text-meta text-green-dim text-xs">
              <span className="text-amber">&gt;</span> cat about.txt
            </p>
            <dl className="flex flex-col gap-3">
              <Fact label="education">
                {education ? (
                  <>
                    {education.degree} {education.major}, {education.institution}
                    <span className="text-meta text-muted block">
                      {range ?? <Missing what="study dates" />}
                      {isFilled(education.gpa) ? ` · grade ${education.gpa}` : null}
                    </span>
                  </>
                ) : (
                  <Missing what="education entry (IN-03)" />
                )}
              </Fact>
              <Fact label="location">
                <Val value={profile?.location} what="location (IN-10)" />
              </Fact>
              {profile && profile.preferredLocations.length > 0 ? (
                <Fact label="available in">{profile.preferredLocations.join(" / ")}</Fact>
              ) : null}
              {education && education.focusAreas.length > 0 ? (
                <Fact label="focus areas">{education.focusAreas.join(", ")}</Fact>
              ) : null}
            </dl>
          </aside>
        </ParallaxDepthLayer>
      </Reveal>
    </Section>
  );
}

export { About };
