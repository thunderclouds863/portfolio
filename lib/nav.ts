// Navigation labels and anchors — Evidence-first homepage flow (CV timeline lives on /cv).
export type NavItem = { id: string; href: string; label: string };

export const sectionNav: readonly NavItem[] = [
  { id: "projects", href: "/#projects", label: "./projects" },
  { id: "about", href: "/#about", label: "./about" },
  { id: "capabilities", href: "/#capabilities", label: "./capabilities" },
  { id: "approach", href: "/#approach", label: "./approach" },
  { id: "stack", href: "/#stack", label: "./stack" },
  { id: "testimonials", href: "/testimonials", label: "./recommendations" },
  { id: "contact", href: "/#contact", label: "./contact" },
];

export const navCta = { href: "/cv", label: "[ CV ]" } as const;

export const footerNav: readonly { href: string; label: string }[] = [
  { href: "/projects", label: "Projects" },
  { href: "/testimonials", label: "Recommendations" },
  { href: "/cv", label: "CV" },
  { href: "/privacy", label: "Privacy" },
];
