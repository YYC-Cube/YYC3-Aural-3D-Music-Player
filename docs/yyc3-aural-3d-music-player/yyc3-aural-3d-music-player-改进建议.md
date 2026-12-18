---
file: yyc3-aural-3d-music-player-改进建议.md
title: YYC³ Aural 3D Music Player 改进建议 — 分优先级优化路线
description: YYC³ Aural 3D Music Player 改进建议 — P1/P2/P3 分优先级可落地优化项与预期收益
author: YYC³ Team <admin@0379.email>
version: v1.0.0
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

| 编号 | 建议 | 落地方式 | 预期收益 |
| ---- | ---- | ---- | ---- |
| P1-A | 键盘事件 `useEffect`（`src/App.tsx` 无依赖数组）显式声明依赖或以 ref 持有回调 | 修复 `src/App.tsx:282-295`；`togglePlayback`/`next`/`previous` 均为 `useCallback` 稳定引用，直接加入依赖数组即可 | 消除每次渲染的监听器重装，符合 React exhaustive-deps |
| P1-B | 推送后核验首次远程 CI 运行 | GitHub Actions 页确认 `ci.yml` 绿标；失败则按 [审查报告](./yyc3-aural-3d-music-player-审查报告.md) §四 排查链处理 | 质量门禁真正上线，徽章数据生效 |

## 二、P2（中优先级：质量与可维护性）

| 编号 | 建议 | 落地方式 | 预期收益 |
| ---- | ---- | ---- | ---- |
| P2-A | 引入 Vitest 单测：`formatTime`、`extractPalette` 降采样/回退逻辑、曲目数据完整性（路径存在性断言） | `pnpm add -D vitest`，新增 `src/__tests__/`；CI 追加 `pnpm test` 步骤 | 核心纯函数回归保障，防止资源路径类缺陷复发 |
| P2-B | 曲目数据抽离为 `src/data/tracks.ts` 并加类型守卫 | 纯重构，无行为变化 | 数据与 UI 解耦，便于后台化/远端化 |
| P2-C | 引入 Playwright 冒烟测试：页面加载、播放按钮点击、切曲 | CI 可选跑 headed/smoke | 端到端交互回归保障 |
| P2-D | ESLint（`typescript-eslint` + `react-hooks` 规则集）接入 CI | `pnpm add -D eslint eslint-plugin-react-hooks` | 静态拦截 hook 依赖等隐患 |

## 三、P3（低优先级：体验与工程增强）

| 编号 | 建议 | 落地方式 | 预期收益 |
| ---- | ---- | ---- | ---- |
| P3-A | 播放列表持久化（localStorage 记忆上次曲目/音量） | 新增小模块，挂载时恢复 | 用户体验延续性 |
| P3-B | `Web Audio API` 接入真实频谱驱动可视化 | 替换 `Visualizer` 的静态 bars 为 AnalyserNode 数据 | 律动条与真实音频同步 |
| P3-C | PWA 支持（manifest + service worker） | `vite-plugin-pwa` | 离线可听、可安装 |
| P3-D | 资源体积治理：`public/audio` mp3 与 README 顶图（624K/824K）体积较大 | 音频转码 AAC/Opus 双源、PNG 可转 WebP；`public/yyc3-icons` 若无多端打包需求可评估瘦身 | 首屏与仓库体积下降 |
| P3-E | 发布自动化：tag → `pnpm build` → GitHub Pages / CloudBase 静态托管 | 新增 `release.yml` | 发版流程自动化 |

## 四、执行原则

每项改进独立成 PR，遵循《YYC³ 团队通用-开发指南》质量门禁（`pnpm typecheck` 零错误 + `pnpm build` 通过，引入测试后加 `pnpm test` 全绿），小步合入，不与无关重构混合。

---

## 变更历史

| 版本 | 日期 | 变更内容 | 作者 |
| ---- | ---- | -------- | ---- |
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
