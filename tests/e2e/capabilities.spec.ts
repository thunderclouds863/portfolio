import { expect, test } from "@playwright/test";

test.describe("Capabilities — hanging archive dossiers", () => {
  test("renders 3 dossiers, opens a dossier with verified evidence, and returns to the rack", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/#capabilities");

    const section = page.locator("#capabilities");
    const dossiers = section.locator("[data-capabilities-list] > li");
    await expect(dossiers).toHaveCount(3);
    await expect(dossiers.nth(0)).toContainText("Pillar 01 // Lead Focus");
    await expect(dossiers.nth(0)).toContainText("System Analyst");
    await expect(dossiers.nth(1)).toContainText("Business Process Improvement");
    await expect(dossiers.nth(2)).toContainText("System Development");

    // Open the System Development dossier: verified evidence + archive filter link.
    await dossiers.nth(2).getByRole("button").click();
    const open = section.locator('[data-dossier-open="system_development"]');
    await expect(open).toBeVisible();
    await expect(open.getByRole("link", { name: /Filter archive/ })).toHaveAttribute(
      "href",
      "/projects?capability=development",
    );
    await expect(open.getByRole("link", { name: /Case study/ }).first()).toBeVisible();

    // Quick-switch tab to another dossier without closing.
    await open.getByRole("tab", { name: "01 // SA" }).click();
    await expect(section.locator('[data-dossier-open="system_analysis"]')).toBeVisible();

    // Escape returns to the rack.
    await page.keyboard.press("Escape");
    await expect(section.locator("[data-capabilities-list] > li")).toHaveCount(3);
  });

  test("mobile carousel focuses a centered dossier and opens it on tap", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/#capabilities");
    const section = page.locator("#capabilities");
    const nav = section.locator("[data-mobile-dossier-nav]");
    await nav.scrollIntoViewIfNeeded();
    await expect(nav).toContainText("01 / 03");
    await nav.getByRole("button", { name: "Next capability dossier" }).click();
    await expect(nav).toContainText("02 / 03");

    await section.locator("[data-capabilities-list] > li").nth(1).getByRole("button").click();
    await expect(section.locator('[data-dossier-open="process_improvement"]')).toBeVisible();
    await section.locator("[data-dossier-close]").click();
    await expect(section.locator("[data-capabilities-list] > li")).toHaveCount(3);
  });

  for (const width of [375, 390, 768, 1024, 1280, 1440]) {
    test(`/#capabilities has 0px horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/#capabilities");
      const { scrollWidth, innerWidth } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(scrollWidth, `/#capabilities at ${width}px`).toBeLessThanOrEqual(innerWidth);
    });
  }
});
