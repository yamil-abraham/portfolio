import { defineConfig, devices } from '@playwright/test'

const PORT = 3100

// Smoke tests run against a production build with no API keys, so the chat and
// the contact form stay offline and nothing calls Groq or Resend.
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
    // Optional: point at an already installed Chromium instead of `playwright install`.
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined },
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: `npm run start -- -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    env: { GROQ_API_KEY: '', ANTHROPIC_API_KEY: '', RESEND_API_KEY: '', CONTACT_TO_EMAIL: '' },
  },
})
