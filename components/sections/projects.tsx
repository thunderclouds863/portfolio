import Link from "next/link";

import { Missing } from "@/components/content/missing";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/ui/project-card";
import { cn } from "@/lib/utils";
import type { ProjectView } from "@/lib/views";

import { Section } from "./section";

// FR-PRJ-01: featured case studies with #1 Pinned Flagship highlight + link to /projects.
function Projects({ projects, number }: { projects: ProjectView[]; number: string }) {
  return (
    <Section id="projects" number={number} title="Featured Case Studies">
      {projects.length === 0 ? (
        <Missing what="three featured projects (IN-05)" />
      ) : (
        <Reveal as="ul" stagger className="flex flex-col gap-10 md:gap-14">
          {projects.map((project, index) => {
            const isPinnedFlagship = project.slug === "inventory-system-django";
            return (
              <li key={project.slug} className={cn("md:w-[92%]", index % 2 === 1 && "md:ml-auto")}>
                {isPinnedFlagship ? (
                  <div className="bg-panel border-green text-meta text-green mb-2 flex flex-wrap items-center justify-between gap-2 border-l-4 px-3 py-1.5 text-xs font-semibold">
                    <span>
                      ★ PINNED FLAGSHIP · Most Complete End-to-End Case Study (BRD, UML, Build,
                      JMeter QA &amp; Published Paper)
                    </span>
                    <span className="text-amber">Start here ↓</span>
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
