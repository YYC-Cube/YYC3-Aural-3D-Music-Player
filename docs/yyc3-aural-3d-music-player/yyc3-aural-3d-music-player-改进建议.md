---
file: yyc3-aural-3d-music-player-改进建议.md
title: YYC³ Aural 3D Music Player 改进建议 — 分优先级优化路线
description: YYC³ Aural 3D Music Player 改进建议 — P1/P2/P3 分优先级可落地优化项、执行状态与预期收益
author: YYC³ Team <admin@0379.email>
version: v1.1.0
created: 2026-12-18
updated: 2026-12-18
status: stable
tags: [roadmap, project, improvement, aural]
category: project
language: zh-CN
audience: developers
complexity: intermediate
project: yyc3-aural-3d-music-player
phase: planning
---

# YYC³ Aural 3D Music Player 改进建议 — 分优先级优化路线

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

## 一、P1（高优先级：影响功能与质量基线）

| 编号 | 建议 | 落地方式 | 预期收益 | 状态 |
| ---- | ---- | ---- | ---- | ---- |
| P1-A | 键盘事件 `useEffect` 显式声明依赖或以 ref 持有回调 | 已修复：effect 移至 `togglePlayback` 声明之后，依赖 `[next, previous, togglePlayback]`（`src/App.tsx`）；另按 react-hooks v7 规则将拖拽态由 ref 改为 `dragActive` state | 消除每次渲染的监听器重装，`pnpm lint` 零错误 | ✅ 已执行 |
| P1-B | 推送后核验首次远程 CI 运行 | GitHub Actions 确认 `ci.yml` 绿标 | 质量门禁真正上线，徽章数据生效 | ✅ 已执行（首轮 CI 绿标） |

## 二、P2（中优先级：质量与可维护性）

| 编号 | 建议 | 落地方式 | 预期收益 | 状态 |
| ---- | ---- | ---- | ---- | ---- |
| P2-A | 引入 Vitest 单测 | 已执行：Vitest 5 + 3 个测试文件 8 用例（`formatTime`、`extractPalette` 降级、`isValidTrack` 守卫、音频/封面资源路径防 404 回归）；CI 新增 `pnpm test` 步骤 | 核心纯函数与资源路径回归保障 | ✅ 已执行（8/8 通过） |
| P2-B | 曲目数据抽离 | 已执行：`src/data/tracks.ts`（`Track` 类型 + `isValidTrack` 类型守卫），App 仅消费数据模块 | 数据与 UI 解耦 | ✅ 已执行 |
| P2-C | Playwright 冒烟测试 | 已执行：`e2e/smoke.spec.ts`（加载渲染 + 切曲交互 2 用例），CI 独立 `e2e` job 安装 Chromium 后执行 | 端到端交互回归保障 | ✅ 已执行（本地 2/2 通过） |
| P2-D | ESLint 接入 CI | 已执行：ESLint 10 + typescript-eslint 8 + eslint-plugin-react-hooks 7（flat config），CI 新增 `pnpm lint` 步骤 | 静态拦截 hook 依赖等隐患 | ✅ 已执行（零错误） |

## 三、P3（低优先级：体验与工程增强）

| 编号 | 建议 | 落地方式 | 预期收益 | 状态 |
| ---- | ---- | ---- | ---- | ---- |
| P3-A | 播放状态持久化 | 已执行：localStorage `yyc3-aural-player-state` 记忆曲目索引/音量/静音记忆/增强态，读取带范围校验与隐私模式降级 | 用户体验延续性 | ✅ 已执行 |
| P3-B | Web Audio 真实频谱驱动可视化 | 已执行：首次播放建立 `source → AnalyserNode(fftSize 64) → destination` 链路，rAF 映射 12 柱频级写入 `--bar-level`；链路失败自动降级 CSS 脉动动画 | 律动条与真实音频同步 | ✅ 已执行 |
| P3-C | PWA 支持 | 已执行：`vite-plugin-pwa` 2.0（autoUpdate），manifest 使用 512px 应用图标；预缓存排除 `yyc3-icons/` 与全部音频（实测 15 entries / 2.88MB，audio 0） | 可安装、外壳离线可用 | ✅ 已执行 |
| P3-D | 资源体积治理 | 已执行（音频部分）：ffmpeg 将 5 首曲目转码 Opus 96k + AAC 128k 双源（ffmpeg 8.1.1 实测）；运行时经 `canPlayType` 协商仅下载最优单源（`src/utils/audio.ts`），MP3 保留兜底；PNG 品牌图按任务要求保持原尺寸原格式 | 传输体积约降 30%（Opus 相对 MP3），全源可用 | ✅ 已执行（音频双源；品牌图按规保持原样） |
| P3-E | 发布自动化 | 已执行：`.github/workflows/release.yml`——推送 `v*` 标签触发，门禁（lint/typecheck/test/build）通过后打包 dist 并创建 GitHub Release（含自动 Release Notes） | 发版流程自动化 | ✅ 已执行 |

## 四、执行原则

每项改进独立成 PR，遵循《YYC³ 团队通用-开发指南》质量门禁（`pnpm lint` 零错误 + `pnpm typecheck` 零错误 + `pnpm test` 全绿 + `pnpm build` 通过 + `pnpm e2e` 冒烟通过），小步合入，不与无关重构混合。本次优化按同一仓库连续小步提交执行，门禁全部实测通过。

---

## 变更历史

| 版本 | 日期 | 变更内容 | 作者 |
| ---- | ---- | -------- | ---- |
| v1.2.0 | 2026-12-18 | P3-D 音频双源转码落地（授权后执行）：Opus/AAC 双源 + MP3 兜底 + 运行时协商 | YYC³ Team |
| v1.1.0 | 2026-12-18 | 执行优化：P1-A/B、P2-A/B/C/D、P3-A/B/C/E 全部落地并实测，P3-D 暂缓保留；表格新增状态列 | YYC³ Team |
| v1.0.0 | 2026-12-18 | 新建改进建议：P1–P3 分优先级可落地优化项与执行原则 | YYC³ Team |

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
