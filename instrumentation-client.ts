import * as Sentry from "@sentry/nextjs";

const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

Sentry.init({
  dsn,
  environment: process.env.NEXT_PUBLIC_VERCEL_ENV ?? process.env.NODE_ENV,

  // Capture 100% of traces in development, 10% in production.
  tracesSampleRate: process.env.NODE_ENV === "development" ? 1.0 : 0.1,

  // Session Replay sample rates (integration is attached lazily after first interaction
  // so rrweb does not bloat initial first-load JS).
  replaysSessionSampleRate: process.env.NODE_ENV === "development" ? 0.0 : 0.1,
  replaysOnErrorSampleRate: 1.0,

  // Respect visitor privacy (PRD 10): do not collect user identity data.
  dataCollection: {
    userInfo: false,
  },
});

// Defer loading Session Replay (rrweb) until the visitor interacts, keeping
// initial page load lean while still recording sessions & errors in production.
if (dsn && typeof window !== "undefined") {
  const loadReplay = () => {
    void import("@sentry/nextjs").then(({ addIntegration, replayIntegration }) => {
      addIntegration(
        replayIntegration({
          maskAllText: true,
          blockAllMedia: true,
        }),
      );
    });
  };
  window.addEventListener("pointerdown", loadReplay, { once: true, passive: true });
  window.addEventListener("keydown", loadReplay, { once: true, passive: true });
}

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
