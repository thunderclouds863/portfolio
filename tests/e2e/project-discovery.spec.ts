import { expect, test } from "@playwright/test";

test.describe("Featured Project Discovery System", () => {
  test("homepage leads directly with Featured Projects and links cleanly to case studies", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    const projects = page.locator("#projects");
    await expect(projects).toBeVisible();
    const firstLink = projects.locator('a[href^="/projects/"]').first();
    const href = await firstLink.getAttribute("href");
    expect(href).toBeTruthy();

    await firstLink.scrollIntoViewIfNeeded();
    await Promise.all([page.waitForURL(new RegExp(`${href}$`)), firstLink.click()]);
    await expect(page.locator("article h1")).toBeVisible();
  });

  test("no false NEW badges or nav indicators appear when no project has a recent publishedAt", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");
    await expect(page.locator("[data-projects-new-indicator]")).toHaveCount(0);

    await page.goto("/projects");
    await expect(page.locator("[data-new-badge]")).toHaveCount(0);
    await expect(page.locator("[data-projects-new-indicator]")).toHaveCount(0);
  });
});
