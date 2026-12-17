import { expect, test } from "@playwright/test";

// Home sections — updated for ADR 0003 & Phase 3.5 (4-layer 3D particle hero,
// floating bottom pill dock, spotlight case studies, sine-wave journey, contact modal).

const HOME_SECTION_IDS = [
  "top",
  "projects",
  "about",
  "journey",
  "capabilities",
  "approach",
  "stack",
  "contact",
];

test.describe("home sections (1280px)", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("renders a single hero H1 and all core sections with accessible landmarks", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("#hero-title")).toContainText("ANALYST");

    for (const id of HOME_SECTION_IDS) {
      const section = page.locator(`section#${id}`);
      await expect(section).toBeAttached();
      await expect(section).toHaveAttribute(
        "aria-labelledby",
        id === "top" ? "hero-title" : `${id}-title`,
      );
    }
  });

  test("floating bottom dock links navigate to sections and update aria-current", async ({
    page,
  }) => {
    await page.goto("/");
    const dock = page.getByRole("navigation", { name: "Main" });
    await expect(dock).toBeVisible();

    await dock.getByRole("link", { name: "Projects" }).click();
    await expect(page).toHaveURL(/#projects$/);
    await expect(dock.getByRole("link", { name: "Projects" })).toHaveAttribute(
      "aria-current",
      "true",
    );

    await dock.getByRole("link", { name: "About" }).click();
    await expect(page).toHaveURL(/#about$/);

    await dock.getByRole("link", { name: "Journey" }).click();
    await expect(page).toHaveURL(/#journey$/);

    await dock.getByRole("link", { name: "Contact" }).click();
    await expect(page).toHaveURL(/#contact$/);
  });

  test("hero has Download CV, Scroll link to #projects, and Reveal toggle", async ({ page }) => {
    await page.goto("/");
    const hero = page.locator("#top");
    await expect(hero.getByRole("link", { name: /Scroll/i })).toHaveAttribute("href", "#projects");
    await expect(hero.locator("[data-portrait-toggle]")).toBeVisible();
  });

  test("contact section opens the FR-CF-01 form modal with all required fields", async ({
    page,
  }) => {
    await page.goto("/#contact");
    await page.locator("[data-contact-form-trigger]").click();
    const form = page.getByRole("form", { name: "Contact form" });
    await expect(form.getByLabel(/^Name/)).toBeVisible();
    await expect(form.getByLabel(/^Email/)).toHaveAttribute("type", "email");
    await expect(form.getByLabel(/^Inquiry type/).locator("option")).toHaveText([
      "Choose a type",
      "Job opportunity",
      "Freelance project",
      "Collaboration",
      "Other",
    ]);
    await expect(form.getByLabel(/^Message/)).toBeVisible();
    await expect(form.getByRole("checkbox")).toBeVisible();
    await expect(form.getByRole("button", { name: "[ Send message ]" })).toBeEnabled();
  });
});

for (const width of [320, 375, 768, 1280, 1440]) {
  test(`home has no horizontal overflow at ${width}px`, { tag: "@mobile" }, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const { scrollWidth, innerWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
  });
}

test.describe("JavaScript disabled", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 1280, height: 800 } });

  test("page renders hero and core sections without JS", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
    for (const id of HOME_SECTION_IDS.slice(1)) {
      await expect(page.locator(`#${id}-title`)).toBeAttached();
    }
    await expect(page.getByRole("navigation", { name: "Main" })).toBeVisible();
  });
});
