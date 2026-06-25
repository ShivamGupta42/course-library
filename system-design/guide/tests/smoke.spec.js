import { test, expect } from '@playwright/test';
import { course } from '../js/manifest.js';

test('course renders modules, labs, quiz, and progress', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1.home-title')).toHaveText(course.title);
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeVisible();
  await expect(page.getByRole('progressbar', { name: 'Course completion progress' })).toBeVisible();
  await expect(page.getByText(course.bigQuestion)).toBeVisible();
  await expect(page.locator('[data-course-map] .map-track')).toHaveCount(3);
  await expect(page.locator('[data-visual-guide] .visual-card')).toHaveCount(3);
  await expect(page.locator('[data-visual-guide]')).toContainText('Visual Models');

  const firstInput = page.getByTestId('first-lab-input').first();
  await expect(page.getByTestId('lab-card').first()).toContainText('Scenario:');
  await expect(page.getByTestId('lab-card').first()).toContainText('Try This');
  await expect(page.getByTestId('lab-card').first()).toContainText('Reflect');
  await expect(page.getByTestId('lab-card').first()).toContainText('Read the Result');
  await expect(page.getByTestId('lab-card').first()).toContainText('Simple metaphor');
  await firstInput.fill('-999999');
  await page.getByTestId('lab-card').first().getByRole('button', { name: 'Calculate' }).click();
  await expect(page.getByTestId('first-lab-output').first()).toContainText('Enter a valid');
  await expect(firstInput).toHaveAttribute('aria-invalid', 'true');

  await firstInput.fill('1');
  await page.getByTestId('lab-card').first().getByRole('button', { name: 'Calculate' }).click();
  await expect(page.getByTestId('first-lab-output').first()).not.toContainText('Enter a valid');

  const firstCard = page.getByTestId('module-card').first();
  await expect(firstCard).toBeVisible();
  await firstCard.click();
  await expect(page.locator('[data-module-content] h1')).toBeVisible();
  await expect(page.locator('[data-module-content]')).toBeFocused();
  await expect(page.locator('[data-module-content]')).toContainText('How to reason about this');
  await expect(page.locator('[data-lesson-diagram]')).toContainText('Picture the idea');
  await expect(page.locator('[data-lesson-diagram] img')).toBeVisible();
  await expect(page.locator('[data-real-world-anchor]')).toContainText('Where this shows up');
  await expect(page.locator('[data-real-world-anchor] [data-campus]')).toBeVisible();

  await page.locator('[data-testid="quiz"] input[type="radio"]').first().check();
  await page.getByRole('button', { name: 'Check answers' }).click();
  await expect(page.locator('.quiz-feedback').first()).toContainText('Correct');

  await page.getByRole('button', { name: 'Mark complete' }).click();
  await expect(page.getByRole('button', { name: 'Module complete' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-progress-text]')).toContainText('1/25 modules complete');
});

test('track tabs are keyboard accessible', async ({ page }) => {
  await page.goto('/');
  const firstTab = page.getByRole('tab').first();
  await firstTab.focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab').nth(1)).toBeFocused();
  await expect(page.getByRole('tab').nth(1)).toHaveAttribute('aria-selected', 'true');
});


test('mobile jump links remain available', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 780 });
  await page.goto('/');
  await expect(page.getByRole('navigation', { name: 'Sections' }).getByRole('link', { name: 'Labs' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Toggle course outline' })).toBeVisible();
});


async function expectLessonDiagramPlacement(page, label) {
  await page.waitForSelector('[data-lesson-diagram] img');
  await page.waitForFunction(() => {
    const img = document.querySelector('[data-lesson-diagram] img');
    return img && img.complete && img.naturalWidth > 0 && img.naturalHeight > 0;
  });

  const issues = await page.evaluate(() => {
    const section = document.querySelector('[data-lesson-diagram]');
    const img = section && section.querySelector('img');
    const figure = section && section.querySelector('.diagram-art');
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
    if (sectionRect.left < -1 || sectionRect.right > viewportWidth + 1) result.push('section outside viewport');
    if (imgRect.width < 80 || imgRect.height < 40) result.push('image too small');
    if (imgRect.left < sectionRect.left - 1 || imgRect.right > sectionRect.right + 1) result.push('image outside section');
    if (imgRect.left < figureRect.left - 1 || imgRect.right > figureRect.right + 1) result.push('image outside figure');
    const children = Array.from(section.children)
      .map((el) => ({ tag: el.tagName, className: typeof el.className === 'string' ? el.className : '', rect: rect(el) }))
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

test('lesson diagrams stay placed correctly on desktop and mobile', async ({ page }) => {
  const modules = course.tracks.flatMap((track) => track.modules);
  const viewports = [
    { name: 'desktop', size: { width: 1366, height: 900 } },
    { name: 'mobile', size: { width: 390, height: 844 } }
  ];

  for (const viewport of viewports) {
    await page.setViewportSize(viewport.size);
    for (const module of modules) {
      await page.goto(`/?module=${module.id}`);
      await expectLessonDiagramPlacement(page, `${viewport.name} ${module.id}`);
    }
  }
});
