import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  retries: 1,
  timeout: 30 * 1000,
  workers: 1,
  outputDir: 'test-results/',

  reporter: [['html', { open: 'never' }], ['list'], ['junit', { outputFile: 'results.xml' }]],
  use: {
    baseURL: 'https://backoffice.gtt-sit.sawasdeepass.com',
    headless: true,
    screenshot: 'on',
    video: 'retain-on-failure',
    trace: 'on',
  },

  projects: [
    { name: 'chromium' },
    { name: 'edge' },
  ],
});
