import { defineConfig, devices } from '@playwright/test';

const ci = !!process.env.CI;

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: ci,
  retries: ci ? 1 : 0,
  reporter: ci ? [['github'], ['html', { open: 'never' }]] : 'line',
  use: { baseURL: 'http://localhost:4329', trace: 'on-first-retry', actionTimeout: 5_000 },
  // Locally the installed Chrome is used; CI downloads Playwright's Chromium.
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], channel: ci ? undefined : 'chrome' },
    },
  ],
  webServer: {
    command: 'npm run preview',
    url: 'http://localhost:4329',
    reuseExistingServer: !ci,
  },
});
