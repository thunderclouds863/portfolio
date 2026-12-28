import { Compass, FileText, FolderKanban, Mail, User } from "lucide-react";
import Link from "next/link";

import { BilingualText } from "@/components/i18n/bilingual";

import { ActiveSection } from "./active-section";
import { NavSectionLink } from "./nav-section-link";

const DOCK_ITEMS = [
  {
    id: "projects",
    href: "/#projects",
    label: "Projects",
    labelId: "Proyek",
    hint: "3 flagship systems",
    hintId: "3 sistem unggulan",
    icon: FolderKanban,
  },
  {
    id: "about",
    href: "/#about",
    label: "About",
    labelId: "Tentang",
    hint: "Profile, approach & stack",
    hintId: "Profil, pendekatan & stack",
    icon: User,
  },
  {
    id: "journey",
    href: "/#journey",
    label: "Journey",
    labelId: "Perjalanan",
    hint: "Career sine-wave timeline",
    hintId: "Linimasa karier interaktif",
    icon: Compass,
  },
  {
    id: "contact",
    href: "/#contact",
    label: "Contact",
    labelId: "Kontak",
    hint: "Direct links & CV book",
    hintId: "Tautan langsung & buku CV",
    icon: Mail,
  },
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

const NAV_ALIASES = {
  capabilities: "about",
  approach: "about",
  stack: "about",
  testimonials: "about",
} as const;

/**
 * Minimalist floating bottom pill dock for core navigation (ADR 0003).
 * Uses clear section names (Projects, About, Journey, Contact, CV) plus unobtrusive
 * desktop hover tooltips so visitors know what each destination opens.
 */
function BottomDock() {
  return (
    <>
      <nav
        aria-label="Main"
        data-bottom-dock=""
        className="border-border-strong bg-panel/92 shadow-dock fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 z-40 max-w-[calc(100vw-1rem)] -translate-x-1/2 rounded-full border p-1 backdrop-blur-md sm:p-1.5 md:bottom-5 print:hidden"
      >
        <ul className="flex items-center gap-0.5 sm:gap-1">
          {DOCK_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id} className="group relative">
                <NavSectionLink
                  id={item.id}
                  href={item.href}
                  className="text-muted hover:bg-elevated aria-[current=true]:bg-elevated aria-[current=true]:text-green aria-[current=page]:bg-elevated aria-[current=page]:text-green ease-pixel inline-flex min-h-10 items-center gap-1 rounded-full px-2 py-2 font-mono text-[10px] font-medium tracking-wide whitespace-nowrap transition-colors duration-(--dur-fast) hover:text-white min-[400px]:gap-1.5 min-[400px]:px-3 sm:px-4 sm:text-xs"
                >
                  <Icon aria-hidden="true" className="hidden size-3.5 shrink-0 min-[400px]:block" />
                  <span>
                    <BilingualText en={item.label} id={item.labelId} />
                  </span>
                </NavSectionLink>
                <span
                  aria-hidden="true"
                  className="border-border-strong bg-panel text-muted shadow-pixel pointer-events-none absolute bottom-[calc(100%+0.55rem)] left-1/2 hidden -translate-x-1/2 translate-y-1 rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-wide whitespace-nowrap opacity-0 transition-all duration-200 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 md:block"
                >
                  <BilingualText en={item.hint} id={item.hintId} />
                </span>
              </li>
            );
          })}
          <li aria-hidden="true" className="bg-border-strong mx-0.5 h-5 w-px shrink-0 sm:mx-1" />
          <li className="group relative">
            <Link
              href="/cv"
              data-nav-id="cv"
              className="bg-amber text-bg aria-[current=page]:ring-amber/50 ease-pixel inline-flex min-h-10 items-center gap-1 rounded-full px-2.5 py-2 font-mono text-[10px] font-medium tracking-wide whitespace-nowrap transition-all duration-(--dur-fast) hover:brightness-105 aria-[current=page]:ring-2 min-[400px]:gap-1.5 min-[400px]:px-3.5 sm:px-4 sm:text-xs"
            >
              <FileText aria-hidden="true" className="size-3.5 shrink-0" />
              <span>CV</span>
            </Link>
            <span
              aria-hidden="true"
              className="border-border-strong bg-panel text-muted shadow-pixel pointer-events-none absolute bottom-[calc(100%+0.55rem)] left-1/2 hidden -translate-x-1/2 translate-y-1 rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-wide whitespace-nowrap opacity-0 transition-all duration-200 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 md:block"
            >
              <BilingualText en="Full interactive CV" id="CV interaktif lengkap" />
            </span>
          </li>
        </ul>
      </nav>
      <ActiveSection ids={TRACKED_IDS} aliases={NAV_ALIASES} />
    </>
  );
}

export { BottomDock };
