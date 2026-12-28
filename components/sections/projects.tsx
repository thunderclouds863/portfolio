import Link from "next/link";

import { Missing } from "@/components/content/missing";
import { BilingualText } from "@/components/i18n/bilingual";
import { ProjectSpotlight } from "@/components/projects/project-spotlight";
import { Button } from "@/components/ui/button";
import type { ProjectView } from "@/lib/views";

import { Section } from "./section";

// Featured case studies ordered with Keystone ERP pinned first, followed by Inventory & Hospital ERP.
const HOMEPAGE_PIN_ORDER: Record<string, number> = {
  "keystone-erp": 0,
  "inventory-system-django": 1,
  "hospital-erp-prototype": 2,
};

function Projects({ projects, number }: { projects: ProjectView[]; number: string }) {
  const orderedProjects = [...projects].sort((a, b) => {
    const pinA = HOMEPAGE_PIN_ORDER[a.slug] ?? 99;
    const pinB = HOMEPAGE_PIN_ORDER[b.slug] ?? 99;
    return pinA - pinB;
  });

  return (
    <Section
      id="projects"
      number={number}
      title={
        <BilingualText
          en="Three systems I owned end to end."
          id="Tiga sistem yang saya tangani dari awal hingga selesai."
        />
      }
      className="relative border-t-0 pt-12 pb-16 md:pt-16 md:pb-24"
    >
      <div
        aria-hidden="true"
        data-projects-top-blend=""
        className="from-bg via-bg/75 pointer-events-none absolute inset-x-0 top-0 -z-10 h-44 bg-gradient-to-b to-transparent"
      />
      {orderedProjects.length === 0 ? (
        <Missing what="three featured projects (IN-05)" />
      ) : (
        <ProjectSpotlight projects={orderedProjects} />
      )}
      <div className="mt-10 flex justify-end">
        <Button asChild variant="secondary">
          <Link href="/projects">
            <BilingualText en="Browse all projects & demos" id="Lihat semua proyek & demo" />
          </Link>
        </Button>
      </div>
    </Section>
  );
}

export { Projects };
