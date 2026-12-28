import type { ReactNode } from "react";

import { Reveal } from "@/components/motion/reveal";
import { SectionGlyphs } from "@/components/motion/section-glyphs";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/utils";

type SectionProps = {
  /** Anchor id (PRD section 4), e.g. "about". */
  id: string;
  /** Section index, e.g. "01". */
  number: string;
  title: ReactNode;
  className?: string;
  children: ReactNode;
};

// Shared section shell: landmark + numbered H2, container 1200px, PRD spacing.
// The H2 id is `${id}-title`; the section id is the nav anchor.
function Section({ id, number, title, className, children }: SectionProps) {
  const titleId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      data-section={id}
      className={cn(
        "spatial-stage border-border relative overflow-x-clip border-t py-20 first:border-t-0 md:py-28 lg:py-32",
        className,
      )}
    >
      {/* Subtle decorative divider glyph strip (desktop, hidden under reduced motion). */}
      <SectionGlyphs index={Number(number) || 0} />
      <div className="mx-auto max-w-[1140px] px-5 md:px-8">
        <Reveal>
          <SectionHeader id={titleId} number={number} title={title} className="mb-12 md:mb-16" />
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export { Section };
