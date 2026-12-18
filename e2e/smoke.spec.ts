/**
 * YYC³ · 言启象限
 * Copyright (c) 2026 YanYuCloudCube™（YYC³）. All rights reserved.
 * smoke.spec.ts | 端到端冒烟测试：加载渲染 + 切曲交互
 */
import { expect, test } from "@playwright/test";

test("页面加载并渲染 3D 轮播与播放器", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByLabel("Aural music player")).toContainText("AURAL");
  await expect(page.locator(".album-card")).toHaveCount(5);
  await expect(page.getByRole("button", { name: /Playing/ })).toHaveCount(1);
  await expect(page.getByRole("button", { name: "Play", exact: true })).toBeVisible();
});

test("点击下一首切换当前曲目", async ({ page }) => {
  await page.goto("/");
  const title = page.locator(".song-copy strong");
  const before = await title.innerText();
  await page.getByLabel("Next track").click();
  await expect(title).not.toHaveText(before);
});
