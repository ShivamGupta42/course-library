const { test, expect } = require("@playwright/test");

test("home, routing, labs, quiz, and progress work", async ({ page }) => {
  const errors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto("/");
  await expect(page).toHaveTitle(/Information Theory/);
  await expect(page.getByRole("heading", { name: /Learn information theory/ })).toBeVisible();
  await expect(page.getByRole("link", { name: "Start Module 0" })).toBeVisible();
  await expect(page.locator("#home-course-map .map-track")).toHaveCount(3);
  await expect(page.locator("[data-visual-guide] .visual-card")).toHaveCount(3);
  await expect(page.locator("[data-visual-guide]")).toContainText("Visual Models");

  await page.getByRole("tab", { name: /Beginner/ }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: /Intermediate/ })).toHaveAttribute("aria-selected", "true");

  await page.goto("/#/00-orientation");
  await expect(page.getByRole("heading", { name: "Orientation & Mathematical Setup" })).toBeVisible();
  await expect(page.locator(".lesson-diagram")).toContainText("Picture the idea");
  await expect(page.locator(".lesson-diagram [data-example]")).toBeVisible();
  await expect(page.locator(".lesson-diagram [data-metaphor]")).toBeVisible();
  await expect(page.locator(".lesson-diagram img")).toBeVisible();
  await expect(page.locator("[data-real-world-anchor]")).toContainText("Where this shows up");
  await expect(page.locator("[data-real-world-anchor] [data-campus]")).toBeVisible();
  await expect(page.locator("[data-real-world-anchor] [data-boundary]")).toBeVisible();
  await expect(page.locator(".entropy-lab")).toContainText("Scenario:");
  await expect(page.locator(".entropy-lab")).toContainText("Try This");
  await expect(page.locator(".entropy-lab")).toContainText("Read the Result");
  await expect(page.locator(".entropy-lab .metric-value").first()).toHaveText("2.0000");

  await page.locator(".entropy-lab textarea").fill("0.9, 0.1");
  await expect(page.locator(".entropy-lab .metric-value").first()).toHaveText("0.4690");

  await page.locator(".entropy-lab textarea").fill("");
  await expect(page.locator(".entropy-lab")).toContainText("Enter at least two positive weights or probabilities.");

  await page.getByRole("button", { name: /How many bits are needed/ }).click();
  await expect(page.locator(".quiz-feedback").first()).toContainText("Correct.");

  await page.getByRole("button", { name: "Mark module complete" }).click();
  await expect(page.getByRole("button", { name: "Module complete" })).toBeVisible();
  await page.reload();
  await expect(page.locator("#progress-count")).toHaveText("1 / 25");

  await expect(errors).toEqual([]);
});

test("channel and Huffman labs validate invalid input", async ({ page }) => {
  await page.goto("/#/04-source-coding");
  await expect(page.getByRole("heading", { name: "Source Coding and Compression" })).toBeVisible();
  await page.locator(".huffman-lab textarea").fill("A:10");
  await expect(page.locator(".huffman-lab")).toContainText("Enter at least two lines");

  await page.goto("/#/05-channels-capacity");
  await expect(page.getByLabel("Exact p value")).toBeVisible();
  await page.getByLabel("Exact p value").fill("0.5");
  await expect(page.locator(".channel-lab .metric").filter({ hasText: "Capacity" }).locator(".metric-value")).toHaveText("0.0000");
});

async function expectLessonDiagramPlacement(page, label) {
  await page.waitForSelector("[data-lesson-diagram] img");
  await page.waitForFunction(() => {
    const img = document.querySelector("[data-lesson-diagram] img");
    return img && img.complete && img.naturalWidth > 0 && img.naturalHeight > 0;
  });

  const issues = await page.evaluate(() => {
    const section = document.querySelector("[data-lesson-diagram]");
    const img = section && section.querySelector("img");
    const figure = section && section.querySelector(".diagram-art");
    const viewportWidth = document.documentElement.clientWidth;
    const scrollWidth = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
    const rect = (el) => {
      const r = el.getBoundingClientRect();
      return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height };
    };
    const intersects = (a, b) => {
      const x = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
      const y = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
      return x > 2 && y > 2;
    };
    const result = [];
    const sectionRect = rect(section);
    const imgRect = rect(img);
    const figureRect = rect(figure);
    if (scrollWidth > viewportWidth + 2) result.push(`horizontal overflow ${scrollWidth}>${viewportWidth}`);
    if (sectionRect.left < -1 || sectionRect.right > viewportWidth + 1) result.push("section outside viewport");
    if (imgRect.width < 80 || imgRect.height < 40) result.push("image too small");
    if (imgRect.left < sectionRect.left - 1 || imgRect.right > sectionRect.right + 1) result.push("image outside section");
    if (imgRect.left < figureRect.left - 1 || imgRect.right > figureRect.right + 1) result.push("image outside figure");
    const children = Array.from(section.children)
      .map((el) => ({ tag: el.tagName, className: typeof el.className === "string" ? el.className : "", rect: rect(el) }))
      .filter((item) => item.rect.width > 1 && item.rect.height > 1);
    for (let i = 0; i < children.length; i++) {
      for (let j = i + 1; j < children.length; j++) {
        if (intersects(children[i].rect, children[j].rect)) {
          result.push(`overlap ${children[i].tag}.${children[i].className} with ${children[j].tag}.${children[j].className}`);
        }
      }
    }
    return result;
  });

  expect(issues, label).toEqual([]);
}

test("lesson diagrams stay placed correctly on desktop and mobile", async ({ page }) => {
  await page.goto("/");
  await page.waitForFunction(() => Array.isArray(window.GUIDE_MANIFEST) && window.GUIDE_MANIFEST.length === 25);
  const moduleIds = await page.evaluate(() => window.GUIDE_MANIFEST.map((module) => module.id));
  const viewports = [
    { name: "desktop", size: { width: 1366, height: 900 } },
    { name: "mobile", size: { width: 390, height: 844 } },
  ];

  for (const viewport of viewports) {
    await page.setViewportSize(viewport.size);
    for (const moduleId of moduleIds) {
      await page.goto(`/#/${moduleId}`);
      await expectLessonDiagramPlacement(page, `${viewport.name} ${moduleId}`);
    }
  }
});
