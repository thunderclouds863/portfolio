import { Missing } from "@/components/content/missing";
import { DraftBadge, isFilled } from "@/components/content/val";
import { BilingualText } from "@/components/i18n/bilingual";
import {
  CapabilitiesArchive,
  type DossierAccent,
  type DossierItem,
} from "@/components/sections/capabilities-archive";
import { ID_CAPABILITIES, ID_PROJECTS_META } from "@/lib/i18n/id-content";
import type { ProjectView, SettingsView } from "@/lib/views";

import { Section } from "./section";

type CapabilitiesProps = {
  settings: SettingsView | null;
  projects: ProjectView[];
  number?: string;
};

const CAPABILITY_META: Record<
  string,
  { tabCode: string; accent: DossierAccent; filterKey: string; sheets: readonly string[] }
> = {
  system_analysis: {
    tabCode: "01 // SA",
    accent: "emerald",
    filterKey: "analysis",
    sheets: ["BRD.md", "3NF.erd", "UAT.log"],
  },
  process_improvement: {
    tabCode: "02 // BPI",
    accent: "amber",
    filterKey: "process",
    sheets: ["SOP.bpmn", "PIECES.md", "TBP.pdf"],
  },
  system_development: {
    tabCode: "03 // ERP",
    accent: "teal",
    filterKey: "development",
    sheets: ["API.spec", "PEST.qa", "STACK.yml"],
  },
};

// Hanging Engineering Archive Dossiers (desktop md+ 3-folder rail with 3D unfold + mobile DOF carousel).
function Capabilities({ settings, projects, number = "04" }: CapabilitiesProps) {
  const items = settings?.capabilities ?? [];

  const dossiers: DossierItem[] = items.map((item, index) => {
    const isPrimary = index === 0;
    const indexLabel = String(index + 1).padStart(2, "0");
    const meta = CAPABILITY_META[item.key] ?? {
      tabCode: `${indexLabel} // CAP`,
      accent: "emerald" as const,
      filterKey: "",
      sheets: ["SPEC.md", "NOTES.md"],
    };
    const idCap = ID_CAPABILITIES[item.key];
    const evidence = projects
      .filter((p) => p.capabilities.includes(item.key))
      .map((p) => {
        const idProj = ID_PROJECTS_META[p.slug];
        return {
          slug: p.slug,
          title: p.title,
          period: isFilled(p.period) ? p.period : "",
          role: isFilled(p.role) ? p.role : "",
          roleId: idProj?.role,
          topOutcome:
            p.outcomes.length > 0 && isFilled(p.outcomes[0]?.statement)
              ? p.outcomes[0]!.statement
              : null,
          topOutcomeId: idProj?.outcomes?.[0] ?? null,
          demoUrl: p.demoUrl ?? null,
        };
      });

    return {
      key: item.key,
      index: indexLabel,
      tabCode: meta.tabCode,
      pillarLabel: isPrimary ? `Pillar ${indexLabel} // Lead Focus` : `Pillar ${indexLabel}`,
      pillarLabelId: isPrimary ? `Pilar ${indexLabel} // Fokus Utama` : `Pilar ${indexLabel}`,
      title: isFilled(item.title) ? item.title : item.key,
      titleId: idCap?.title,
      summary: isFilled(item.summary) ? item.summary : "",
      summaryId: idCap?.summary,
      activities: item.activities.filter((a) => isFilled(a)),
      activitiesId: idCap?.activities,
      sheets: meta.sheets,
      accent: meta.accent,
      filterKey: meta.filterKey || null,
      evidence,
    };
  });

  return (
    <Section
      id="capabilities"
      number={number}
      title={
        <BilingualText
          en="How I Improve Systems End-to-End"
          id="Cara Saya Memperbaiki Sistem End-to-End"
        />
      }
    >
      <div className="mb-6 flex items-center gap-3">
        <p className="text-meta text-green-dim text-xs">
          <span className="text-amber">&gt;</span> capabilities --archive --verified
        </p>
        <DraftBadge show={!!settings?.isDraft} />
      </div>

      {dossiers.length === 0 ? (
        <Missing what="three capabilities in Site settings (FR-CAP-01)" />
      ) : (
        <CapabilitiesArchive items={dossiers} />
      )}

      {/* Borderless CLI commit-rail preview of verified engineering deliverables */}
      <div id="git-graph" className="border-border mt-14 scroll-mt-24 border-t pt-8">
        <p className="text-meta text-green-dim mb-4 text-xs">
          <span className="text-amber">&gt;</span> git log --graph --oneline -n 4
        </p>
        <ol className="font-mono text-xs leading-relaxed">
          <li className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-1.5">
            <span aria-hidden="true" className="text-green">
              *
            </span>
            <span className="text-amber">2026-12</span>
            <span className="text-white">feat(erp): ship Keystone ERP v1.1.0</span>
            <span className="text-muted">15 specs · 312 Pest tests · 0 recon diffs</span>
          </li>
          <li className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-1.5">
            <span aria-hidden="true" className="text-green-dim">
              *
            </span>
            <span className="text-amber">2026-11</span>
            <span className="text-white">feat(hr): automate Overtime &amp; FPTK systems</span>
            <span className="text-muted">Cimory Group · recap 4h &rarr; 5m</span>
          </li>
          <li className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-1.5">
            <span aria-hidden="true" className="text-green-dim">
              *
            </span>
            <span className="text-amber">2026-05</span>
            <span className="text-white">feat(odoo): prototype Hospital ERP (Odoo 18)</span>
            <span className="text-muted">5 workflows · Docker Compose</span>
          </li>
          <li className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-1.5">
            <span aria-hidden="true" className="text-green-dim">
              *
            </span>
            <span className="text-amber">2025-06</span>
            <span className="text-white">perf(django): tune Inventory System &amp; publish</span>
            <span className="text-muted">E-Journal Undip · -97.3% avg latency</span>
          </li>
        </ol>
      </div>
    </Section>
  );
}

export { Capabilities };
