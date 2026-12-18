/**
 * YYC³ · 言启象限
 * Copyright (c) 2026 YanYuCloudCube™（YYC³）. All rights reserved.
 * audio.test.ts | 音频源协商单测
 */
import { describe, expect, it } from "vitest";
import { pickPreferredSource } from "@/utils/audio";

const probe = (supported: string[]) => ({
  canPlayType: (type: string) => (supported.includes(type) ? "probably" : ""),
});

describe("pickPreferredSource", () => {
  it("支持 Opus 时优先返回 opus", () => {
    expect(pickPreferredSource(probe(['audio/ogg; codecs="opus"'])).valueOf()).toBe("opus");
    expect(pickPreferredSource(probe(["audio/opus", "audio/mp4"])).valueOf()).toBe("opus");
  });

  it("不支持 Opus 但支持 AAC 时返回 aac", () => {
    expect(pickPreferredSource(probe(["audio/mp4"])).valueOf()).toBe("aac");
    expect(pickPreferredSource(probe(["audio/aac"])).valueOf()).toBe("aac");
  });

  it("均不支持时回退 mp3", () => {
    expect(pickPreferredSource(probe([])).valueOf()).toBe("mp3");
    expect(pickPreferredSource(probe(["audio/mpeg"])).valueOf()).toBe("mp3");
  });
});
