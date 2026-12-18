---
file: yyc3-aural-3d-music-player-部署运维.md
title: YYC³ Aural 3D Music Player 部署运维 — 构建 · CI/CD · 托管 · 监控
description: YYC³ Aural 3D Music Player 部署运维 — 构建流程、CI/CD 流水线、静态托管方案与监控告警建议
author: YYC³ Team <admin@0379.email>
version: v1.0.0
created: 2026-12-18
updated: 2026-12-18
status: stable
tags: [deployment, cicd, project, aural]
category: guide
language: zh-CN
audience: developers,devops
complexity: intermediate
project: yyc3-aural-3d-music-player
phase: deployment
---

# YYC³ Aural 3D Music Player 部署运维 — 构建 · CI/CD · 托管 · 监控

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

## 一、构建流程

```bash
pnpm install --frozen-lockfile   # 依赖安装（锁文件一致性）
pnpm lint                        # ESLint 零错误（门禁）
pnpm typecheck                   # TypeScript 严格模式零错误（门禁）
pnpm test                        # Vitest 单测全绿（门禁）
pnpm build                       # 生产构建 → dist/（含 PWA 产物）
pnpm e2e                         # Playwright 冒烟（CI 独立 job）
pnpm preview                     # 本地验证生产构建
```

产物结构：`dist/index.html` + `dist/assets/*`（JS ~202KB / CSS ~16KB）+ `public/` 全量复制（`audio/`、`covers/`、`yyc3-icons/`、品牌图）。`base` 路径受 `FIGMA_PUBLIC_URL` 环境变量影响：非 Figma 托管环境部署时**不设置**该变量，`base` 保持 `/`。

## 二、CI/CD 流水线

当前 CI（`.github/workflows/ci.yml`）：

| 阶段 | 步骤 | 说明 |
| ---- | ---- | ---- |
| 触发 | push / pull_request → main | 分支保护建议开启"必须 CI 通过" |
| 环境 | actions/checkout@v4 → pnpm 10.34.3 → Node 22（pnpm 缓存） | 与 `.mise.toml` 版本一致 |
| quality | `pnpm install --frozen-lockfile` → `pnpm lint` → `pnpm typecheck` → `pnpm test` → `pnpm build` → upload-artifact 上传 `dist/`（保留 7 天） | 任一失败阻塞合并 |
| e2e | `playwright install --with-deps chromium` → `pnpm e2e`（webServer 自动拉起 dev server）；失败上传 playwright-report | 端到端冒烟门禁 |

发布 CI（`.github/workflows/release.yml`，推送 `v*` 标签触发）：质量门禁（lint/typecheck/test/build）→ 打包 `dist/` 为 zip → 创建 GitHub Release 并附产物与自动 Release Notes。

安全基线：工作流不引用 issue/PR title/body 等不可信输入，无命令注入面。

## 三、托管方案

| 方案 | 适用场景 | 要点 |
| ---- | ---- | ---- |
| GitHub Pages | 默认推荐，零成本 | Actions 追加 deploy job；注意 `base` 需设为仓库名路径或使用自定义域名 |
| CloudBase 静态托管 | 国内访问 | `dist/` 上传至静态托管，开启 CDN 与 gzip/brotli |
| Vercel / Netlify | 海外快速 | 框架自动识别 Vite，`build: pnpm build`，`output: dist` |

资源提示：`dist/audio` 含 5 首 mp3（较大），托管端建议开启 HTTP/2 与缓存（`assets/*` 带 hash 可 `immutable`；`audio/`、`covers/` 建议 `max-age=31536000`）。

## 四、发布流程（建议）

1. 合入 `main` 且 CI 绿标
2. `git tag vX.Y.Z && git push origin vX.Y.Z`
3. `release.yml` 自动执行门禁、打包 `dist/` 并创建 GitHub Release（含自动 Release Notes）
4. 更新 README 徽章 Version 字段与各文档 front matter `version`

## 五、监控与告警建议

| 维度 | 建议 |
| ---- | ---- |
| 可用性 | UptimeRobot / CloudBase 监控对 `index.html` 与任一 `/audio/*.mp3` 做 HTTP 探测 |
| 前端错误 | 接入轻量 RUM（如 Sentry）捕获播放失败、取色异常等运行时错误 |
| 依赖安全 | GitHub Dependabot alerts 开启；`pnpm audit` 可纳入 CI 可选步骤 |
| CI 健康 | Actions 失败邮件/Slack 通知；徽章即状态面板 |

---

## 变更历史

| 版本 | 日期 | 变更内容 | 作者 |
| ---- | ---- | -------- | ---- |
| v1.1.0 | 2026-12-18 | CI 扩展为 lint/typecheck/test/build + e2e 双 job；新增 release.yml 发布流水线说明 | YYC³ Team |
| v1.0.0 | 2026-12-18 | 新建部署运维：构建流程、CI/CD 流水线、托管方案、发布流程与监控建议 | YYC³ Team |

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
