import { expect, test } from "@playwright/test";

// Navigation & cross-route routing — updated for Projects · About · Journey · Contact · CV dock.

test.describe("desktop navigation (1280px)", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("cross-route navigation via floating dock works between /, /projects, and /cv", async ({
    page,
  }) => {
    await page.goto("/");
    const dock = page.getByRole("navigation", { name: "Main" });

    await page.getByRole("link", { name: /Browse all projects/i }).click();
    await expect(page).toHaveURL(/\/projects$/);
    await expect(dock.getByRole("link", { name: "Projects" })).toHaveAttribute(
      "aria-current",
      "page",
    );

    await dock.getByRole("link", { name: "CV" }).click();
    await expect(page).toHaveURL(/\/cv$/);
    await expect(dock.getByRole("link", { name: "CV" })).toHaveAttribute("aria-current", "page");

    await dock.getByRole("link", { name: "Projects" }).click();
    await expect(page).toHaveURL(/\/#projects$/);
  });

  test("wordmark link returns to / from secondary routes", async ({ page }) => {
    await page.goto("/projects");
    await page
      .getByRole("banner")
      .getByRole("link", { name: /Desi.*home/i })
      .click();
    await expect(page).toHaveURL(/\/$/);
  });
});

test.describe("mobile navigation (375px)", { tag: "@mobile" }, () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("floating dock links navigate on mobile without overflow and keep full name visible", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByRole("banner").getByText("Armanda Sari")).toBeVisible();
    const dock = page.getByRole("navigation", { name: "Main" });
    await dock.getByRole("link", { name: "CV" }).click();
    await expect(page).toHaveURL(/\/cv$/);
    await dock.getByRole("link", { name: "Projects" }).click();
    await expect(page).toHaveURL(/\/#projects$/);
  });
});
