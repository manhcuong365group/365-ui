import { defineConfig } from "@playwright/test"
export default defineConfig({
  testDir: "tests",
  // Keep GPU-heavy scenes and clipboard access isolated on hosted runners.
  workers: process.env.CI ? 1 : 2,
  expect: { timeout: process.env.CI ? 15000 : 5000 },
  use: {
    baseURL: "http://127.0.0.1:5175",
    channel: process.env.CHROME_CHANNEL || "chromium",
    permissions: ["clipboard-read", "clipboard-write"],
  },
  webServer: {
    command: "npm run dev -- --host 127.0.0.1 --port 5175 --strictPort",
    url: "http://127.0.0.1:5175",
  },
})
