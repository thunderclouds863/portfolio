import Link from "next/link";

import { ProjectsNavIndicator } from "@/components/projects/project-discovery";
import { Button } from "@/components/ui/button";
import { getHomeData } from "@/lib/home-data";
import { navCta, sectionNav } from "@/lib/nav";

import { ActiveSection } from "./active-section";
import { MobileMenu } from "./mobile-menu";
import { NavSectionLink } from "./nav-section-link";

// Interactive Command-Dock Navigation Bar:
// - Below lg (<1024px): prominent wordmark + [ CV ] CTA, delegating section jumps to the
//   signature bottom-right Orbit MobileMenu.
// - Desktop (>=1024px): frosted glass header with a tactile pixel Command-Dock pill container,
//   interactive hover lift & glow states, pulsing emerald indicator on active section, and crisp
//   readable typography (zero stray separators or cramped micro-text).
async function Nav() {
  const { projects } = await getHomeData();
  const discoveryProjects = projects
    .filter((p) => !p.isDraft && p.publishedAt)
    .map((p) => ({ slug: p.slug, publishedAt: p.publishedAt, isDraft: false }));
  return (
    <header className="bg-bg/90 border-green-dim sticky top-0 z-100 h-(--nav-height) border-b-2 backdrop-blur-md print:hidden">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-3 px-3 min-[390px]:px-4 sm:gap-4 lg:px-6">
        {/* Prominent owner identity anchor across all viewports (WCAG 2.5.3). */}
        <Link
          href="/"
          className="text-label hover:text-amber flex min-h-11 shrink-0 items-center text-white transition-colors duration-(--dur-fast) max-[374px]:text-[9px] max-[374px]:tracking-normal"
        >
          <span className="truncate">DESI ARMANDA SARI</span>
          <span className="sr-only">, home</span>
          <span aria-hidden="true" className="text-green animate-blink ml-0.5">
            _
          </span>
        </Link>

        {/* Interactive Command-Dock Pill Bar */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="bg-panel/85 border-green-dim/60 shadow-pixel flex items-center gap-1 border px-1.5 py-1 xl:gap-1.5 xl:px-2">
            {sectionNav.map((item) => {
              const isProjects = item.id === "projects";
              const linkClass =
                "group relative flex min-h-9 items-center gap-1.5 border border-transparent px-2.5 py-1.5 font-mono text-xs whitespace-nowrap text-muted transition-all duration-(--dur-fast) hover:-translate-y-0.5 hover:border-green/60 hover:bg-green/10 hover:text-white motion-reduce:hover:translate-y-0 aria-[current=true]:border-amber aria-[current=true]:bg-amber/15 aria-[current=true]:text-amber aria-[current=true]:shadow-[0_0_12px_rgba(251,191,36,0.22)] aria-[current=page]:border-amber aria-[current=page]:bg-amber/15 aria-[current=page]:text-amber xl:px-3";
              const labelNode = item.label.startsWith("./") ? (
                <span className="inline-flex items-center gap-1">
                  <span
                    aria-hidden="true"
                    className="bg-green-dim/50 group-hover:bg-green group-aria-[current=true]:bg-amber group-aria-[current=page]:bg-amber inline-block size-1.5 transition-colors duration-(--dur-fast)"
                  />
                  <span
                    aria-hidden={isProjects ? undefined : true}
                    className={
                      isProjects
                        ? "text-green-dim/70 group-hover:text-green group-aria-[current=true]:text-amber/80 group-aria-[current=page]:text-amber/80 sr-only xl:not-sr-only"
                        : "text-green-dim/70 group-hover:text-green group-aria-[current=true]:text-amber/80 group-aria-[current=page]:text-amber/80 hidden xl:inline"
                    }
                  >
                    ./
                  </span>
                  <span>{item.label.slice(2)}</span>
                </span>
              ) : (
                item.label
              );
              return (
                <li key={item.id}>
                  <NavSectionLink
                    id={item.id}
                    href={item.href}
                    ariaLabel={isProjects ? undefined : item.label}
                    className={linkClass}
                  >
                    {labelNode}
                    {isProjects ? (
                      <ProjectsNavIndicator projects={discoveryProjects} placement="overlay" />
                    ) : null}
                  </NavSectionLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <Button asChild size="compact">
            <Link href={navCta.href} prefetch={false}>
              {navCta.label}
            </Link>
          </Button>
          <MobileMenu discoveryProjects={discoveryProjects} />
        </div>
        <ActiveSection ids={sectionNav.map((item) => item.id)} />
      </div>
    </header>
  );
}

export { Nav };
