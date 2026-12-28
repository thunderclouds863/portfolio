import { Missing } from "@/components/content/missing";
import { BilingualText } from "@/components/i18n/bilingual";
import { buildSkillTaxonomy } from "@/lib/skills-taxonomy";
import type { ProjectView, SkillView } from "@/lib/views";

import { Section } from "./section";
import { StackExplorer } from "./stack-explorer";

type StackProps = { skills: SkillView[]; projects: ProjectView[]; number?: string };

// FR-STK-01 + ADR 0003: evidence-backed taxonomy presented in a calm, single-focus
// tabbed explorer with expandable project links per skill. No percentage bars.
function Stack({ skills, projects, number = "05" }: StackProps) {
  const projectTitles = Object.fromEntries(projects.map((p) => [p.slug, p.title]));
  const categories = buildSkillTaxonomy(skills, projects);

  return (
    <Section id="stack" number={number} title={<BilingualText en="Stack" id="Teknologi & Alat" />}>
      {categories.length === 0 ? (
        <Missing what="skills with honest levels (IN-04)" />
      ) : (
        <StackExplorer categories={categories} projectTitles={projectTitles} />
      )}
    </Section>
  );
}

export { Stack };
