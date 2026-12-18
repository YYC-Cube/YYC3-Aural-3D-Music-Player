---
file: yyc3-aural-3d-music-player-架构说明.md
title: YYC³ Aural 3D Music Player 架构说明 — 模块 · 数据流 · 交互
description: YYC³ Aural 3D Music Player 架构说明 — 入口、核心模块、数据流、交互架构与关键实现
author: YYC³ Team <admin@0379.email>
version: v1.0.0
created: 2026-12-18
updated: 2026-12-18
status: stable
tags: [architecture, project, aural]
category: technical
language: zh-CN
audience: developers
complexity: intermediate
project: yyc3-aural-3d-music-player
phase: development
---

# YYC³ Aural 3D Music Player 架构说明 — 模块 · 数据流 · 交互

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

---

## 核心理念

**五高架构**：高可用 | 高性能 | 高安全 | 高扩展 | 高智能
**五标体系**：标准化 | 规范化 | 自动化 | 可视化 | 智能化
**五化转型**：流程化 | 数字化 | 生态化 | 工具化 | 服务化
**五维评估**：时间维 | 空间维 | 属性维 | 事件维 | 关联维

---

## 一、技术栈总览

| 层 | 技术 | 版本 | 说明 |
| ---- | ---- | ---- | ---- |
| UI 框架 | React | 19 | 函数组件 + Hooks，单页应用 |
| 构建工具 | Vite | 8 | dev/preview/build，含 Figma Make 插件链 |
| 语言 | TypeScript | 5.7 | `strict: true`，`noEmit` 类型门禁 |
| 样式 | Tailwind CSS v4 | 4 | `@tailwindcss/vite` 插件，全局样式在 `src/index.css` |
| 包管理 | pnpm | 10 | `.mise.toml` 固定 Node 22 + pnpm 10 |
| 格式化 | oxfmt | 0.76 | `pnpm format` |

## 二、模块结构

项目为单页应用，全部 UI 逻辑集中在 `src/App.tsx`（约 540 行），按职责划分为：

| 模块 / 符号 | 位置 | 职责 |
| ---- | ---- | ---- |
| `tracks` / `Track` / `isValidTrack` | `src/data/tracks.ts` | 曲目静态数据源与类型守卫（数据与 UI 解耦） |
| `formatTime` | `src/utils/format.ts` | 秒数 → `m:ss` 格式化纯函数 |
| `pickPreferredSource` | `src/utils/audio.ts` | 音频源协商：按 `canPlayType` 能力在 Opus/AAC/MP3 三源中择优（Opus 96k → AAC 128k → MP3 兜底） |
| `extractPalette` | `src/utils/palette.ts` | Canvas 48×48 降采样封面取色，按亮度分 3 桶求均色，失败回退 `fallback` |
| `Icon` | `src/App.tsx` | 内联 SVG 图标集（play/pause/prev/next/volume/mute/device/sliders/more） |
| `Visualizer` | `src/App.tsx` | 12 柱律动条：Web Audio AnalyserNode 频谱驱动（rAF 写 `--bar-level`），失败降级 CSS 脉动动画 |
| `App` | `src/App.tsx` | 根组件：状态中枢、播放控制、3D 轮播手势、ARIA 无障碍、持久化 |
| `src/index.css` | 全局 | Tailwind 入口 + `@layer base` 全局样式 + 主题变量与动画 |
| `vite-plugin-pwa` | `vite.config.ts` | PWA manifest + Service Worker（预缓存排除音频与多端图标） |

## 三、架构可视化

```mermaid
flowchart TD
    subgraph Entry["入口层"]
        HTML["index.html #root"] --> MAIN["main.tsx"] --> CSS["index.css"]
    end

    subgraph AppTS["src/"]
        TRACKS["data/tracks.ts 曲目数据 + 守卫"]
        FMT["utils/format.ts 时间格式化"]
        PALETTE["utils/palette.ts 封面取色"]
        CAROUSEL["3D Carousel 轮播"]
        PLAYER["Player 播放面板"]
        VIZ["Visualizer 频谱律动"]
        BG["Ambient Background 环境光"]
    end

    subgraph Public["public/ 静态资源"]
        AUDIO["audio/*.mp3 × 5"]
        COVERS["covers/*.jpg × 5"]
    end

    HTML --> TRACKS
    TRACKS --> CAROUSEL
    TRACKS --> PALETTE
    TRACKS --> PLAYER
    COVERS --> PALETTE
    COVERS --> CAROUSEL
    AUDIO --> PLAYER
    PALETTE --> BG
    PLAYER --> VIZ
    FMT --> PLAYER
    CAROUSEL --> PLAYER
```

## 四、核心数据流

1. **选曲流**：用户点击轮播卡片 / 拖拽切换 / 键盘 `←` `→` → `changeTrack` / `next` / `previous` 更新 `activeIndex`。
2. **加载流**：`sourceKey` 经 `pickPreferredSource` 在挂载时按浏览器解码能力确定（协商结果整个会话稳定）；`activeIndex` 或 `sourceKey` 变化的 `useEffect` 将 `audio.src` 设为当前曲目对应源、`audio.load()`、复位进度；若 `shouldPlayRef.current` 为真则自动 `play()`。
3. **取色流**：`extractPalette` 加载封面 → Canvas 降采样 → 亮度分桶均色 → 追加进 `backgrounds`（`slice(-2)` 双缓冲）→ CSS 变量 `--color-a/b/c` 驱动环境光渐变，旧背景淡出。
4. **频谱流**：首次用户手势播放时建立 `MediaElementSource → AnalyserNode(fftSize 64) → destination` 链路；`Visualizer` 内 rAF 循环按 12 组求频级均值写入每柱 `--bar-level` CSS 变量；链路建立失败或暂停时回退 CSS 脉动动画。
5. **持久化流**：`trackIndex` / `volume` / `previousVolume` / `boosted` 变化即写入 localStorage `yyc3-aural-player-state`；启动时惰性读取并做范围校验，隐私模式等异常静默降级。
6. **进度流**：`<audio>` 的 `timeupdate` / `durationchange` / `ended` 事件同步 `progress` / `duration` 状态，`ended` 触发 `next` 顺序播放。
7. **音量流**：`setAudioVolume` 同步 `audio.volume` / `audio.muted` 与 UI 状态；静音前记忆 `previousVolume` 用于恢复。

## 五、交互架构

| 交互 | 实现 | 状态 |
| ---- | ---- | ---- |
| 3D 轮播 | `getPosition` 环形偏移（±2），`translate3d` + `rotateY` + 深度缩放 | `activeIndex` |
| 拖拽手势 | Pointer Events + `setPointerCapture`，位移 >48px 触发切曲 | `dragStart` / `dragOffset`（refs + state） |
| 键盘 | `window.keydown`：`←`/`→` 切曲、空格播放暂停（INPUT 聚焦时跳过） | — |
| 进度条 | `<input type=range>`，`--progress` CSS 变量渲染填充 | `progress` / `duration` |
| 音量条 | `<input type=range>`，`--volume` CSS 变量 | `volume` / `previousVolume` |
| 可视化增强 | `tool-eq` 按钮切换 `boosted`，`aria-pressed` 标注 | `boosted` |
| 轻量菜单 | `more` 按钮 + `mini-menu`，操作反馈经 `notice` 1.8s 自动消失 | `menuOpen` / `notice` |

## 六、关键实现要点

1. **无障碍**：轮播卡片 `aria-label`（含 Playing 状态）、`aria-current`；全部图标按钮带 `aria-label`；曲目信息区 `aria-live="polite"`；时间行以 `aria-label` 汇总朗读。
2. **降级策略**：封面加载失败或 Canvas 污染时 `extractPalette` 回退曲目内置 `fallback` 色板；音频 `error` 事件显示 `Audio unavailable` 提示并复位播放态。
3. **循环取色背景**：`backgrounds` 保持最多 2 条，新背景 `opacity 1`、旧背景 `opacity 0`，由 CSS transition 完成渐隐。
4. **公共资源引用**：音频/封面走根路径 `/audio/…`、`/covers/…`，由 Vite `public/` 复制进 `dist/`；构建产物已实测包含全部 5 首 mp3 与 5 张封面。
5. **构建配置**：`vite.config.ts` 的 `base` 由 `FIGMA_PUBLIC_URL` 环境变量控制；Figma Make 插件链（站点配置注入、public 目录同步、错误遮罩回放等）只在 Figma 托管环境生效，本地命令行为与标准 Vite 一致。

---

## 变更历史

| 版本 | 日期 | 变更内容 | 作者 |
| ---- | ---- | -------- | ---- |
| v1.2.0 | 2026-12-18 | 音频三源协商：audio.ts 模块、加载流协商说明 | YYC³ Team |
| v1.1.0 | 2026-12-18 | 同步优化架构：模块抽离（data/utils）、频谱流与持久化流、PWA 接入说明 | YYC³ Team |
| v1.0.0 | 2026-12-18 | 新建架构说明：模块结构、数据流、交互架构与关键实现要点 | YYC³ Team |

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
