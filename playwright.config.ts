/// <reference types="node" />
import { defineConfig, devices } from '@playwright/test';

const isHeadless = process.env.HEADLESS !== 'false';
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...(isHeadless ? {} : devices['Desktop Chrome']), // Apply 'Desktop Chrome' only in headed mode
        viewport: null, // Enables full-screen behavior
        headless: isHeadless, // Ensures correct mode
        launchOptions: {
          args: [
            '--disable-renderer-backgrounding',
            ...(isHeadless
              ? ['--window-size=1920,1080', '--force-device-scale-factor=0.9']
              : ['--force-device-scale-factor=0.8'])
          ]
        },
      },
    },
  ],
});