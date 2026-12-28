"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent,
} from "react";

import { useIdDict } from "@/lib/i18n/locale";

type Theme = "dark" | "light";

const STORAGE_KEY = "desi-portfolio-theme";
const BASE_LENGTH = 42;
const MAX_PULL = 56;
const TRIGGER_THRESHOLD = 32;
const CLICK_SLOP = 6;

const listeners = new Set<() => void>();

function applyThemeDom(theme: Theme) {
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

function getPreferredTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function getClientSnapshot(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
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

const emptySubscribe = () => () => {};
const getHydratedSnapshot = () => true;
const getHydratedServerSnapshot = () => false;

type ViewTransitionDoc = Document & {
  startViewTransition?: (cb: () => void) => { ready: Promise<void> };
};

/**
 * Tactile, physics-inspired Pull-Cord Lamp Switch pinned at the top-right edge.
 * - Pointer drag with rubber-band resistance up to 56px; crossing 32px snaps and toggles theme.
 * - Click / tap and Enter / Space trigger an automated pull-and-rebound animation.
 * - Uses View Transitions API radial clip-path reveal originating from the knob coordinates,
 *   with a clean 350ms CSS color-transition fallback (and instant toggle under reduced motion).
 * - Persists preference in localStorage and respects prefers-color-scheme on first visit.
 */
function PullCordSwitch() {
  const idDict = useIdDict();
  const theme = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    getHydratedSnapshot,
    getHydratedServerSnapshot,
  );
  const isLight = theme === "light";

  const [pullY, setPullY] = useState(0);
  const [pullX, setPullX] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [armed, setArmed] = useState(false);

  const buttonRef = useRef<HTMLButtonElement>(null);
  const knobRef = useRef<SVGCircleElement>(null);
  const suppressNextClickRef = useRef(false);
  const suppressTimerRef = useRef(0);
  const pullTimerRef = useRef(0);
  const dragRef = useRef<{
    active: boolean;
    pointerId: number;
    startY: number;
    startX: number;
    maxDy: number;
    triggered: boolean;
  }>({ active: false, pointerId: -1, startY: 0, startX: 0, maxDy: 0, triggered: false });

  const springRef = useRef<{
    raf: number;
    y: number;
    vy: number;
    x: number;
    vx: number;
  }>({ raf: 0, y: 0, vy: 0, x: 0, vx: 0 });

  // Sync initial DOM theme on mount (respects localStorage & prefers-color-scheme).
  useEffect(() => {
    const initial = getPreferredTheme();
    applyThemeDom(initial);
    listeners.forEach((l) => l());
  }, []);

  const stopSpring = useCallback(() => {
    if (springRef.current.raf) {
      cancelAnimationFrame(springRef.current.raf);
      springRef.current.raf = 0;
    }
  }, []);

  const springBack = useCallback(
    (fromY: number, fromX: number, initialVy = 0) => {
      stopSpring();
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        springRef.current.y = 0;
        springRef.current.x = 0;
        setPullY(0);
        setPullX(0);
        return;
      }

      const state = springRef.current;
      state.y = fromY;
      state.x = fromX;
      state.vy = initialVy;
      state.vx = 0;

      const stiffness = 0.22;
      const damping = 0.72;

      const tick = () => {
        state.vy = (state.vy + -state.y * stiffness) * damping;
        state.y += state.vy;
        state.vx = (state.vx + -state.x * stiffness) * damping;
        state.x += state.vx;

        if (
          Math.abs(state.y) < 0.15 &&
          Math.abs(state.vy) < 0.15 &&
          Math.abs(state.x) < 0.15 &&
          Math.abs(state.vx) < 0.15
        ) {
          state.y = 0;
          state.x = 0;
          state.vy = 0;
          state.vx = 0;
          state.raf = 0;
          setPullY(0);
          setPullX(0);
          return;
        }

        setPullY(state.y);
        setPullX(state.x);
        state.raf = requestAnimationFrame(tick);
      };

      state.raf = requestAnimationFrame(tick);
    },
    [stopSpring],
  );

  useEffect(() => {
    return () => {
      stopSpring();
      window.clearTimeout(pullTimerRef.current);
      window.clearTimeout(suppressTimerRef.current);
    };
  }, [stopSpring]);

  const toggleTheme = useCallback(() => {
    const current = getClientSnapshot();
    const next: Theme = current === "light" ? "dark" : "light";

    let committed = false;
    const commit = () => {
      if (committed) return;
      committed = true;
      applyThemeDom(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage errors.
      }
      listeners.forEach((l) => l());
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || document.visibilityState !== "visible") {
      commit();
      return;
    }

    const doc = document as ViewTransitionDoc;
    const knobRect = knobRef.current?.getBoundingClientRect();
    const originX = knobRect ? knobRect.left + knobRect.width / 2 : window.innerWidth - 36;
    const originY = knobRect ? knobRect.top + knobRect.height / 2 : BASE_LENGTH;

    if (typeof doc.startViewTransition === "function") {
      const endRadius =
        Math.hypot(
          Math.max(originX, window.innerWidth - originX),
          Math.max(originY, window.innerHeight - originY),
        ) + 48;
      // Safety net in case a browser stalls or skips invoking startViewTransition's callback.
      const guardTimer = window.setTimeout(commit, 120);
      try {
        const transition = doc.startViewTransition(() => {
          window.clearTimeout(guardTimer);
          commit();
        });
        transition.ready
          .then(() => {
            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${originX}px ${originY}px)`,
                  `circle(${endRadius}px at ${originX}px ${originY}px)`,
                ],
              },
              {
                duration: 400,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                pseudoElement: "::view-transition-new(root)",
              },
            );
          })
          .catch(() => {
            // Transition interrupted; ensure DOM is updated.
            commit();
          });
      } catch {
        window.clearTimeout(guardTimer);
        commit();
      }
      return;
    }

    // Fallback: 350ms smooth CSS transition.
    document.documentElement.classList.add("theme-transitioning");
    commit();
    window.setTimeout(() => {
      document.documentElement.classList.remove("theme-transitioning");
    }, 360);
  }, []);

  const triggerAutomatedPull = useCallback(() => {
    stopSpring();
    if (pullTimerRef.current) {
      window.clearTimeout(pullTimerRef.current);
      pullTimerRef.current = 0;
      toggleTheme();
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      toggleTheme();
      return;
    }
    setPullY(36);
    setPullX(0);
    setArmed(true);
    pullTimerRef.current = window.setTimeout(() => {
      pullTimerRef.current = 0;
      toggleTheme();
      setArmed(false);
      springBack(36, 0, -2.5);
    }, 95);
  }, [springBack, stopSpring, toggleTheme]);

  function onPointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0) return;
    stopSpring();
    suppressNextClickRef.current = false;
    window.clearTimeout(suppressTimerRef.current);
    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      startY: event.clientY,
      startX: event.clientX,
      maxDy: 0,
      triggered: false,
    };
  }

  function onPointerMove(event: PointerEvent<HTMLButtonElement>) {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) return;

    const rawDy = Math.max(0, event.clientY - drag.startY);
    const rawDx = event.clientX - drag.startX;
    drag.maxDy = Math.max(drag.maxDy, rawDy);

    // Only capture pointer once an actual drag starts so normal clicks never hit WebKit capture quirks.
    if (drag.maxDy >= CLICK_SLOP) {
      setDragging(true);
      try {
        if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.setPointerCapture(event.pointerId);
        }
      } catch {
        // Ignore capture errors on synthetic pointers.
      }
    }

    // Smooth rubber-band resistance up to MAX_PULL.
    const resistedY = MAX_PULL * Math.tanh(rawDy / 68);
    const resistedX = 14 * Math.tanh(rawDx / 48);
    setPullY(resistedY);
    setPullX(resistedX);
    springRef.current.y = resistedY;
    springRef.current.x = resistedX;

    const isNowArmed = resistedY >= TRIGGER_THRESHOLD;
    setArmed(isNowArmed);

    if (isNowArmed && !drag.triggered) {
      drag.triggered = true;
      toggleTheme();
    }
  }

  function finishDrag(event: PointerEvent<HTMLButtonElement>) {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) return;
    const wasDrag = drag.maxDy >= CLICK_SLOP || drag.triggered;
    drag.active = false;
    setDragging(false);
    setArmed(false);

    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore capture errors on synthetic pointers.
    }

    if (wasDrag) {
      // Suppress the synthetic click that some browsers fire right after pointerup on drag.
      suppressNextClickRef.current = true;
      window.clearTimeout(suppressTimerRef.current);
      suppressTimerRef.current = window.setTimeout(() => {
        suppressNextClickRef.current = false;
      }, 150);
      springBack(springRef.current.y, springRef.current.x, drag.triggered ? -3 : 0);
    }
  }

  function onClick() {
    if (suppressNextClickRef.current) {
      suppressNextClickRef.current = false;
      window.clearTimeout(suppressTimerRef.current);
      return;
    }
    triggerAutomatedPull();
  }

  const endX = 24 + pullX;
  const endY = BASE_LENGTH + Math.max(-8, pullY);
  const ctrlX = 24 + pullX * 0.25;
  const ctrlY = endY * 0.52;

  return (
    <div
      className="pointer-events-none fixed top-0 right-4 z-50 flex flex-col items-center select-none md:right-8 print:hidden"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <button
        ref={buttonRef}
        type="button"
        role="switch"
        aria-checked={isLight}
        aria-label={`Toggle color theme (current: ${theme}). Pull cord down or press Enter.`}
        onClick={onClick}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        data-theme-cord=""
        data-hydrated={hydrated ? "true" : "false"}
        className="group pointer-events-auto relative flex h-[62px] w-10 cursor-grab touch-none flex-col items-center overflow-visible bg-transparent p-0 focus-visible:rounded-b-full focus-visible:outline-2 focus-visible:outline-offset-2 active:cursor-grabbing"
        style={{
          transformOrigin: "top center",
          transform: hovered && !dragging && pullY === 0 ? "rotate(1.6deg)" : "none",
          transition: "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <svg
          width="48"
          height={BASE_LENGTH + MAX_PULL + 22}
          viewBox={`0 0 48 ${BASE_LENGTH + MAX_PULL + 22}`}
          fill="none"
          aria-hidden="true"
          className="overflow-visible"
        >
          {/* Ceiling grommet */}
          <rect x="20" y="0" width="8" height="4" rx="1" className="fill-muted/50" />
          {/* Elastic cord */}
          <path
            d={`M 24 4 Q ${ctrlX} ${ctrlY} ${endX} ${endY}`}
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="text-muted/70 transition-colors duration-200 group-hover:text-white"
          />
          {/* Subtle ambient glow in dark mode */}
          {!isLight ? (
            <circle
              cx={endX}
              cy={endY + 7}
              r={armed ? 14 : 11}
              fill="rgb(255 178 0 / 0.16)"
              className="transition-all duration-200"
            />
          ) : null}
          {/* Brass collar */}
          <rect
            x={endX - 2.5}
            y={endY - 1}
            width="5"
            height="3.5"
            rx="1"
            className={isLight ? "fill-muted" : "fill-amber/80"}
          />
          {/* Weighted pull-knob / bead */}
          <circle
            ref={knobRef}
            cx={endX}
            cy={endY + 7.5}
            r="6"
            className={
              isLight
                ? "stroke-muted fill-white stroke-[1.5]"
                : armed
                  ? "fill-yellow stroke-amber stroke-[1.5]"
                  : "fill-amber stroke-bg stroke-[1.25]"
            }
          />
          {/* Specular highlight dot */}
          <circle
            cx={endX - 2}
            cy={endY + 5.5}
            r="1.4"
            fill={isLight ? "rgb(255 255 255 / 0.7)" : "rgb(255 255 255 / 0.85)"}
          />
        </svg>
      </button>

      {/* Unobtrusive hover/focus tooltip */}
      <span
        role="tooltip"
        aria-hidden={!hovered}
        className="border-border-strong bg-panel shadow-pixel pointer-events-none absolute top-[44px] right-11 rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-wide whitespace-nowrap text-white transition-all duration-300"
        style={{
          opacity: hovered && pullY < 8 ? 1 : 0,
          transform: hovered && pullY < 8 ? "translateX(0)" : "translateX(6px)",
        }}
      >
        {idDict?.pullCord.tooltip ?? "Pull to switch theme"}
      </span>
    </div>
  );
}

export { PullCordSwitch };
