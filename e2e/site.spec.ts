import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("locale routing", () => {
  test("redirects / to the browser language", async ({ browser }) => {
    const pt = await browser.newContext({ locale: "pt-PT" });
    const page = await pt.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(/\/pt$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-PT");
    await pt.close();
  });

  test("unknown pages show the localised 404", async ({ page }) => {
    const res = await page.goto("/pt/nope");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("perdeu-se");
  });
});

test.describe("home page", () => {
  test("renders every section and the SEO metadata", async ({ page }) => {
    await page.goto("/en");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Interfaces");
    for (const id of ["about", "learning", "journey", "stack", "work", "contact"]) {
      await expect(page.locator(`section#${id}`)).toBeAttached();
    }
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/en$/);
    await expect(page.locator('link[rel="alternate"][hreflang="pt-PT"]')).toHaveAttribute("href", /\/pt$/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /opengraph-image/);
    const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? "{}");
    expect(ld["@type"]).toBe("Person");
  });

  test("switches language from the nav", async ({ page }) => {
    await page.goto("/en");
    await page.getByRole("link", { name: /Ler em português/ }).click();
    await expect(page).toHaveURL(/\/pt$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("feitas para lançar");
  });

  test("has no serious accessibility violations", async ({ page }) => {
    for (const path of ["/en", "/pt", "/en/cv"]) {
      await page.goto(path);
      // Reveal animations finish instantly with reduced motion, so contrast is checked on final colours.
      await page.emulateMedia({ reducedMotion: "reduce" });
      const results = await new AxeBuilder({ page }).analyze();
      const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(serious, `${path}: ${serious.map((v) => `${v.id} (${v.nodes.length})`).join(", ")}`).toEqual([]);
    }
  });
});

test.describe("learning section", () => {
  const learningPages = [
    {
      path: "/en",
      completedTitle: "Recently completed",
      completedStatus: "Completed · Dec 2026",
      skillsLabel: "Skills",
      firstSkill: "AI agent-assisted development with Claude Code",
      lastSkill: "Git and Docker workflows",
    },
    {
      path: "/pt",
      completedTitle: "Concluídos recentemente",
      completedStatus: "Concluído · 12/2026",
      skillsLabel: "Competências",
      firstSkill: "Desenvolvimento assistido por agentes de IA com Claude Code",
      lastSkill: "Fluxos de trabalho com Git e Docker",
    },
  ];

  for (const learningPage of learningPages) {
    test(`shows the course in progress and the completed AI Coder skills on ${learningPage.path}`, async ({ page }) => {
      await page.goto(learningPage.path);
      const learningSection = page.locator("section#learning");
      await expect(learningSection).toContainText("Generative AI for NodeJs: OpenAI, LangChain - TypeScript");
      await expect(learningSection).not.toContainText("AI Code:");
      await expect(learningSection.getByText("Node.js", { exact: true })).toBeVisible();
      await expect(learningSection.getByText("Hugging Face", { exact: true })).toBeVisible();
      await expect(learningSection.getByRole("heading", { name: learningPage.completedTitle })).toBeVisible();
      const aiCoderItem = learningSection
        .getByRole("listitem")
        .filter({ hasText: "AI Coder: Complete Claude Code & Coding Agents Course" });
      await expect(aiCoderItem).toContainText(learningPage.completedStatus);
      const skillItems = aiCoderItem.getByRole("list", { name: learningPage.skillsLabel }).getByRole("listitem");
      await expect(skillItems).toHaveCount(7);
      await expect(skillItems.first()).toHaveText(learningPage.firstSkill);
      await expect(skillItems.last()).toHaveText(learningPage.lastSkill);
    });
  }

  test("the CV lists only the course in progress", async ({ page }) => {
    await page.goto("/en/cv");
    await expect(page.getByText("Generative AI for NodeJs: OpenAI, LangChain - TypeScript")).toBeVisible();
    await expect(page.getByText("AI Coder: Complete Claude Code & Coding Agents Course")).toHaveCount(0);
  });
});

test.describe("work section", () => {
  const prosaCards = [
    {
      path: "/en",
      status: "In progress",
      imageAlt: 'Prosa sign-in screen: app logo, email and password fields and a "Sign in" button.',
    },
    {
      path: "/pt",
      status: "Em curso",
      imageAlt: 'Ecrã de início de sessão do Prosa: logótipo da app, campos de email e palavra-passe e botão "Entrar".',
    },
  ];

  for (const { path, status, imageAlt } of prosaCards) {
    test(`${path} shows Prosa first with a loaded screenshot (FR-001, FR-002)`, async ({ page }) => {
      await page.goto(path);
      const firstProjectCard = page.locator("section#work li").first();
      await expect(firstProjectCard.getByRole("heading", { level: 3 })).toHaveText("Prosa");
      await expect(firstProjectCard.getByText(status)).toBeVisible();
      await expect(firstProjectCard.getByText("Case study coming soon")).toHaveCount(0);
      await expect(firstProjectCard.getByText("Caso de estudo em breve")).toHaveCount(0);

      const screenshot = firstProjectCard.getByRole("img", { name: imageAlt });
      await screenshot.scrollIntoViewIfNeeded();
      await expect(screenshot).toBeVisible();
      await expect.poll(() => screenshot.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);

      const hasHorizontalScroll = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(hasHorizontalScroll).toBe(false);
    });
  }
});

test.describe("desktop only", () => {
  test.skip(({ isMobile }) => isMobile, "keyboard shortcut and palette trigger are desktop features");

  test("⌘K palette jumps to a section", async ({ page }) => {
    await page.goto("/en");
    await page.keyboard.press("ControlOrMeta+k");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await page.keyboard.type("stack");
    await page.keyboard.press("Enter");
    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/#stack$/);
  });
});

test.describe("mobile only", () => {
  test.skip(({ isMobile }) => !isMobile, "the burger menu only exists on small screens");

  test("menu opens, navigates and closes", async ({ page }) => {
    await page.goto("/en");
    await page.getByRole("button", { name: "Open menu" }).click();
    const nav = page.getByRole("navigation", { name: "Primary" });
    await nav.getByRole("link", { name: /Journey/ }).click();
    await expect(page).toHaveURL(/#journey$/);
    await expect(page.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "false");
  });
});

test("CV page is printable and data-driven", async ({ page }) => {
  await page.goto("/pt/cv");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Vital Camilo da Silva Junior");
  await expect(page.getByRole("button", { name: "Imprimir / Guardar como PDF" })).toBeVisible();
  await expect(page.getByText("Java", { exact: true })).toHaveCount(0);
});

test("Open Graph images are PNGs", async ({ request }) => {
  for (const lang of ["en", "pt"]) {
    const res = await request.get(`/${lang}/opengraph-image`);
    expect(res.ok()).toBe(true);
    expect(res.headers()["content-type"]).toContain("image/png");
  }
});

test("sitemap and robots are served", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/pt/cv");
  expect(sitemap).not.toContain("/work/prosa");
  expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap:");
});
