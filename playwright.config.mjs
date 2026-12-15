import { defineConfig } from '@playwright/test'

// Tests run against the production build (prerendered HTML + hydration),
// which is what visitors actually get.
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  // In CI, failures are also annotated on the pull request.
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: {
    baseURL: 'http://127.0.0.1:4174',
    browserName: 'chromium',
    headless: true,
    launchOptions: process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
  },
  // Builds the app from the committed snapshots and serves dist/ on port 4174; locally an already running server is reused.
  webServer: {
    command: 'npm run build:test && npx vite preview --host 127.0.0.1 --port 4174 --strictPort',
    url: 'http://127.0.0.1:4174',
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
})
