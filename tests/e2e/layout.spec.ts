import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

import { revealAll } from "./helpers";

// Layout chrome & accessibility — updated for ADR 0003 & Phase 3.5.

async function noHorizontalOverflow(page: Page) {
  const { scrollWidth, innerWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
}

test.describe("desktop (1280px)", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("skip link is first, visible on focus and moves focus to main", async ({
    page,
    browserName,
  }) => {
    test.skip(browserName === "webkit", "WebKit Tab order skips links by default");
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
    await page.keyboard.press("Enter");
    await expect(page.locator("main#main")).toBeFocused();
  });

  test("header displays wordmark, pull-cord switch is visible, and bottom dock holds core nav", async ({
    page,
  }) => {
    await page.goto("/");
    const header = page.getByRole("banner");
    await expect(header).toBeVisible();
    await expect(header.getByRole("link", { name: /Desi.*home/i })).toBeVisible();
    await expect(page.locator("[data-theme-cord]")).toBeVisible();

    const dock = page.getByRole("navigation", { name: "Main" });
    await expect(dock).toBeVisible();
    for (const label of ["Projects", "About", "Journey", "Contact", "CV"]) {
      await expect(dock.getByRole("link", { name: label })).toBeVisible();
    }
  });

  test("fonts: Space Grotesk for display, IBM Plex Sans for body, JetBrains Mono for meta", async ({
    page,
  }) => {
    await page.goto("/styleguide");
    await page.evaluate(() => document.fonts.ready);
    const family = (selector: string) =>
      page
        .locator(selector)
        .first()
        .evaluate((el) => getComputedStyle(el).fontFamily);
    expect(await family("h1")).toContain("Space Grotesk");
    expect(await family(".text-label")).toContain("JetBrains Mono");
    expect(await family("body")).toContain("IBM Plex Sans");
    expect(await family(".text-meta")).toContain("JetBrains Mono");
  });

  test("footer has copyright, privacy link and build note", async ({ page }) => {
    await page.goto("/");
    const footer = page.getByRole("contentinfo");
    await expect(footer).toContainText("© 2026 Desi Armanda Sari");
    await expect(footer.getByRole("link", { name: "Privacy" })).toHaveAttribute("href", "/privacy");
    await expect(footer).toContainText("Built with Next.js, deployed on Vercel");
  });
});

test.describe("mobile (375px)", { tag: "@mobile" }, () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("floating bottom dock fits cleanly and desktop-only HUD telemetry is hidden", async ({
    page,
  }) => {
    await page.goto("/");
    const header = page.getByRole("banner");
    await expect(header.getByText("Armanda Sari")).toBeVisible();
    const dock = page.getByRole("navigation", { name: "Main" });
    await expect(dock).toBeVisible();
    await expect(page.locator("[data-telemetry-left]")).toBeHidden();
    await expect(page.locator("[data-telemetry-right]")).toBeHidden();
    await expect(page.locator("[data-spatial-depth]")).toBeHidden();
    await noHorizontalOverflow(page);
  });
});

test.describe("320px has no horizontal overflow", { tag: "@mobile" }, () => {
  test.use({ viewport: { width: 320, height: 640 } });

  for (const path of ["/", "/styleguide", "/cv"]) {
    test(path, async ({ page }) => {
      await page.goto(path);
      await noHorizontalOverflow(page);
    });
  }
});

test.describe("styleguide", () => {
  test("renders every primitive with no serious axe violations", async ({ page }) => {
    await page.goto("/styleguide");
    await expect(page.getByRole("heading", { level: 1, name: "Styleguide" })).toBeVisible();
    await revealAll(page);
    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical",
    );
    expect(serious).toEqual([]);
  });
});
