"use client";

import { useSyncExternalStore } from "react";

type Theme = "dark" | "light";

const STORAGE_KEY = "desi-portfolio-theme";
const listeners = new Set<() => void>();

function applyTheme(theme: Theme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (theme === "light") {
    root.dataset.theme = "light";
    root.style.colorScheme = "light";
  } else {
    delete root.dataset.theme;
    root.style.colorScheme = "dark";
  }
}

function readStoredTheme(): Theme {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "light") {
      applyTheme("light");
      return "light";
    }
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
  return "dark";
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function getServerSnapshot(): Theme {
  return "dark";
}

function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, readStoredTheme, getServerSnapshot);
  const isLight = theme === "light";

  function handleToggle() {
    const next: Theme = isLight ? "dark" : "light";
    applyTheme(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors.
    }
    listeners.forEach((l) => l());
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={`Toggle color theme (current: ${theme})`}
      aria-pressed={isLight}
      title={isLight ? "Switch to dark terminal mode" : "Switch to light mode"}
      className="border-green-dim/70 bg-panel text-green hover:border-amber hover:text-amber flex size-10 items-center justify-center border"
    >
      {isLight ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="square"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="square"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      )}
    </button>
  );
}

export { ThemeToggle };
