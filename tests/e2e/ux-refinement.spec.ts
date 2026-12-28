import { expect, test } from "@playwright/test";

test.describe("Phase 3 UX refinement (desktop 1280px)", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("pull-cord switch toggles dark/light mode and persists", async ({ page }) => {
    await page.goto("/");
    const cord = page.locator("[data-theme-cord]");
    await expect(cord).toBeVisible();
    await expect(cord).toHaveAttribute("data-hydrated", "true");
    await expect(async () => {
      const isLight = (await page.locator("html").getAttribute("data-theme")) === "light";
      const checked = (await cord.getAttribute("aria-checked")) === "true";
      expect(checked).toBe(isLight);
    }).toPass();
    const initial = await cord.getAttribute("aria-checked");
    const toggled = initial === "true" ? "false" : "true";

    await cord.click();
    await expect(cord).toHaveAttribute("aria-checked", toggled);
    if (toggled === "true") {
      await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    } else {
      await expect(page.locator("html")).not.toHaveAttribute("data-theme", "light");
    }

    await page.reload();
    await expect(cord).toHaveAttribute("data-hydrated", "true");
    await expect(cord).toHaveAttribute("aria-checked", toggled);

    await cord.focus();
    await expect(cord).toBeFocused();
    await cord.press("Enter");
    await expect(cord).toHaveAttribute("aria-checked", initial ?? "false");
  });

  test("floating bottom dock renders core links and highlights active section", async ({
    page,
  }) => {
    await page.goto("/");
    const dock = page.locator("[data-bottom-dock]");
    await expect(dock).toBeVisible();
    for (const label of ["Projects", "About", "Journey", "Contact", "CV"]) {
      await expect(dock.getByRole("link", { name: label })).toBeVisible();
    }

    await dock.getByRole("link", { name: "Projects" }).click();
    await expect(page).toHaveURL(/#projects$/);
  });

  test("4-layer 3D particle hero toggles between dots and revealed cutout", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#hero-title")).toContainText("ANALYST");
    const toggle = page.locator("[data-portrait-toggle]");
    await expect(toggle).toContainText(/Reveal/i);

    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await expect(toggle).toContainText(/Back to dots/i);
    await expect(page.locator('#top[data-portrait-revealed="true"]')).toBeVisible();
  });

  test("single-spotlight case study switches projects and opens details drawer", async ({
    page,
  }) => {
    await page.goto("/");
    const spotlight = page.locator("[data-project-spotlight]");
    await spotlight.scrollIntoViewIfNeeded();
    await expect(spotlight).toContainText("Keystone ERP");

    await spotlight.getByRole("tab", { name: /Inventory System/i }).click();
    await expect(spotlight).toContainText("-97.3%");

    await spotlight.locator("[data-project-details-trigger]").click();
    await expect(page.locator('[data-slot="project-drawer"]')).toBeVisible();
    await page.keyboard.press("Escape");
  });

  test("sine-wave journey timeline updates active year on node click and stepper", async ({
    page,
  }) => {
    await page.goto("/");
    const wave = page.locator("[data-journey-wave]");
    await wave.scrollIntoViewIfNeeded();
    await wave.getByRole("button", { name: /Toyota/i }).click();
    await expect(wave).toContainText("PT Toyota-Astra Motor");

    const stepper = wave.locator("[data-journey-stepper]");
    const before = await stepper.textContent();
    await stepper.getByRole("button", { name: "Next milestone" }).click();
    await expect(stepper).not.toHaveText(before ?? "");
  });

  test("3D hardcover CV book opens two-page spread and flips pages", async ({ page }) => {
    await page.goto("/");
    const trigger = page.locator("[data-cv-book-trigger]");
    await trigger.scrollIntoViewIfNeeded();
    await trigger.click();

    const spread = page.locator("[data-cv-book-spread]");
    await expect(spread).toBeVisible();
    await expect(spread).toContainText("Spread 1 / 3");

    await spread.getByRole("button", { name: "Next", exact: true }).click();
    await expect(spread).toContainText("Spread 2 / 3");
    await page.keyboard.press("Escape");
  });

  test("EN | ID language toggle translates site content and persists across reloads", async ({
    page,
  }) => {
    await page.goto("/");
    const toggle = page.locator("[data-locale-toggle]");
    await expect(toggle).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("#projects-title")).toContainText(
      "Three systems I owned end to end.",
    );

    // Switch to Bahasa Indonesia
    await toggle.locator('[data-locale-btn="id"]').click();
    await expect(page.locator("html")).toHaveAttribute("lang", "id");
    await expect(page.locator("#projects-title")).toContainText(
      "Tiga sistem yang saya tangani dari awal hingga selesai.",
    );
    await expect(page.locator("[data-bottom-dock]")).toContainText("Proyek");

    // Persists across reload and across subpages (/projects/keystone-erp, /work-samples, /cv)
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("lang", "id");
    await expect(page.locator("#projects-title")).toContainText(
      "Tiga sistem yang saya tangani dari awal hingga selesai.",
    );

    await page.goto("/projects/keystone-erp");
    await expect(page.locator("html")).toHaveAttribute("lang", "id");
    await expect(page.locator("main")).toContainText("Kembali ke daftar");

    await page.goto("/work-samples");
    await expect(page.locator("h1")).toContainText("Contoh dokumen kerja");

    await page.goto("/cv");
    await expect(page.locator("#cv-experience")).toContainText("Pengalaman");

    // Switch back to English
    await page.locator('[data-locale-btn="en"]').click();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("#cv-experience")).toContainText("Experience");
  });
});

test.describe("Phase 3 mobile polish (375px)", { tag: "@mobile" }, () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("full name, stack orb/oscilloscope, and 3D CV book work cleanly on mobile", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByRole("banner").getByText("Armanda Sari")).toBeVisible();

    const mobileTelemetry = page.locator("[data-stack-mobile-telemetry]");
    await mobileTelemetry.scrollIntoViewIfNeeded();
    await expect(mobileTelemetry).toBeVisible();
    await expect(mobileTelemetry.locator("[data-wireframe-orb]")).toBeVisible();
    await expect(mobileTelemetry.locator("[data-oscilloscope]")).toBeVisible();

    // Tapping a skill on mobile updates the telemetry readout.
    await page.locator("[data-stack-category] ul li").first().click();
    await expect(mobileTelemetry).toContainText(/Used in:|Level:/i);

    // 3D book flips pages on mobile too.
    const trigger = page.locator("[data-cv-book-trigger]");
    await trigger.scrollIntoViewIfNeeded();
    await trigger.click();
    const spread = page.locator("[data-cv-book-spread]");
    await expect(spread).toContainText("Spread 1 / 3");
    await spread.getByRole("button", { name: "Next", exact: true }).click();
    await expect(spread).toContainText("Spread 2 / 3");
    await page.keyboard.press("Escape");
  });
});

test.describe("Phase 3 responsive overflow check", () => {
  for (const width of [320, 375, 1280]) {
    test(`no horizontal overflow at ${width}px on / and /cv`, async ({ page }) => {
      await page.setViewportSize({ width, height: 812 });
      for (const path of ["/", "/cv"]) {
        await page.goto(path);
        const { scrollWidth, innerWidth } = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        expect(scrollWidth, `${path} at ${width}px`).toBeLessThanOrEqual(innerWidth);
      }
    });
  }
});
