/**
 * YYC³ · 言启象限
 * Copyright (c) 2026 YanYuCloudCube™（YYC³）. All rights reserved.
 * tracks.test.ts | 曲目数据完整性与类型守卫单测
 */
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { isValidTrack, tracks } from "@/data/tracks";

const projectRoot = resolve(__dirname, "../..");
const publicDir = resolve(projectRoot, "public");

describe("tracks 数据完整性", () => {
  it("曲目非空且全部通过类型守卫", () => {
    expect(tracks.length).toBeGreaterThan(0);
    for (const track of tracks) {
      expect(isValidTrack(track)).toBe(true);
    }
  });

  it("类型守卫拒绝非法记录", () => {
    expect(isValidTrack(null)).toBe(false);
    expect(isValidTrack({})).toBe(false);
    expect(isValidTrack({ ...tracks[0], colors: ["#111"] })).toBe(false);
    expect(isValidTrack({ ...tracks[0], sources: { ...tracks[0].sources, mp3: "http://x" } })).toBe(
      false,
    );
    expect(isValidTrack({ ...tracks[0], sources: undefined })).toBe(false);
  });

  it("三源音频路径与 public/audio 实际资源一一对应（防 404 回归）", () => {
    for (const track of tracks) {
      for (const [key, path] of Object.entries(track.sources)) {
        expect(path.startsWith("/audio/")).toBe(true);
        expect(existsSync(resolve(publicDir, path.slice(1)))).toBe(true);
        expect(
          key === "opus"
            ? path.endsWith(".opus")
            : key === "aac"
              ? path.endsWith(".m4a")
              : path.endsWith(".mp3"),
        ).toBe(true);
      }
    }
  });

  it("封面路径与 public/covers 实际资源一一对应（防 404 回归）", () => {
    for (const track of tracks) {
      expect(track.cover.startsWith("/covers/")).toBe(true);
      expect(existsSync(resolve(publicDir, track.cover.slice(1)))).toBe(true);
    }
  });
});
