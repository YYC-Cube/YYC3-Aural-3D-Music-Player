/**
 * YYC³ · 言启象限
 * Copyright (c) 2026 YanYuCloudCube™（YYC³）. All rights reserved.
 * audio.ts | 音频源协商：按浏览器解码能力在 Opus / AAC / MP3 三源中择优
 */
import type { TrackSourceKey } from "@/data/tracks";

type CanPlayProbe = {
  canPlayType(type: string): string;
};

const OPUS_PROBE_TYPES = ['audio/ogg; codecs="opus"', "audio/opus"];
const AAC_PROBE_TYPES = ["audio/mp4", "audio/aac"];

/** 优先级：Opus 96k → AAC 128k → MP3 兜底；probe 为任意暴露 canPlayType 的 Audio 元素 */
export function pickPreferredSource(probe: CanPlayProbe): TrackSourceKey {
  const supports = (types: string[]) => types.some((type) => probe.canPlayType(type) !== "");
  if (supports(OPUS_PROBE_TYPES)) return "opus";
  if (supports(AAC_PROBE_TYPES)) return "aac";
  return "mp3";
}
