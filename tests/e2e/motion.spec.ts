import { expect, test, type Page } from "@playwright/test";

// Motion, CLS, reduced-motion, and JS bundle guard — updated for ADR 0003 & Phase 3.5.

const scrollTo = (page: Page, y: number) =>
  page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);

test.describe("full motion, desktop 1280px", () => {
  test.use({ viewport: { width: 1280, height: 800 }, reducedMotion: "no-preference" });

  test("sections below the fold reveal once when scrolled into view", async ({ page }) => {
    await page.goto("/");
    await page.locator("#contact").scrollIntoViewIfNeeded();
    await expect(page.locator("#contact-title")).toBeVisible();
  });

  test("a fast jump past sections still reveals every one of them", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() =>
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }),
    );
    await expect(page.locator('[data-reveal="hidden"]')).toHaveCount(0);
  });

  test("content in the first viewport is never hidden", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#top [data-reveal]")).toHaveCount(0);
    await expect(page.locator("h1")).toBeVisible();
  });

  test("no layout shift while loading and scrolling (CLS < 0.05)", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      (window as unknown as { __cls: number }).__cls = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as (PerformanceEntry & {
          value: number;
          hadRecentInput: boolean;
        })[]) {
          if (!entry.hadRecentInput) (window as unknown as { __cls: number }).__cls += entry.value;
        }
      }).observe({ type: "layout-shift", buffered: true });
    });
    for (let y = 0; y <= 6000; y += 500) {
      await scrollTo(page, y);
      await page.waitForTimeout(50);
    }
    await page.waitForTimeout(400);
    const cls = await page.evaluate(() => (window as unknown as { __cls: number }).__cls);
    expect(cls).toBeLessThan(0.05);
  });

  // Base after PR #21 (Sentry SDK) was ~277.2 KB compressed.
  // Phase 3.5 adds Canvas 2D hero/orb/oscilloscope + Radix Dialog drawers/3D book (~20 KB, 0 new deps).
  // Regression guard raised from 285 KB to 315 KB.
  test("first-load JS on / does not grow past the 315 KB regression guard", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const js = await page.evaluate(() =>
      performance
        .getEntriesByType("resource")
        .filter(
          (e) =>
            (e as PerformanceResourceTiming).initiatorType === "script" || e.name.endsWith(".js"),
        )
        .reduce(
          (acc, e) => {
            const r = e as PerformanceResourceTiming;
            return { encoded: acc.encoded + r.encodedBodySize, count: acc.count + 1 };
          },
          { encoded: 0, count: 0 },
        ),
    );
    expect(js.encoded).toBeLessThanOrEqual(315 * 1024);
  });
});

test.describe("reduced motion (prefers-reduced-motion: reduce)", () => {
  test.use({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });

  test("reveals are instant and hero defaults to revealed portrait", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('[data-reveal="hidden"]')).toHaveCount(0);
    await expect(page.locator('#top[data-portrait-revealed="true"]')).toBeVisible();
  });
});
