"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

let pendingTargetId: string | null = null;

/** Records a cross-route section target (e.g. /projects/[slug] -> /#about) before router transition. */
export function setPendingSectionTarget(id: string | null) {
  pendingTargetId = id;
}

/** Marks nav links ([data-nav-id]) for the active section or route; used by MobileMenu too. */
export function markActiveNavLinks(
  activeId: string | null,
  current: "true" | "page" = "true",
  navTargetId: string | null = activeId,
) {
  document.querySelectorAll<HTMLElement>("[data-nav-id]").forEach((link) => {
    if (link.dataset.navId === navTargetId) link.setAttribute("aria-current", current);
    else link.removeAttribute("aria-current");
  });
  if (activeId) document.documentElement.dataset.activeSection = activeId;
  else delete document.documentElement.dataset.activeSection;
}

/**
 * Single authoritative hash-target scroll helper (Phase 1B).
 * Reads the live sticky <header> height dynamically, respects
 * prefers-reduced-motion, scrolls exactly once, and syncs active nav state.
 */
export function scrollToSection(
  id: string,
  { smooth = false }: { smooth?: boolean } = {},
): boolean {
  const target = document.getElementById(id);
  // Under Next.js 16 Cache Components (<Activity mode="hidden">), an unmounted
  // route can remain in the DOM with display:none; never scroll to a hidden node.
  if (!target || target.getClientRects().length === 0) return false;
  const top = Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY - 24));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top, behavior: smooth && !reduced ? "smooth" : "auto" });
  markActiveNavLinks(id, "true");
  return true;
}

const ROUTE_NAV_ID: Record<string, string> = {
  "/testimonials": "about",
  "/work-samples": "about",
  "/projects": "projects",
  "/cv": "cv",
};

/**
 * FR-NAV-02: the link of the section that occupies the viewport centre gets
 * aria-current="true" (styled green); dedicated routes get aria-current="page".
 * Also handles authoritative hash scrolling on initial /#section load,
 * cross-route App Router landings, hashchange, and Back/Forward (popstate).
 */
function ActiveSection({
  ids,
  aliases = {},
}: {
  ids: readonly string[];
  aliases?: Record<string, string>;
}) {
  const pathname = usePathname();

  useEffect(() => {
    const routeId =
      ROUTE_NAV_ID[pathname] ?? (pathname.startsWith("/projects/") ? "projects" : null);
    if (routeId) {
      markActiveNavLinks(routeId, "page", routeId);
      return () => markActiveNavLinks(null);
    }

    const resolveNavId = (sectionId: string | null) =>
      sectionId ? (aliases[sectionId] ?? sectionId) : null;

    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    let rafId = 0;
    const syncToTarget = (targetId: string) => {
      if (!targetId || !ids.includes(targetId)) return;
      cancelAnimationFrame(rafId);
      let attempts = 0;
      const tryScroll = () => {
        if (scrollToSection(targetId, { smooth: false })) return;
        // Under Next.js 16 <Activity mode="hidden">, wait up to a few animation frames
        // until the restored homepage DOM has non-zero layout rects.
        if (attempts < 10) {
          attempts += 1;
          rafId = requestAnimationFrame(tryScroll);
        }
      };
      rafId = requestAnimationFrame(tryScroll);
    };

    const syncFromHash = () => {
      const pending = pendingTargetId;
      pendingTargetId = null;
      const hashId = pending ?? window.location.hash.replace(/^#/, "");
      syncToTarget(hashId);
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("popstate", syncFromHash);

    const crossing = new Set<string>();
    const firstSectionTop = sections[0]?.offsetTop ?? 0;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) crossing.add(entry.target.id);
          else crossing.delete(entry.target.id);
        }
        const visibleId = ids.find((id) => crossing.has(id)) ?? null;
        if (visibleId) {
          markActiveNavLinks(visibleId, "true", resolveNavId(visibleId));
        } else if (window.scrollY < Math.max(0, firstSectionTop - 80)) {
          markActiveNavLinks(null, "true", null);
        }
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("popstate", syncFromHash);
      observer.disconnect();
      markActiveNavLinks(null);
    };
  }, [aliases, ids, pathname]);

  return null;
}

export { ActiveSection };
