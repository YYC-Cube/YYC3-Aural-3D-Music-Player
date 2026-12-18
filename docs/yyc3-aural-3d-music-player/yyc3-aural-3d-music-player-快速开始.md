---
file: yyc3-aural-3d-music-player-快速开始.md
title: YYC³ Aural 3D Music Player 快速开始 — 环境 · 命令 · 调试
description: YYC³ Aural 3D Music Player 快速开始 — 环境搭建、命令速查、调试方法与常见问题
author: YYC³ Team <admin@0379.email>
version: v1.0.0
created: 2026-12-18
updated: 2026-12-18
status: stable
tags: [quickstart, project, aural]
category: guide
language: zh-CN
audience: developers
complexity: basic
project: yyc3-aural-3d-music-player
phase: development
---

# YYC³ Aural 3D Music Player 快速开始 — 环境 · 命令 · 调试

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

## 一、环境要求

| 项 | 要求 | 安装方式 |
| ---- | ---- | ---- |
| Node.js | 22 | `mise install`（仓库含 `.mise.toml`） |
| pnpm | 10.x | `mise install` 或 `npm install -g pnpm` |
| 操作系统 | macOS / Linux / Windows | 任意可运行 Node 的环境 |

## 二、五分钟上手

```bash
git clone https://github.com/YYC-Cube/YYC3-Aural-3D-Music-Player.git
cd YYC3-Aural-3D-Music-Player
mise install        # 可选：安装 .mise.toml 声明的 Node 22 + pnpm
pnpm install        # 安装依赖
pnpm dev            # 启动开发服务器
```

开发服务器默认监听 `0.0.0.0:8443`（`strictPort: true`），可通过 `PORT` 环境变量覆盖：`PORT=9000 pnpm dev`。浏览器访问 `http://localhost:8443`。

## 三、命令速查

| 命令 | 说明 |
| ---- | ---- |
| `pnpm dev` | 启动 Vite 开发服务器（端口 8443，HMR） |
| `pnpm build` | 生产构建，输出到 `dist/`（含 PWA `sw.js` / `manifest.webmanifest`） |
| `pnpm preview` | 本地预览生产构建 |
| `pnpm typecheck` | `tsc --noEmit` 全量类型检查（质量门禁） |
| `pnpm lint` | ESLint（typescript-eslint + react-hooks）静态检查（质量门禁） |
| `pnpm test` | Vitest 单元测试（质量门禁） |
| `pnpm e2e` | Playwright 冒烟测试（自动拉起 dev server，需先 `playwright install chromium`） |
| `pnpm format` | oxfmt 格式化 |

## 四、调试指南

1. **播放异常**：打开 DevTools → Network，确认 `/audio/…` 与 `/covers/…` 请求返回 200；曲目数据位于 `src/App.tsx` 顶部 `tracks` 常量。
2. **取色异常**：`extractPalette` 失败会静默回退 `colors` 色板；如需排查可在其 `image.onerror` 分支加断点。
3. **样式调试**：全局样式与主题变量集中在 `src/index.css`；Tailwind v4 无独立配置文件，主题定制直接写在 CSS 中。
4. **构建产物**：`pnpm build` 后检查 `dist/`；`dist/audio`、`dist/covers` 应包含全部资源（来自 `public/` 复制）。
5. **别名**：`@` 映射到 `src/`（`vite.config.ts` + `tsconfig.json` 双处配置）。

## 五、常见问题

**Q：`pnpm dev` 报端口占用？**
A：服务器 `strictPort: true` 不会自动换端口。释放 8443（`lsof -i :8443`）或改用 `PORT=xxxx pnpm dev`。

**Q：自动播放被浏览器拦截？**
A：浏览器自动播放策略限制无用户手势的播放。组件已处理：播放失败时提示 "Playback could not start. Tap play to try again."，点击播放按钮即可。

**Q：为什么要有测试框架与门禁脚本？**
A：`pnpm lint` + `pnpm typecheck` + `pnpm test` + `pnpm build` + `pnpm e2e` 五项门禁已在 CI（`.github/workflows/ci.yml`）同步执行，本地结果与远程一致。

**Q：添加新曲目？**
A：将音频放入 `public/audio/`（建议 ffmpeg 转出 `.opus` 96k / `.m4a` 128k / `.mp3` 三源）、封面放入 `public/covers/`，然后在 `src/data/tracks.ts` 的 `tracks` 数组追加一条记录（含 `sources` 三源路径与 `colors` 三色色板）；单测会自动校验新路径与实际资源对应，不匹配即失败。

**Q：为什么 `package.json` 里没有测试框架？**
A：当前版本以 `typecheck + build` 作为质量门禁（CI 同步执行）；单测引入计划见 [改进建议](./yyc3-aural-3d-music-player-改进建议.md) P2 项。

---

## 变更历史

| 版本 | 日期 | 变更内容 | 作者 |
| ---- | ---- | -------- | ---- |
| v1.1.0 | 2026-12-18 | 命令速查补充 lint/test/e2e 门禁；常见问题同步 tracks 数据抽离与五项门禁 | YYC³ Team |
| v1.0.0 | 2026-12-18 | 新建快速开始：环境要求、命令速查、调试指南与常见问题 | YYC³ Team |

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
