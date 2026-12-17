import Link from "next/link";
import { Briefcase, Compass, FileText, FolderKanban, Mail } from "lucide-react";

import { ActiveSection } from "./active-section";
import { NavSectionLink } from "./nav-section-link";

const DOCK_ITEMS = [
  { id: "projects", href: "/#projects", label: "Work", icon: Briefcase },
  { id: "demos", href: "/projects", label: "Demos", icon: FolderKanban },
  { id: "journey", href: "/#journey", label: "Journey", icon: Compass },
  { id: "contact", href: "/#contact", label: "Contact", icon: Mail },
] as const;

const TRACKED_IDS = [
  "projects",
  "about",
  "journey",
  "capabilities",
  "approach",
  "stack",
  "testimonials",
  "contact",
] as const;

/**
 * Minimalist floating bottom pill dock for core navigation (ADR 0003).
 * Replaces the sticky top link bar and mobile orbit menu across all viewports.
 */
function BottomDock() {
  return (
    <>
      <nav
        aria-label="Main"
        data-bottom-dock=""
        className="border-border-strong bg-panel/92 shadow-dock fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 z-40 max-w-[calc(100vw-1.25rem)] -translate-x-1/2 rounded-full border p-1.5 backdrop-blur-md md:bottom-5 print:hidden"
      >
        <ul className="flex items-center gap-0.5 sm:gap-1">
          {DOCK_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <NavSectionLink
                  id={item.id}
                  href={item.href}
                  className="text-muted hover:bg-elevated aria-[current=true]:bg-elevated aria-[current=true]:text-green aria-[current=page]:bg-elevated aria-[current=page]:text-green ease-pixel inline-flex min-h-10 items-center gap-1 rounded-full px-2.5 py-2 font-mono text-[11px] font-medium tracking-wide whitespace-nowrap transition-colors duration-(--dur-fast) hover:text-white min-[390px]:gap-1.5 min-[390px]:px-3.5 sm:px-4 sm:text-xs"
                >
                  <Icon aria-hidden="true" className="hidden size-3.5 shrink-0 min-[390px]:block" />
                  <span>{item.label}</span>
                </NavSectionLink>
              </li>
            );
          })}
          <li aria-hidden="true" className="bg-border-strong mx-0.5 h-5 w-px shrink-0 sm:mx-1" />
          <li>
            <Link
              href="/cv"
              data-nav-id="cv"
              className="bg-amber text-bg aria-[current=page]:ring-amber/50 ease-pixel inline-flex min-h-10 items-center gap-1.5 rounded-full px-3.5 py-2 font-mono text-[11px] font-medium tracking-wide whitespace-nowrap transition-all duration-(--dur-fast) hover:brightness-105 aria-[current=page]:ring-2 sm:px-4 sm:text-xs"
            >
              <FileText aria-hidden="true" className="size-3.5 shrink-0" />
              <span>CV</span>
            </Link>
          </li>
        </ul>
      </nav>
      <ActiveSection ids={TRACKED_IDS} />
    </>
  );
}

export { BottomDock };
