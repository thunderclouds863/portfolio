import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { Missing } from "@/components/content/missing";
import { DraftBadge, Val, isFilled } from "@/components/content/val";
import {
  CvActionButtons,
  CvSectionRail,
  type CvRailItem,
} from "@/components/cv/cv-interactive-tools";
import { CvProjectsIndex, type CvProjectItem } from "@/components/cv/cv-projects-index";
import { CvSkillsMatrix, type CvSkillItem } from "@/components/cv/cv-skills-matrix";
import { BilingualSlot, BilingualText } from "@/components/i18n/bilingual";
import { SubpageBackBar } from "@/components/layout/subpage-nav";
import { MarkdocContent } from "@/components/markdoc/markdoc-content";
import { JourneyWave } from "@/components/sections/journey-wave";
import { Button } from "@/components/ui/button";
import { capabilityFilters, filterValuesFor } from "@/lib/filters";
import {
  formatIsoDate,
  formatYearMonth,
  formatYearOrMonth,
  isYearMonth,
  joinOr,
  levelLabel,
  projectTypeLabel,
  scopeLabel,
  scopeShortLabel,
  skillGroups,
  workModeLabel,
} from "@/lib/format";
import { getHomeData } from "@/lib/home-data";
import {
  ID_EDUCATION,
  ID_EXPERIENCE,
  ID_FILTER_LABELS,
  ID_PROFILE,
  ID_PROJECTS_META,
  ID_SCOPE_LABELS,
  ID_TYPE_LABELS,
} from "@/lib/i18n/id-content";
import { nodeFromJson } from "@/lib/markdoc";
import { DEFAULT_AVAILABILITY_SUMMARY } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "CV",
  description:
    "CV of Desi Armanda Sari: experience, education, skills and selected projects, with a PDF download.",
  path: "/cv",
});

const CV_FILE_NAME = "desi-armanda-sari-cv.pdf"; // FR-CV-02

function CvSection({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="border-border flex min-w-0 scroll-mt-32 break-inside-avoid-page flex-col gap-6 border-t pt-12 print:gap-4 print:pt-6"
    >
      <div className="flex items-baseline gap-3">
        <span className="text-amber font-mono text-xs tabular-nums print:hidden">{index}</span>
        <h2
          id={id}
          className="font-display text-2xl font-semibold tracking-tight text-white md:text-3xl"
        >
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

function range(start: string, end: string | null, current: boolean) {
  const from = formatYearMonth(start);
  const to = current ? "Present" : formatYearMonth(end);
  return (
    <>
      {from ?? <Missing what="start month" />} {"–"} {to ?? <Missing what="end month" />}
    </>
  );
}

// FR-CV-01/02/03: Interactive HTML CV from the same content files as the site,
// PDF download, and clean A4 print stylesheet (globals.css @media print).
export default async function CvPage() {
  const { profile, experience, education, skills, projects } = await getHomeData();
  const availability = profile?.availability;
  const workModes = (availability?.workModes ?? []).map((m) => workModeLabel[m] ?? m);
  const links = (profile?.links ?? []).filter((l) => !!l.url);
  const emailLink = links.find((l) => l.icon === "email")?.url ?? null;
  const rawEmail = emailLink ? emailLink.replace(/^mailto:/, "") : null;

  // Prepare serialized skill items for the interactive matrix (no Zod imports on client).
  const groupLabelMap = new Map<string, string>(skillGroups.map((g) => [g.key, g.label]));
  const allGroups = [...skillGroups, { key: "unset", label: "Other" }]
    .map((g) => ({
      key: g.key,
      label: g.label,
      count: skills.filter((s) => s.group === g.key).length,
    }))
    .filter((g) => g.count > 0);

  const skillItems: CvSkillItem[] = skills.map((s) => ({
    slug: s.slug,
    name: s.name,
    group: s.group,
    groupLabel: groupLabelMap.get(s.group) ?? "Other",
    level: s.level,
    levelLabel: s.level === "unset" ? "" : (levelLabel[s.level] ?? s.level),
  }));

  // Prepare serialized project items for the interactive project index.
  const projectFilterValues = projects.map((p) => filterValuesFor(p.capabilities).split(" "));
  const projectFilters = [
    { value: "all", label: "All", labelId: ID_FILTER_LABELS.all, count: projects.length },
    ...capabilityFilters.map((f) => ({
      value: f.value,
      label: f.label,
      labelId: ID_FILTER_LABELS[f.value] ?? f.label,
      count: projectFilterValues.filter((vals) => vals.includes(f.value)).length,
    })),
  ];
  const projectItems: CvProjectItem[] = projects.map((p, i) => {
    const idProj = ID_PROJECTS_META[p.slug];
    return {
      slug: p.slug,
      title: p.title,
      summary: isFilled(p.summary) ? p.summary : "",
      summaryId: idProj?.summary,
      period: isFilled(p.period) ? p.period : "",
      role: isFilled(p.role) ? p.role : "",
      roleId: idProj?.role,
      scope: p.contribution === "unset" ? "" : (scopeLabel[p.contribution] ?? ""),
      scopeId:
        p.contribution === "unset"
          ? ""
          : (ID_SCOPE_LABELS[p.contribution] ?? scopeLabel[p.contribution] ?? ""),
      topOutcome:
        p.outcomes.length > 0 && isFilled(p.outcomes[0]?.statement)
          ? p.outcomes[0]!.statement
          : null,
      topOutcomeId: idProj?.outcomes?.[0] ?? null,
      demoUrl: p.demoUrl ?? null,
      filterKeys: projectFilterValues[i] ?? [],
      typeLabel: projectTypeLabel[p.type] ?? p.type,
      typeLabelId: ID_TYPE_LABELS[p.type] ?? projectTypeLabel[p.type] ?? p.type,
    };
  });

  const hasCredentials =
    (profile?.languages.length ?? 0) > 0 ||
    (profile?.certifications.length ?? 0) > 0 ||
    (profile?.publications.length ?? 0) > 0;

  const railItems: CvRailItem[] = [
    { id: "cv-profile", label: "Profile", labelId: "Profil" },
    { id: "cv-experience", label: "Experience", labelId: "Pengalaman" },
    { id: "cv-education", label: "Education", labelId: "Pendidikan" },
    { id: "cv-skills", label: "Skills", labelId: "Keahlian" },
    ...(hasCredentials
      ? [{ id: "cv-credentials", label: "Credentials", labelId: "Kredensial" }]
      : []),
    { id: "cv-projects", label: "Projects", labelId: "Proyek" },
  ];

  const primaryGpa = education[0] && isFilled(education[0].gpa) ? education[0].gpa : null;

  return (
    <div className="mx-auto flex w-full max-w-[1060px] min-w-0 flex-col gap-10 px-5 pt-24 pb-28 md:px-8 md:pt-28 print:max-w-none print:gap-6 print:p-0">
      <SubpageBackBar backHref="/" backLabel="Back to home" current="Curriculum Vitae" />

      <header className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-3 print:hidden">
          <p className="text-meta text-green-dim text-xs">
            <span className="text-amber">&gt;</span> cat ./curriculum-vitae
          </p>
          <DraftBadge show={!!profile?.isDraft} />
        </div>
        <h1 className="font-display text-4xl leading-[1.03] font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
          <Val value={profile?.name} what="name" />
        </h1>
        <p className="text-green max-w-[58ch] font-mono text-sm md:text-base">
          {isFilled(profile?.headline) ? (
            <BilingualText en={profile.headline} id={ID_PROFILE.headline} />
          ) : (
            <Val value={profile?.headline} what="headline (IN-01)" short />
          )}
        </p>
        <p className="text-muted max-w-[64ch] text-base leading-relaxed">
          {isFilled(profile?.subheadline) ? (
            <BilingualText en={profile.subheadline} id={ID_PROFILE.subheadline} />
          ) : (
            <Val value={profile?.subheadline} what="sub-headline (IN-01)" />
          )}
        </p>

        <ul aria-label="Contact" className="text-meta flex flex-wrap gap-x-6 gap-y-2 text-xs">
          {links.length > 0 ? (
            links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url!}
                  className="text-green hover:text-amber underline underline-offset-4"
                >
                  {link.label}
                </a>
                {/* On paper a link needs its address, unless the label already is it. */}
                {link.url!.replace(/^mailto:/, "") !== link.label ? (
                  <span className="hidden print:inline">
                    {" "}
                    ({link.url!.replace(/^mailto:/, "")})
                  </span>
                ) : null}
              </li>
            ))
          ) : (
            <li>
              <Missing what="email, LinkedIn, GitHub links (IN-10)" />
            </li>
          )}
          {isFilled(profile?.location) ? <li className="text-muted">{profile.location}</li> : null}
        </ul>

        {/* Verified at-a-glance snapshot strip */}
        <ul
          aria-label="CV summary counts"
          className="border-border grid grid-cols-2 gap-4 border-y py-5 sm:grid-cols-4 print:hidden"
        >
          <li className="flex flex-col gap-0.5">
            <span className="font-display text-2xl font-bold text-white tabular-nums md:text-3xl">
              {String(experience.length).padStart(2, "0")}
            </span>
            <span className="text-muted font-mono text-[11px]">
              <BilingualText en="Roles & milestones" id="Peran & tonggak karier" />
            </span>
          </li>
          <li className="flex flex-col gap-0.5">
            <span className="font-display text-2xl font-bold text-white tabular-nums md:text-3xl">
              {String(projects.length).padStart(2, "0")}
            </span>
            <span className="text-muted font-mono text-[11px]">
              <BilingualText en="Published projects" id="Proyek terpublikasi" />
            </span>
          </li>
          <li className="flex flex-col gap-0.5">
            <span className="font-display text-2xl font-bold text-white tabular-nums md:text-3xl">
              {String(skills.length).padStart(2, "0")}
            </span>
            <span className="text-muted font-mono text-[11px]">
              <BilingualText en="Verified skills" id="Keahlian terverifikasi" />
            </span>
          </li>
          {primaryGpa ? (
            <li className="flex flex-col gap-0.5">
              <span className="font-display text-amber text-2xl font-bold tabular-nums md:text-3xl">
                {primaryGpa}
              </span>
              <span className="text-muted font-mono text-[11px]">
                <BilingualText en="Industrial Eng. GPA" id="IPK Teknik Industri" />
              </span>
            </li>
          ) : (
            <li className="flex flex-col gap-0.5">
              <span className="font-display text-amber text-2xl font-bold tabular-nums md:text-3xl">
                {String(profile?.certifications.length ?? 0).padStart(2, "0")}
              </span>
              <span className="text-muted font-mono text-[11px]">
                <BilingualText en="Certifications" id="Sertifikasi" />
              </span>
            </li>
          )}
        </ul>

        <div className="flex flex-wrap items-center gap-3 print:hidden">
          {profile?.cvPdf ? (
            <Button asChild>
              <a href={profile.cvPdf} download={CV_FILE_NAME}>
                [ Download PDF ]
              </a>
            </Button>
          ) : (
            <Missing what={`CV PDF, saved as /cv/${CV_FILE_NAME} (IN-11)`} />
          )}
          <CvActionButtons email={rawEmail} />
        </div>
      </header>

      <CvSectionRail items={railItems} />

      <CvSection id="cv-profile" index="01" title={<BilingualText en="Profile" id="Profil" />}>
        <div className="case-body">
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
        {availability ? (
          <p className="border-border bg-panel/50 text-meta text-muted rounded-xl border px-4 py-3 text-xs leading-relaxed print:border-0 print:bg-transparent print:p-0">
            {availability.openToWork ? (
              <>
                <BilingualText
                  en={
                    isFilled(availability.summary)
                      ? availability.summary
                      : DEFAULT_AVAILABILITY_SUMMARY
                  }
                  id={ID_PROFILE.availabilitySummary}
                />{" "}
              </>
            ) : null}
            {profile.preferredLocations.length > 0 ? (
              <>
                <BilingualText en="Locations:" id="Lokasi:" />{" "}
                {`${joinOr(profile.preferredLocations)}${workModes.length > 0 ? ` (${joinOr(workModes)})` : ""}. `}
              </>
            ) : null}
            {isFilled(availability.availableFrom) ? (
              <>
                <BilingualText en="Start:" id="Mulai:" /> {`${availability.availableFrom}.`}
              </>
            ) : null}
            {availability.freelance && availability.freelanceServices.length > 0
              ? ` Freelance: ${availability.freelanceServices.join(", ").toLowerCase()}.`
              : null}
          </p>
        ) : null}
      </CvSection>

      <CvSection
        id="cv-experience"
        index="02"
        title={<BilingualText en="Experience" id="Pengalaman" />}
      >
        {experience.length === 0 ? (
          <Missing what="experience entries (IN-02)" />
        ) : (
          <>
            <JourneyWave items={experience} idItems={ID_EXPERIENCE} allowShowAll />
            <ol className="hidden flex-col gap-6 print:flex">
              {experience.map((e) => {
                const current = !e.end && isYearMonth(e.start);
                return (
                  <li key={e.slug} className="flex break-inside-avoid flex-col gap-2">
                    <h3 className="text-h3 text-white">
                      <Val value={e.role} what="role title (IN-02)" />,{" "}
                      <Val value={e.organization} what="organization" />{" "}
                      <DraftBadge show={e.isDraft} className="print:hidden" />
                    </h3>
                    <p className="text-meta text-muted">{range(e.start, e.end, current)}</p>
                    {e.highlights.length > 0 ? (
                      <ul className="flex list-[square] flex-col gap-1 pl-5">
                        {e.highlights.map((h) => (
                          <li key={h.text}>
                            <Val value={h.text} what="highlight" />
                            {h.scope === "unset" ? (
                              <>
                                {" "}
                                <Missing what="contribution scope" />
                              </>
                            ) : (
                              <span className="text-meta text-muted">
                                {" "}
                                ({scopeShortLabel[h.scope]})
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                );
              })}
            </ol>
          </>
        )}
      </CvSection>

      <CvSection
        id="cv-education"
        index="03"
        title={<BilingualText en="Education" id="Pendidikan" />}
      >
        {education.length === 0 ? (
          <Missing what="education entry (IN-03)" />
        ) : (
          <ol className="flex flex-col gap-6">
            {education.map((ed) => {
              const idEdu = ID_EDUCATION[ed.slug];
              return (
                <li
                  key={ed.slug}
                  className="border-border bg-panel/40 grid break-inside-avoid gap-5 rounded-2xl border p-6 md:grid-cols-12 print:block print:border-0 print:bg-transparent print:p-0"
                >
                  <div className="flex flex-col gap-1.5 md:col-span-5">
                    <p className="text-amber font-mono text-xs tabular-nums">
                      {formatYearOrMonth(ed.start) ?? <Missing what="start" />} {"–"}{" "}
                      {formatYearOrMonth(ed.end) ?? <Missing what="end" />}
                      {isFilled(ed.gpa) ? ` · GPA ${ed.gpa}` : null}
                    </p>
                    <h3 className="font-display text-xl font-semibold text-white">
                      <BilingualText
                        en={`${ed.degree} ${ed.major}`}
                        id={idEdu ? `${idEdu.degree} ${idEdu.major}` : `${ed.degree} ${ed.major}`}
                      />{" "}
                      <DraftBadge show={ed.isDraft} className="print:hidden" />
                    </h3>
                    <p className="text-green font-mono text-xs">{ed.institution}</p>
                  </div>
                  <div className="flex flex-col gap-3 md:col-span-7">
                    {isFilled(ed.thesis) ? (
                      <p className="text-muted text-sm leading-relaxed">
                        <span className="font-mono text-xs text-white uppercase">
                          <BilingualText en="Thesis: " id="Skripsi: " />
                        </span>
                        <cite className="not-italic">{ed.thesis}</cite>
                      </p>
                    ) : null}
                    {ed.focusAreas.length > 0 ? (
                      <ul
                        aria-label="Focus areas"
                        className="flex flex-wrap gap-1.5 print:flex-row"
                      >
                        {ed.focusAreas.map((area, areaIdx) => (
                          <li
                            key={area}
                            className="border-border-strong bg-bg text-muted rounded-full border px-2.5 py-0.5 font-mono text-[11px] print:border-0 print:px-0"
                          >
                            <BilingualText en={area} id={idEdu?.focusAreas[areaIdx] ?? area} />
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {ed.achievements.length > 0 ? (
                      <details className="group border-border border-t pt-3 print:border-0" open>
                        <summary className="text-green hover:text-amber inline-flex cursor-pointer list-none items-center gap-1.5 font-mono text-xs select-none [&::-webkit-details-marker]:hidden">
                          <span>
                            <BilingualText en="Achievements" id="Prestasi" /> (
                            {ed.achievements.length})
                          </span>
                          <ChevronDown
                            aria-hidden="true"
                            className="size-3.5 transition-transform duration-200 group-open:rotate-180 print:hidden"
                          />
                        </summary>
                        <ul className="text-muted mt-2.5 flex flex-col gap-1.5 text-sm">
                          {ed.achievements.map((a) => (
                            <li key={`${a.date}-${a.title}`} className="flex gap-2">
                              <span aria-hidden="true" className="text-green-dim">
                                ▸
                              </span>
                              <span>
                                <span className="text-white">{a.title}</span>, {a.issuer}
                                <span className="text-meta text-muted text-xs">
                                  {" "}
                                  ({formatYearMonth(a.date)})
                                </span>
                              </span>
                            </li>
                          ))}
                        </ul>
                      </details>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </CvSection>

      <CvSection id="cv-skills" index="04" title={<BilingualText en="Skills" id="Keahlian" />}>
        {skills.length === 0 ? (
          <Missing what="skills with honest levels (IN-04)" />
        ) : (
          <>
            <CvSkillsMatrix skills={skillItems} groups={allGroups} />
            <dl className="hidden gap-x-8 gap-y-4 sm:grid-cols-2 print:grid">
              {[...skillGroups, { key: "unset", label: "Not grouped yet" }].map((group) => {
                const items = skills.filter((s) => s.group === group.key);
                if (items.length === 0) return null;
                return (
                  <div key={group.key} className="break-inside-avoid">
                    <dt className="text-meta text-green-dim">{group.label}</dt>
                    <dd>
                      {items.map((s, i) => (
                        <span key={s.slug}>
                          {i > 0 ? ", " : null}
                          {s.name}
                          {s.level !== "unset" ? ` (${levelLabel[s.level]})` : null}
                        </span>
                      ))}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </>
        )}
      </CvSection>

      {hasCredentials ? (
        <div id="cv-credentials" className="flex scroll-mt-32 flex-col gap-10">
          {profile && profile.languages.length > 0 ? (
            <CvSection
              id="cv-languages"
              index="05"
              title={<BilingualText en="Languages" id="Bahasa" />}
            >
              <ul className="border-border divide-border grid divide-y border-y sm:grid-cols-2 sm:gap-x-8">
                {profile.languages.map((l) => (
                  <li key={l.language} className="flex items-baseline justify-between gap-3 py-3">
                    <span className="font-medium text-white">{l.language}</span>
                    <span className="text-muted text-right text-sm">
                      <Val value={l.level} what="language level" />
                      {isFilled(l.evidence) ? (
                        <span className="text-meta block text-xs">{l.evidence}</span>
                      ) : null}
                    </span>
                  </li>
                ))}
              </ul>
            </CvSection>
          ) : null}

          {profile && profile.certifications.length > 0 ? (
            <CvSection
              id="cv-certifications"
              index="06"
              title={<BilingualText en="Certifications" id="Sertifikasi" />}
            >
              <ul className="border-border divide-border flex flex-col divide-y border-y">
                {profile.certifications.map((c) => (
                  <li
                    key={c.name}
                    className="flex flex-wrap items-baseline justify-between gap-2 py-3.5"
                  >
                    {c.url ? (
                      <a
                        href={c.url}
                        className="text-green hover:text-amber inline-flex items-center gap-1 font-medium underline-offset-4 hover:underline"
                      >
                        <span>{c.name}</span>
                        <ArrowUpRight aria-hidden="true" className="size-3.5 print:hidden" />
                      </a>
                    ) : (
                      <span className="font-medium text-white">{c.name}</span>
                    )}
                    <span className="text-meta text-muted text-xs">
                      {c.issuer} &middot; {c.year}
                    </span>
                  </li>
                ))}
              </ul>
            </CvSection>
          ) : null}

          {profile && profile.publications.length > 0 ? (
            <CvSection
              id="cv-publications"
              index="07"
              title={<BilingualText en="Publications" id="Publikasi" />}
            >
              <ul className="border-border divide-border flex flex-col divide-y border-y">
                {profile.publications.map((p) => (
                  <li key={p.title} className="flex flex-col gap-1 py-3.5">
                    {p.url ? (
                      <a
                        href={p.url}
                        lang="id"
                        className="text-green hover:text-amber inline-flex items-baseline gap-1 font-medium underline-offset-4 hover:underline"
                      >
                        <span>{p.title}</span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-3.5 shrink-0 print:hidden"
                        />
                      </a>
                    ) : (
                      <span lang="id" className="font-medium text-white">
                        {p.title}
                      </span>
                    )}
                    <span className="text-meta text-muted text-xs">
                      {p.venue}
                      {formatIsoDate(p.date) ? ` · ${formatIsoDate(p.date)}` : null}
                    </span>
                  </li>
                ))}
              </ul>
            </CvSection>
          ) : null}
        </div>
      ) : null}

      <CvSection
        id="cv-projects"
        index={hasCredentials ? "08" : "05"}
        title={<BilingualText en="Selected projects" id="Proyek pilihan" />}
      >
        {projects.length === 0 ? (
          <Missing what="published projects (IN-05)" />
        ) : (
          <>
            <CvProjectsIndex projects={projectItems} filters={projectFilters} />
            <ul className="hidden flex-col gap-3 print:flex">
              {projects.map((p) => (
                <li key={p.slug} className="break-inside-avoid">
                  <Link
                    href={`/projects/${p.slug}`}
                    className="text-green hover:text-amber underline underline-offset-4"
                  >
                    {p.title}
                  </Link>
                  {isFilled(p.summary) ? (
                    <span>
                      {" "}
                      {"—"} {p.summary}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </>
        )}
      </CvSection>
    </div>
  );
}
