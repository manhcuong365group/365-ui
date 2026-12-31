import { defineConfig } from "@playwright/test"
const goc = "http://127.0.0.1:5175"
const cua365 = "http://127.0.0.1:" + (process.env.CONG || 3651)
export default defineConfig({
  testDir: "tests",
  // Keep GPU-heavy scenes and clipboard access isolated on hosted runners.
  workers: process.env.CI ? 1 : 2,
  expect: { timeout: process.env.CI ? 15000 : 5000 },
  use: {
    channel: process.env.CHROME_CHANNEL || "chromium",
    // Đặt CHROME_PATH để dùng Chromium có sẵn trên máy thay vì tải bản mới.
    launchOptions: { executablePath: process.env.CHROME_PATH },
    permissions: ["clipboard-read", "clipboard-write"],
  },
  projects: [
    {
      // Bộ test của Fragma: chỉ 195 mẫu gốc, giao diện tiếng Anh như bản gốc.
      name: "fragma",
      testIgnore: ["365.spec.ts", "web.spec.ts", "trang.spec.ts", "y-tuong.spec.ts", "mau-that.spec.ts"],
      use: {
        baseURL: goc,
        storageState: {
          cookies: [],
          origins: [{ origin: goc, localStorage: [{ name: "fragma.lang", value: '"en"' }] }],
        },
      },
    },
    {
      name: "365",
      fullyParallel: true,
      testMatch: ["365.spec.ts", "web.spec.ts", "trang.spec.ts", "y-tuong.spec.ts", "mau-that.spec.ts"],
      use: { baseURL: cua365 },
    },
  ],
  webServer: [
    {
      command: "npm run dev -- --port 5175",
      url: goc,
      env: { VITE_CHI_FRAGMA: "1" },
    },
    // Chạy trên bản đã build (npm run build trước). Đang mở sẵn ở cổng 3651 thì dùng luôn.
    { command: "npm run preview", url: cua365, reuseExistingServer: true },
  ],
})
