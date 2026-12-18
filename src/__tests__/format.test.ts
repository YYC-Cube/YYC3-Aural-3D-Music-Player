/**
 * YYC³ · 言启象限
 * Copyright (c) 2026 YanYuCloudCube™（YYC³）. All rights reserved.
 * format.test.ts | formatTime 纯函数单测
 */
import { describe, expect, it } from "vitest";
import { formatTime } from "@/utils/format";

describe("formatTime", () => {
  it("格式化秒数为 m:ss", () => {
    expect(formatTime(0)).toBe("0:00");
    expect(formatTime(59)).toBe("0:59");
    expect(formatTime(61)).toBe("1:01");
    expect(formatTime(754.87)).toBe("12:34");
  });

  it("非有限值回退 0:00", () => {
    expect(formatTime(Number.NaN)).toBe("0:00");
    expect(formatTime(Number.POSITIVE_INFINITY)).toBe("0:00");
  });
});
