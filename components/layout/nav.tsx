import Link from "next/link";

import { ProjectsNavIndicator } from "@/components/projects/project-discovery";
import { getHomeData } from "@/lib/home-data";
import { sectionNav } from "@/lib/nav";

import { ActiveSection } from "./active-section";
import { MobileMenu } from "./mobile-menu";
import { NavSectionLink } from "./nav-section-link";
import { ThemeToggle } from "./theme-toggle";

// Clean Editorial Terminal Navbar:
// - Left: Highlighted nickname badge ("DESI") + "ARMANDA SARI_"
// - Center (desktop >=1024px): Airy, balanced horizontal navigation links with crisp amber underline
// - Right: Interactive Dark/Light Theme Toggle button + Mobile Orbit Menu (<1024px)
async function Nav() {
  const { projects } = await getHomeData();
  const discoveryProjects = projects
    .filter((p) => !p.isDraft && p.publishedAt)
    .map((p) => ({ slug: p.slug, publishedAt: p.publishedAt, isDraft: false }));
  return (
    <header className="bg-bg border-green-dim sticky top-0 z-100 h-(--nav-height) border-b-2 print:hidden">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-3 px-3 min-[390px]:px-4 sm:gap-4 lg:px-6">
        {/* Highlighted nickname ("DESI") + full name wordmark (WCAG 2.5.3). */}
        <Link
          href="/"
          className="text-label hover:text-amber flex min-h-11 shrink-0 items-center text-white max-[374px]:text-[9px] max-[374px]:tracking-normal lg:text-[10px] xl:text-[11px]"
        >
          <span className="truncate">
            <span className="bg-green/15 border-green/60 text-green mr-1.5 inline-block border px-1.5 py-0.5">
              DESI
            </span>
            <span className="text-white/85">ARMANDA SARI</span>
          </span>
          <span className="sr-only">, home</span>
          <span aria-hidden="true" className="text-green animate-blink ml-0.5">
            _
          </span>
        </Link>

        {/* Clean, airy horizontal navigation */}
        <nav aria-label="Main" className="hidden min-w-0 lg:block">
          <ul className="flex items-center gap-3 xl:gap-5">
            {sectionNav.map((item) => {
              const isProjects = item.id === "projects";
              const linkClass =
                "group relative flex min-h-11 items-center font-mono text-[11px] xl:text-xs whitespace-nowrap text-muted hover:text-white aria-[current=true]:text-amber aria-[current=page]:text-amber after:pointer-events-none after:absolute after:inset-x-0 after:bottom-2 after:h-0.5 after:origin-left after:scale-x-0 after:bg-amber hover:after:scale-x-100 aria-[current=true]:after:scale-x-100 aria-[current=page]:after:scale-x-100";
              const labelNode = item.label.startsWith("./") ? (
                <span className="inline">
                  <span
                    aria-hidden={isProjects ? undefined : true}
                    className={
                      isProjects
                        ? "text-green-dim/75 group-hover:text-green group-aria-[current=true]:text-amber/80 group-aria-[current=page]:text-amber/80 sr-only xl:not-sr-only"
                        : "text-green-dim/75 group-hover:text-green group-aria-[current=true]:text-amber/80 group-aria-[current=page]:text-amber/80 hidden xl:inline"
                    }
                  >
                    ./
                  </span>
                  {item.label.slice(2)}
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

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <MobileMenu discoveryProjects={discoveryProjects} />
        </div>
        <ActiveSection ids={sectionNav.map((item) => item.id)} />
      </div>
    </header>
  );
}

export { Nav };
