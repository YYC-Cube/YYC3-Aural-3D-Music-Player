/**
 * YYC³ · 言启象限
 * Copyright (c) 2026 YanYuCloudCube™（YYC³）. All rights reserved.
 * palette.ts | 封面取色（Canvas 降采样 + 亮度分桶均色）
 */

/** 从图片提取三色色板；加载或取色失败时回退 `fallback` */
export function extractPalette(src: string, fallback: string[]): Promise<string[]> {
  return new Promise<string[]>((resolve) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = 48;
        canvas.height = 48;
        const context = canvas.getContext("2d", { willReadFrequently: true });
        if (!context) return resolve(fallback);
        context.drawImage(image, 0, 0, 48, 48);
        const pixels = context.getImageData(0, 0, 48, 48).data;
        const buckets = Array.from({ length: 3 }, () => [0, 0, 0, 0]);
        for (let i = 0; i < pixels.length; i += 16) {
          const r = pixels[i];
          const g = pixels[i + 1];
          const b = pixels[i + 2];
          const lightness = (Math.max(r, g, b) + Math.min(r, g, b)) / 2;
          const bucket = lightness > 155 ? 0 : lightness > 70 ? 1 : 2;
          buckets[bucket][0] += r;
          buckets[bucket][1] += g;
          buckets[bucket][2] += b;
          buckets[bucket][3] += 1;
        }
        resolve(
          buckets.map((bucket, index) => {
            if (!bucket[3]) return fallback[index];
            const [r, g, b, count] = bucket;
            return `rgb(${Math.round(r / count)}, ${Math.round(g / count)}, ${Math.round(b / count)})`;
          }),
        );
      } catch {
        resolve(fallback);
      }
    };
    image.onerror = () => resolve(fallback);
    image.src = src;
  });
}
