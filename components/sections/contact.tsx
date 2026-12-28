import { ArrowUpRight } from "lucide-react";

import { FallbackLinkIcon, linkIcons } from "@/components/content/link-icons";
import { Missing } from "@/components/content/missing";
import { DraftBadge, Val, isFilled } from "@/components/content/val";
import { BilingualText } from "@/components/i18n/bilingual";
import { ContactVortexCanvas } from "@/components/motion/contact-vortex-canvas";
import { Reveal } from "@/components/motion/reveal";
import { formatYearMonth, isYearMonth, joinOr, workModeLabel } from "@/lib/format";
import { ID_EXPERIENCE, ID_PROFILE } from "@/lib/i18n/id-content";
import { DEFAULT_AVAILABILITY_SUMMARY } from "@/lib/schema";
import type { ExperienceView, ProfileView, SettingsView } from "@/lib/views";

import { ContactActions } from "./contact-actions";
import { CvBook3D } from "./cv-book-3d";

type ContactProps = {
  profile: ProfileView | null;
  settings: SettingsView | null;
  experience?: readonly ExperienceView[];
  number?: string;
};

function formatRange(start: string, end: string | null) {
  const from = formatYearMonth(start) ?? start;
  const to = !end && isYearMonth(start) ? "Present" : (formatYearMonth(end) ?? end ?? "");
  return `${from} – ${to}`;
}

// Editorial "Let's talk." + True 3D Page-Flipping Hardcover CV Book (Phase 3).
function Contact({ profile, settings, experience = [], number = "07" }: ContactProps) {
  const availability = profile?.availability;
  const workModes = (availability?.workModes ?? []).map((m) => workModeLabel[m] ?? m);
  const links = (profile?.links ?? []).flatMap((link) =>
    link.url ? [{ ...link, url: link.url }] : [],
  );
  const emailLink = links.find((l) => l.icon === "email");
  const rawEmail = emailLink ? emailLink.url.replace(/^mailto:/, "") : null;

  const bookExperience = experience.map((e) => ({
    role: e.role,
    roleId: ID_EXPERIENCE[e.slug]?.role,
    organization: e.organization,
    period: formatRange(e.start, e.end),
  }));

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      data-section="contact"
      className="border-border/70 relative isolate overflow-hidden border-t py-24 md:py-32"
    >
      <ContactVortexCanvas />
      <div
        aria-hidden="true"
        className="from-bg pointer-events-none absolute inset-x-0 top-0 -z-10 h-28 bg-gradient-to-b to-transparent"
      />
      <div className="mx-auto max-w-[1140px] px-5 md:px-8">
        <Reveal stagger className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left: Editorial "Let's talk." */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="text-label text-green-dim">
                {`${number} //`}
              </span>
              <DraftBadge show={!!profile?.isDraft || !!settings?.isDraft} />
            </div>

            <h2
              id="contact-title"
              tabIndex={-1}
              className="font-display text-[clamp(2.75rem,6vw,4.75rem)] leading-[0.98] font-bold tracking-tighter text-white"
            >
              <BilingualText en="Let's talk." id="Mari berdiskusi." />
            </h2>

            {availability ? (
              <div className="flex max-w-[54ch] flex-col gap-2">
                {availability.openToWork ? (
                  <p className="text-muted text-base leading-relaxed md:text-lg">
                    <BilingualText
                      en={
                        isFilled(availability.summary)
                          ? availability.summary
                          : DEFAULT_AVAILABILITY_SUMMARY
                      }
                      id={ID_PROFILE.availabilitySummary}
                    />
                  </p>
                ) : null}
                <p className="text-meta text-muted text-xs">
                  {profile.preferredLocations.length > 0
                    ? `${joinOr(profile.preferredLocations)}${workModes.length > 0 ? ` (${joinOr(workModes)})` : ""} · `
                    : ""}
                  <BilingualText en="Start:" id="Mulai:" />{" "}
                  <Val value={availability.availableFrom} what="availability" /> ·{" "}
                  <BilingualText
                    en={settings?.contactResponseTime ?? "Usually replies within 2 business days"}
                    id={ID_PROFILE.contactResponseTime}
                  />
                </p>
              </div>
            ) : (
              <Missing what="availability (IN-01)" />
            )}

            {/* Borderless CLI-style direct links */}
            {links.length > 0 ? (
              <div className="flex flex-col gap-2">
                <p className="text-meta text-green-dim text-xs">
                  <span className="text-amber">&gt;</span> ls links/
                </p>
                <ul className="border-border divide-border flex flex-col divide-y border-y">
                  {links.map((link) => {
                    const Icon = linkIcons[link.icon] ?? FallbackLinkIcon;
                    const external = !link.url.startsWith("mailto:");
                    return (
                      <li key={link.url}>
                        <a
                          href={link.url}
                          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="group ease-pixel hover:text-amber flex min-h-14 items-center justify-between gap-4 py-3 font-mono text-sm text-white transition-colors duration-200"
                        >
                          <span className="inline-flex items-center gap-3">
                            <Icon aria-hidden="true" className="text-green size-4" />
                            <span>{link.label}</span>
                          </span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="text-muted group-hover:text-amber size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                          {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : (
              <Missing what="email, LinkedIn, GitHub links (IN-10)" />
            )}

            <ContactActions email={rawEmail} fallbackEmail={emailLink?.url ?? null} />
          </div>

          {/* Right: True 3D Page-Flipping Hardcover CV Book */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <CvBook3D
              cvPdf={profile?.cvPdf ?? null}
              languages={profile?.languages ?? []}
              certifications={profile?.certifications ?? []}
              experience={bookExperience}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export { Contact };
