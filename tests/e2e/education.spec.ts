import { expect, test } from "@playwright/test";

test.describe("Phase 5 — Education & Intellectual Property Recognition (on /cv)", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("/cv renders education and verified DGIP copyright details cleanly", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("pageerror", (e) => errors.push(String(e)));

    await page.goto("/cv");
    await expect(page.locator("main")).toContainText("Universitas Diponegoro");
    await expect(page.locator("main")).toContainText("Industrial Engineering");
    await expect(page.locator("main")).toContainText("EC002025076498");
    expect(errors).toEqual([]);
  });

  for (const width of [375, 768, 1280]) {
    test(`/cv has 0px horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/cv");
      const { scrollWidth, innerWidth } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(scrollWidth, `/cv at ${width}px`).toBeLessThanOrEqual(innerWidth);
    });
  }
});
