const path = require('node:path');
const dotenv = require('dotenv');
const { defineConfig, devices } = require('@playwright/test');

dotenv.config({
  path: path.resolve(__dirname, '.env')
});

const timeoutMs = Number(process.env.PW_TIMEOUT_MS || 30000);

module.exports = defineConfig({
  testDir: './tests',
  timeout: Number.isFinite(timeoutMs) && timeoutMs > 0 ? timeoutMs : 30000,
  fullyParallel: false,
  workers: 1,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'artifacts/html-report', open: 'never' }]
  ],
  use: {
    baseURL: process.env.PW_BASE_URL || 'https://localhost:7224',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    ignoreHTTPSErrors: true
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    }
  ]
});
