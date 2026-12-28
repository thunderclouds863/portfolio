import { Missing } from "@/components/content/missing";
import { DraftBadge, Val, isFilled } from "@/components/content/val";
import { BilingualSlot, BilingualText } from "@/components/i18n/bilingual";
import { MarkdocContent } from "@/components/markdoc/markdoc-content";
import { HologramRingBackdrop } from "@/components/motion/hologram-ring-backdrop";
import { ParallaxDepthLayer } from "@/components/motion/parallax-depth-layer";
import { Reveal } from "@/components/motion/reveal";
import { formatYearOrMonth } from "@/lib/format";
import { ID_EDUCATION, ID_PROFILE } from "@/lib/i18n/id-content";
import { nodeFromJson } from "@/lib/markdoc";
import type { EducationView, ProfileView } from "@/lib/views";

import { Section } from "./section";

type AboutProps = { profile: ProfileView | null; education: EducationView | undefined };

function Fact({ label, children }: { label: React.ReactNode; children: React.ReactNode }) {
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
  const idEdu = education ? ID_EDUCATION[education.slug] : undefined;

  return (
    <Section
      id="about"
      number="02"
      title={
        <BilingualText
          en="My Edge: Industrial Engineering × System Delivery"
          id="Keunggulan Saya: Teknik Industri × Pengiriman Sistem"
        />
      }
    >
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
              <BilingualText en={profile.headline} id={ID_PROFILE.headline} />
            </p>
          ) : null}
          {isFilled(profile?.subheadline) ? (
            <p className="text-meta text-green text-xs">
              <BilingualText en={profile.subheadline} id={ID_PROFILE.subheadline} />
            </p>
          ) : null}
          {!profile ? (
            <Missing what="About text (IN-01)" />
          ) : profile.aboutTodo ? (
            <Missing what={profile.aboutTodo} />
          ) : (
            <BilingualSlot
              en={<MarkdocContent node={nodeFromJson(profile.aboutAst)} />}
              id={
                <div className="flex flex-col gap-4">
                  {ID_PROFILE.aboutParagraphs.map((p) => (
                    <p key={p.slice(0, 32)}>{p}</p>
                  ))}
                </div>
              }
            />
          )}
        </div>

        <ParallaxDepthLayer offset={24} className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 [mask-image:radial-gradient(circle_at_50%_40%,#000_20%,transparent_75%)] opacity-35"
            >
              <HologramRingBackdrop density="focal" className="h-full w-full" />
            </div>
            <div className="relative z-10">
              <aside
                aria-label="Facts"
                className="border-border bg-panel/10 relative flex flex-col gap-4 overflow-hidden rounded-2xl border p-6 backdrop-blur-[1px] lg:p-7"
              >
                <div
                  aria-hidden="true"
                  className="from-green/10 to-amber/5 pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br via-transparent"
                />
                <p className="text-meta text-green-dim text-xs">
                  <span className="text-amber">&gt;</span> cat about.txt
                </p>
                <dl className="flex flex-col gap-3">
                  <Fact label={<BilingualText en="education" id="pendidikan" />}>
                    {education ? (
                      <>
                        <BilingualText
                          en={`${education.degree} ${education.major}, ${education.institution}`}
                          id={
                            idEdu
                              ? `${idEdu.degree} ${idEdu.major}, ${education.institution}`
                              : `${education.degree} ${education.major}, ${education.institution}`
                          }
                        />
                        <span className="text-meta text-muted block">
                          {range ?? <Missing what="study dates" />}
                          {isFilled(education.gpa) ? (
                            <>
                              {" · "}
                              <BilingualText
                                en={`grade ${education.gpa}`}
                                id={`IPK ${education.gpa}`}
                              />
                            </>
                          ) : null}
                        </span>
                      </>
                    ) : (
                      <Missing what="education entry (IN-03)" />
                    )}
                  </Fact>
                  <Fact label={<BilingualText en="location" id="lokasi" />}>
                    <Val value={profile?.location} what="location (IN-10)" />
                  </Fact>
                  {profile && profile.preferredLocations.length > 0 ? (
                    <Fact label={<BilingualText en="available in" id="tersedia di" />}>
                      {profile.preferredLocations.join(" / ")}
                    </Fact>
                  ) : null}
                  {education && education.focusAreas.length > 0 ? (
                    <Fact label={<BilingualText en="focus areas" id="bidang fokus" />}>
                      <BilingualText
                        en={education.focusAreas.join(", ")}
                        id={(idEdu?.focusAreas ?? education.focusAreas).join(", ")}
                      />
                    </Fact>
                  ) : null}
                </dl>
              </aside>{" "}
            </div>
          </div>
        </ParallaxDepthLayer>
      </Reveal>
    </Section>
  );
}

export { About };
