/**
 * YYC³ · 言启象限
 * Copyright (c) 2026 YanYuCloudCube™（YYC³）. All rights reserved.
 * tracks.ts | 曲目数据源与类型守卫
 */

export type TrackSourceKey = "opus" | "aac" | "mp3";

export type Track = {
  title: string;
  artist: string;
  album: string;
  cover: string;
  /** 三源音频路径：Opus 96k（优先）→ AAC 128k（次选）→ MP3（兜底），运行时按浏览器能力择优 */
  sources: Record<TrackSourceKey, string>;
  colors: [string, string, string];
};

export const tracks: Track[] = [
  {
    title: "不必完美",
    artist: "沫言",
    album: "Aural Collection",
    cover: "/covers/cover-1.jpg",
    sources: {
      opus: "/audio/沫言 - 不必完美.opus",
      aac: "/audio/沫言 - 不必完美.m4a",
      mp3: "/audio/沫言 - 不必完美.mp3",
    },
    colors: ["#9a261b", "#321111", "#100809"],
  },
  {
    title: "昨日的酒",
    artist: "沫言",
    album: "Aural Collection",
    cover: "/covers/cover-2.jpg",
    sources: {
      opus: "/audio/沫言 - 昨日的酒.opus",
      aac: "/audio/沫言 - 昨日的酒.m4a",
      mp3: "/audio/沫言 - 昨日的酒.mp3",
    },
    colors: ["#27839b", "#123f58", "#07131d"],
  },
  {
    title: "永远宝贝",
    artist: "沫言",
    album: "Aural Collection",
    cover: "/covers/cover-3.jpg",
    sources: {
      opus: "/audio/沫言 - 永远宝贝.opus",
      aac: "/audio/沫言 - 永远宝贝.m4a",
      mp3: "/audio/沫言 - 永远宝贝.mp3",
    },
    colors: ["#d6b88f", "#264b95", "#0c142b"],
  },
  {
    title: "男人的难",
    artist: "沫言",
    album: "Aural Collection",
    cover: "/covers/cover-4.jpg",
    sources: {
      opus: "/audio/沫言 - 男人的难.opus",
      aac: "/audio/沫言 - 男人的难.m4a",
      mp3: "/audio/沫言 - 男人的难.mp3",
    },
    colors: ["#c07b2d", "#433019", "#110d09"],
  },
  {
    title: "为何如此疲惫",
    artist: "沫言",
    album: "Aural Collection",
    cover: "/covers/cover-5.jpg",
    sources: {
      opus: "/audio/沫言 - 为何如此疲惫.opus",
      aac: "/audio/沫言 - 为何如此疲惫.m4a",
      mp3: "/audio/沫言 - 为何如此疲惫.mp3",
    },
    colors: ["#7b4da2", "#35265f", "#0b0b22"],
  },
];

const isColor = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === "string" && value.length > 0;

const isSourceMap = (value: unknown): value is Record<TrackSourceKey, string> => {
  if (typeof value !== "object" || value === null) return false;
  const sources = value as Record<string, unknown>;
  return (["opus", "aac", "mp3"] as const).every(
    (key) => typeof sources[key] === "string" && (sources[key] as string).startsWith("/audio/"),
  );
};

/** 类型守卫：校验未知值是否为合法 Track 记录（供测试与运行时防御使用） */
export function isValidTrack(value: unknown): value is Track {
  if (typeof value !== "object" || value === null) return false;
  const track = value as Record<string, unknown>;
  return (
    isNonEmptyString(track.title) &&
    isNonEmptyString(track.artist) &&
    isNonEmptyString(track.album) &&
    isNonEmptyString(track.cover) &&
    isSourceMap(track.sources) &&
    Array.isArray(track.colors) &&
    track.colors.length === 3 &&
    track.colors.every(isColor)
  );
}
