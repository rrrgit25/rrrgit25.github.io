// Regenerates public/og.png, the preview shown when a link is shared.
// Run `npm run build && npm run preview` first, then `npm run og` in another terminal.
import { chromium } from '@playwright/test';

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  reducedMotion: 'reduce',
});
await page.goto('http://localhost:4329/');
await page.addStyleTag({
  content: '.site-header, .actions { display: none !important } .hero { height: 630px }',
});
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'public/og.png' });
await browser.close();
