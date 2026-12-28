import type { ReactNode } from "react";

import { Missing } from "@/components/content/missing";
import { Val, isFilled } from "@/components/content/val";
import { BilingualText } from "@/components/i18n/bilingual";
import { DemoLink, RepoLink } from "@/components/ui/project-card";
import { Tag } from "@/components/ui/tag";
import { capabilityLabel, projectTypeLabel, scopeLabel } from "@/lib/format";
import {
  ID_CAPABILITY_LABELS,
  ID_PROJECTS_META,
  ID_SCOPE_LABELS,
  ID_TYPE_LABELS,
} from "@/lib/i18n/id-content";
import type { ProjectView } from "@/lib/views";

function Row({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div className="border-border grid gap-1.5 border-b py-3.5 last:border-b-0 last:pb-0 sm:grid-cols-[10rem_1fr] sm:gap-4">
      <dt className="text-meta text-green-dim text-xs tracking-wider uppercase">{label}</dt>
      <dd className="text-sm leading-relaxed text-white">{children}</dd>
    </div>
  );
}

// Case-study template item 1 (PRD section 3): role, team size, duration, type,
// stack, status — plus the required contribution scope.
function CaseStudySnapshot({ project }: { project: ProjectView }) {
  const idMeta = ID_PROJECTS_META[project.slug];
  return (
    <section
      aria-label="Project snapshot"
      className="border-border flex flex-col gap-3 border-y py-7"
    >
      <p className="text-meta text-muted text-[11px] tracking-widest uppercase">
        <span className="text-amber">&gt;</span> cat snapshot.txt
      </p>
      <dl className="flex flex-col">
        {isFilled(project.role) || project.isDraft ? (
          <Row label={<BilingualText en="role" id="peran" />}>
            {isFilled(project.role) ? (
              <BilingualText en={project.role} id={idMeta?.role ?? project.role} />
            ) : (
              <Val value={project.role} what="your role (IN-05)" />
            )}
          </Row>
        ) : null}
        {project.contribution !== "unset" || project.isDraft ? (
          <Row label={<BilingualText en="contribution" id="kontribusi" />}>
            {project.contribution === "unset" ? (
              <Missing what="contribution scope (IN-05)" />
            ) : (
              <span className="text-yellow">
                <BilingualText
                  en={scopeLabel[project.contribution]}
                  id={ID_SCOPE_LABELS[project.contribution] ?? scopeLabel[project.contribution]}
                />
              </span>
            )}
          </Row>
        ) : null}
        {/* Team size is optional: a Published project without one skips the row
            ("hide until filled"); drafts show the gap. */}
        {project.teamSize ? (
          <Row label={<BilingualText en="team size" id="ukuran tim" />}>{project.teamSize}</Row>
        ) : project.isDraft ? (
          <Row label={<BilingualText en="team size" id="ukuran tim" />}>
            <Missing what="team size (IN-05)" />
          </Row>
        ) : null}
        {isFilled(project.period) || project.isDraft ? (
          <Row label={<BilingualText en="period" id="periode" />}>
            <Val value={project.period} what="period (IN-05)" />
          </Row>
        ) : null}
        {project.demoUrl ? (
          <Row label="demo">
            <DemoLink href={project.demoUrl} title={project.title} />
          </Row>
        ) : null}
        {project.repoUrl ? (
          <Row label={<BilingualText en="source" id="kode sumber" />}>
            <RepoLink href={project.repoUrl} title={project.title} />
          </Row>
        ) : null}
        <Row label={<BilingualText en="type" id="tipe" />}>
          <BilingualText
            en={projectTypeLabel[project.type] ?? project.type}
            id={ID_TYPE_LABELS[project.type] ?? projectTypeLabel[project.type] ?? project.type}
          />
        </Row>
        {project.capabilities.length > 0 || project.isDraft ? (
          <Row label={<BilingualText en="capabilities" id="kapabilitas" />}>
            {project.capabilities.length > 0 ? (
              <BilingualText
                en={project.capabilities.map((c) => capabilityLabel[c] ?? c).join(", ")}
                id={project.capabilities
                  .map((c) => ID_CAPABILITY_LABELS[c] ?? capabilityLabel[c] ?? c)
                  .join(", ")}
              />
            ) : (
              <Missing what="capabilities (IN-05)" />
            )}
          </Row>
        ) : null}
        {project.stack.length > 0 || project.isDraft ? (
          <Row label={<BilingualText en="stack" id="teknologi" />}>
            {project.stack.length > 0 ? (
              <ul aria-label="Stack" className="flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <li key={s}>
                    <Tag>{s}</Tag>
                  </li>
                ))}
              </ul>
            ) : (
              <Missing what="stack (IN-05)" />
            )}
          </Row>
        ) : null}
        {project.outcomes.length > 0 ? (
          <Row label={<BilingualText en="outcomes" id="hasil utama" />}>
            <ul className="flex flex-col gap-2">
              {project.outcomes.map((o, idx) => (
                <li key={o.statement}>
                  {isFilled(o.statement) ? (
                    <BilingualText en={o.statement} id={idMeta?.outcomes?.[idx] ?? o.statement} />
                  ) : (
                    <Val value={o.statement} what="outcome" />
                  )}
                  {/* PRD 14: a number without evidence must not read as a proven fact. */}
                  {o.verified && isFilled(o.evidence) ? (
                    <span className="text-meta text-muted block">
                      <BilingualText en="evidence: " id="bukti: " />
                      {o.evidence}
                    </span>
                  ) : (
                    <span className="text-meta text-muted block" data-outcome-unverified="">
                      <BilingualText en="self-reported" id="dilaporkan mandiri" />
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </Row>
        ) : null}
      </dl>
    </section>
  );
}

export { CaseStudySnapshot };
