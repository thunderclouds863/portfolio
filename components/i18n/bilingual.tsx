"use client";

import type { ReactNode } from "react";

import { useIsId } from "@/lib/i18n/locale";

/**
 * Tiny client switcher for inline bilingual strings inside Server Components.
 */
function BilingualText({ en, id }: { en: string; id: string }) {
  const isId = useIsId();
  return <>{isId ? id : en}</>;
}

/**
 * Tiny client switcher for server-rendered subtrees (e.g., Markdoc case studies,
 * work-sample tables, Privacy & CV blocks) without shipping Markdoc parsers to the browser.
 */
function BilingualSlot({ en, id }: { en: ReactNode; id: ReactNode }) {
  const isId = useIsId();
  return <>{isId ? id : en}</>;
}

export { BilingualSlot, BilingualText };
