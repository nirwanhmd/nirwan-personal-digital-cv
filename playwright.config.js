import { defineConfig } from '@playwright/test'
import process from 'node:process'

const chrome = process.env.PORTFOLIO_CHROME_PATH

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  timeout: 50_000,
  reporter: 'list',
  projects: [
    { name: 'public', testMatch: 'portfolio.spec.js' },
    { name: 'cms', testMatch: 'cms.spec.js', dependencies: ['public'] },
  ],
  use: {
    baseURL: 'http://127.0.0.1:5181',
    ...(chrome ? { launchOptions: { executablePath: chrome } } : {}),
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'node tests/serve-fixture.js',
    url: 'http://127.0.0.1:5181/',
    timeout: 45_000,
    reuseExistingServer: false,
  },
})
