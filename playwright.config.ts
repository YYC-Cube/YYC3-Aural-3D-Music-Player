/**
 * YYC³ Playwright Configuration（YanYuCloudCube™ · 注册商标）
 * 言启象限 | 语枢未来
 * ============================================================
 * 冒烟测试：webServer 自动拉起 pnpm dev（8443），本地复用已启服务
 */
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  timeout: 30_000,
  retries: 0,
  use: {
    baseURL: "http://localhost:8443",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "pnpm dev",
    url: "http://localhost:8443",
    reuseExistingServer: true,
    timeout: 60_000,
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
