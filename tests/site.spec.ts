import { readdirSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const ids = (dir: string) =>
  readdirSync(`src/content/${dir}`).map((file) => file.replace(/\.md$/, ''));

const pages = [
  '/',
  '/about/',
  '/projects/',
  ...ids('projects').map((id) => `/projects/${id}/`),
  '/writing/',
  ...ids('writing').map((id) => `/writing/${id}/`),
];

for (const path of pages) {
  test.describe(path, () => {
    test('loads with complete metadata and no script errors', async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute(
        'href',
        `https://rrrgit25.github.io${path}`,
      );
      await expect(page.locator('meta[name=description]')).toHaveAttribute('content', /.{20,}/);
      expect(errors).toEqual([]);
    });

    for (const colorScheme of ['light', 'dark'] as const) {
      test(`has no accessibility violations in ${colorScheme} mode`, async ({ page }) => {
        await page.emulateMedia({ colorScheme });
        await page.goto(path);
        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations.map(({ id, nodes }) => [id, nodes[0]?.html])).toEqual([]);
      });
    }

    test('fits a 360px screen', async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 740 });
      await page.goto(path);
      // The body clips overflow, so look for elements that reach past the edge.
      const tooWide = await page.evaluate(() =>
        [...document.querySelectorAll('body *')]
          .filter((el) => !el.closest('pre, svg') && el.getBoundingClientRect().right > 361)
          .map((el) => el.outerHTML.slice(0, 80)),
      );
      expect(tooWide).toEqual([]);
    });

    test('has no broken internal links', async ({ page, request }) => {
      await page.goto(path);
      const hrefs = await page
        .locator('a[href^="/"]')
        .evaluateAll((links) => [...new Set(links.map((link) => link.getAttribute('href')!))]);
      const results = await Promise.all(
        hrefs.map(async (href) => [href, (await request.get(href)).status()]),
      );
      expect(results.filter(([, status]) => status !== 200)).toEqual([]);
    });
  });
}

test('unknown addresses show the not-found page', async ({ page }) => {
  const response = await page.goto('/no-such-page/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
});

test('the feed lists every article', async ({ request }) => {
  const xml = await (await request.get('/rss.xml')).text();
  for (const id of ids('writing')) expect(xml).toContain(`/writing/${id}/`);
});

test('the share button copies the link', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/writing/test-your-course-content/');
  await page.getByRole('button', { name: 'Share this article' }).click();
  await expect(page.getByText('Link copied')).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(page.url());
});

test('a project on the map opens its page', async ({ page }) => {
  await page.goto('/');
  await page.locator('svg.map').getByRole('link', { name: 'Rath GPT' }).locator('text').click();
  await expect(page).toHaveURL('/projects/rath-gpt/');
});
