import Link from "next/link";

import { Missing } from "@/components/content/missing";
import { DraftBadge } from "@/components/content/val";
import { BilingualText } from "@/components/i18n/bilingual";
import { resolveApproachStages } from "@/lib/approach-story";
import type { ProjectView, SettingsView, WorkSampleView } from "@/lib/views";

import { ApproachStory } from "./approach-story";
import { Section } from "./section";

type ApproachProps = {
  settings: SettingsView | null;
  projects?: ProjectView[];
  workSamples?: WorkSampleView[];
  number?: string;
};

// Interactive visual storytelling driven directly by Keystatic CMS (`settings.approach`)
// as the single source of truth, linked to verified published projects.
function Approach({ settings, projects = [], workSamples = [], number = "05" }: ApproachProps) {
  const stages = resolveApproachStages(settings?.approach, projects, workSamples);
  const hasSamples = workSamples.some((w) => !w.isDraft);

  return (
    <Section
      id="approach"
      number={number}
      title={<BilingualText en="Approach" id="Pendekatan Kerja" />}
    >
      <DraftBadge show={!!settings?.isDraft} className="mb-6" />
      {stages.length === 0 ? (
        <Missing what="approach steps in Site Settings (IN-06)" />
      ) : (
        <ApproachStory stages={stages} />
      )}
      {hasSamples ? (
        <p className="mt-8">
          <Link
            href="/work-samples"
            className="text-meta text-green hover:text-amber underline underline-offset-4 transition-colors duration-(--dur-fast)"
          >
            <BilingualText
              en="[ see all System Analyst work samples -> ]"
              id="[ lihat semua contoh dokumen System Analyst -> ]"
            />
          </Link>
        </p>
      ) : null}
    </Section>
  );
}

export { Approach };
