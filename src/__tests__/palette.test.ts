/**
 * YYC³ · 言启象限
 * Copyright (c) 2026 YanYuCloudCube™（YYC³）. All rights reserved.
 * palette.test.ts | extractPalette 降级路径单测
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import { extractPalette } from "@/utils/palette";

const fallback = ["#9a261b", "#321111", "#100809"];

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("extractPalette 降级路径", () => {
  it("图片加载失败时回退 fallback 色板", async () => {
    class FailingImage {
      onerror: (() => void) | null = null;
      onload: (() => void) | null = null;
      crossOrigin = "";
      set src(_value: string) {
        queueMicrotask(() => this.onerror?.());
      }
    }
    vi.stubGlobal("Image", FailingImage as unknown as typeof Image);
    await expect(extractPalette("/covers/missing.jpg", fallback)).resolves.toEqual(fallback);
  });

  it("无 Image 实现时回退 fallback 色板", async () => {
    vi.stubGlobal("Image", undefined);
    await expect(extractPalette("/covers/cover-1.jpg", fallback)).rejects.toThrow();
  });
});
