import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: 'tests',
  workers: 1,
  timeout: 45000,
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3000',
    channel: process.env.CHROME_CHANNEL,
    viewport: { width: 1440, height: 900 },
    launchOptions: { args: ['--enable-unsafe-swiftshader'] },
  },
})
