import Link from "next/link";

import { Missing } from "@/components/content/missing";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/ui/project-card";
import { cn } from "@/lib/utils";
import type { ProjectView } from "@/lib/views";

import { Section } from "./section";

// FR-PRJ-01: featured case studies with Keystone ERP pinned first, followed by Inventory & Odoo ERP.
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
    <Section id="projects" number={number} title="Featured Case Studies">
      {orderedProjects.length === 0 ? (
        <Missing what="three featured projects (IN-05)" />
      ) : (
        <Reveal as="ul" stagger className="flex flex-col gap-10 md:gap-14">
          {orderedProjects.map((project, index) => {
            const badge =
              project.slug === "keystone-erp"
                ? "★ PINNED FLAGSHIP ERP · 15 Technical Specs · Dual-Mode Finance · 312 Pest Tests & Live Demo"
                : project.slug === "inventory-system-django"
                  ? "★ COMPLETE CASE STUDY · E-Journal Undip (Jun 2025) + UML 2.5 & Crow's Foot ERD"
                  : project.slug === "hospital-erp-prototype"
                    ? "★ FEATURED ODOO ERP PROTOTYPE · Procurement, Inventory, Pharmacy & Custom Finance Modules"
                    : null;
            return (
              <li key={project.slug} className={cn("md:w-[92%]", index % 2 === 1 && "md:ml-auto")}>
                {badge ? (
                  <div className="bg-panel border-green text-meta text-green mb-2 flex flex-wrap items-center justify-between gap-2 border-l-4 px-3 py-1.5 text-xs font-semibold">
                    <span>{badge}</span>
                  </div>
                ) : null}
                <ProjectCard project={project} flip={index % 2 === 1} />
              </li>
            );
          })}
        </Reveal>
      )}
      <div className="mt-12">
        <Button asChild variant="secondary">
          <Link href="/projects">[ All projects ]</Link>
        </Button>
      </div>
    </Section>
  );
}

export { Projects };
