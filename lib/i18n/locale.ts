"use client";

import { useEffect, useSyncExternalStore } from "react";

import type { IdClientDict } from "./id-client";

export type Locale = "en" | "id";

export const LOCALE_STORAGE_KEY = "desi-portfolio-locale";

const listeners = new Set<() => void>();

export function applyLocaleDom(locale: Locale) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.lang = locale;
  root.dataset.locale = locale;
}

export function getStoredLocale(): Locale {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === "id" || saved === "en") return saved;
  } catch {
    // Ignore storage errors in restricted contexts.
  }
  return "en";
}

function getClientSnapshot(): Locale {
  if (typeof document === "undefined") return "en";
  return document.documentElement.dataset.locale === "id" ? "id" : "en";
}

function getServerSnapshot(): Locale {
  return "en";
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export function setLocale(next: Locale) {
  applyLocaleDom(next);
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
  } catch {
    // Ignore storage errors.
  }
  listeners.forEach((l) => l());
}

/**
 * Reactive locale hook backed by useSyncExternalStore (default "en" on SSR).
 */
export function useLocale(): Locale {
  return useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
}

export function useIsId(): boolean {
  return useLocale() === "id";
}

// Module-level cache for the lazy-loaded Indonesian client UI dictionary.
let cachedIdDict: IdClientDict | null = null;
let inflightDict: Promise<IdClientDict> | null = null;
const dictListeners = new Set<() => void>();

function subscribeDict(cb: () => void) {
  dictListeners.add(cb);
  return () => {
    dictListeners.delete(cb);
  };
}

function getDictSnapshot(): IdClientDict | null {
  return cachedIdDict;
}

function getDictServerSnapshot(): IdClientDict | null {
  return null;
}

function loadIdDict(): Promise<IdClientDict> {
  if (cachedIdDict) return Promise.resolve(cachedIdDict);
  if (!inflightDict) {
    inflightDict = import("./id-client").then((m) => {
      cachedIdDict = m.ID_CLIENT_DICT;
      dictListeners.forEach((l) => l());
      return cachedIdDict;
    });
  }
  return inflightDict;
}

/**
 * Lazily loads the Indonesian client dictionary ONLY when locale === "id",
 * keeping the default "en" first-load JS bundle on / well under the 315 KB guard.
 */
export function useIdDict(): IdClientDict | null {
  const isId = useIsId();
  const dict = useSyncExternalStore(subscribeDict, getDictSnapshot, getDictServerSnapshot);

  useEffect(() => {
    if (isId && !cachedIdDict) {
      void loadIdDict().catch(() => {
        // Fallback silently to English if dynamic import fails.
      });
    }
  }, [isId]);

  return isId ? dict : null;
}
