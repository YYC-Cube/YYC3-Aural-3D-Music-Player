<div align="center">

# YYC³ Aural · 3D Music Player

![YYC³ Family](public/yyc3-family.png)

**_YYC³_**（YanYuCloudCube™ · 注册商标）
_言启象限 | 语枢未来_
**_Words Initiate Quadrants, Language Serves as Core for Future_**
_万象归元于云枢 | 深栈智启新纪元_
**_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

![License](https://img.shields.io/badge/License-MIT-8A2BE2?style=flat-square&logo=opensourceinitiatives&logoColor=white)
![CI](https://github.com/YYC-Cube/YYC3-Aural-3D-Music-Player/actions/workflows/ci.yml/badge.svg?style=flat-square)
![Version](https://img.shields.io/badge/Version-v1.2.0-3C2BD9?style=flat-square&logo=semver&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-10-F69220?style=flat-square&logo=pnpm&logoColor=white)
![Docs](https://img.shields.io/badge/Docs-标规对齐-2EA043?style=flat-square&logo=gitbook&logoColor=white)
![Tests](https://img.shields.io/badge/Tests-8%20unit%20%2B%202%20e2e-2EA043?style=flat-square&logo=vitest&logoColor=white)
![Lint](https://img.shields.io/badge/Lint-ESLint%2010-4B32C3?style=flat-square&logo=eslint&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-Ready-5A0FC8?style=flat-square&logo=pwa&logoColor=white)
![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-2EA043?style=flat-square&logo=github&logoColor=white)
![Code of Conduct](https://img.shields.io/badge/Code_of_Conduct-v2.1-8A2BE2?style=flat-square)
![Security Policy](https://img.shields.io/badge/Security_Policy-Report-2EA043?style=flat-square)

[快速开始](#-快速开始) · [架构总览](#-架构总览) · [开发者文档](#-开发者文档导航) · [贡献指南](CONTRIBUTING.md) · [安全政策](SECURITY.md)

[![中文](https://img.shields.io/badge/中文-中文-8A2BE2?style=flat-square)](#-中文) [![English](https://img.shields.io/badge/English-English-3C2BD9?style=flat-square)](#-english)
[![Coverage](https://img.shields.io/badge/coverage-53%25-yellow)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

</div>

---

## 🀄 中文

### 项目简介

**YYC³ Aural · 3D Music Player** 是 YYC³（YanYuCloudCube™）旗下的沉浸式音乐播放器：以 3D 专辑封面轮播为核心交互，配合封面取色的环境光背景、实时可视化律动与完整播放器控制（播放/暂停/上下曲/进度/音量/静音/拖拽切换/键盘操作）。项目遵循《YYC³ 团队通用-标规文档》构建，采用 React 19 + Vite 8 + TypeScript 5.7 + Tailwind CSS 4 技术栈。

![YYC³ Dong Music](public/yyc3-dong-music.png)

### 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

### ✨ 核心特性

- **3D 专辑轮播**：透视 + 旋转 + 深度缩放的封面流，支持指针拖拽滑动切换
- **封面取色环境光**：Canvas 提取专辑主色，双缓冲渐变背景平滑过渡
- **真实频谱可视化**：Web Audio AnalyserNode 驱动 12 柱律动条，失败自动降级 CSS 动画
- **完整播放控制**：播放/暂停、上一首/下一首（3 秒内回退重播）、进度拖拽、音量与静音记忆
- **音频三源协商**：Opus 96k / AAC 128k / MP3 兜底，运行时按浏览器能力仅下载最优单源（传输体积约降 30%）
- **播放状态持久化**：localStorage 记忆曲目/音量/增强态（含隐私模式降级）
- **PWA 就绪**：可安装、应用外壳离线可用（vite-plugin-pwa，音频不入预缓存）
- **无障碍与键盘**：全部控件带 ARIA 标签，`←`/`→` 切曲、空格播放/暂停
- **响应式设计**：桌面、平板、移动端统一适配

### 🚀 快速开始

```bash
# 1. 克隆仓库
git clone https://github.com/YYC-Cube/YYC3-Aural-3D-Music-Player.git
cd YYC3-Aural-3D-Music-Player

# 2. 安装依赖（Node 22 + pnpm 10，推荐使用 mise）
pnpm install

# 3. 启动开发服务器（默认端口 8443）
pnpm dev

# 4. 质量门禁
pnpm lint        # ESLint 零错误
pnpm typecheck   # tsc --noEmit 零错误
pnpm test        # Vitest 单测全绿
pnpm build       # 生产构建（含 PWA 产物）
pnpm e2e         # Playwright 冒烟（自动拉起 dev server）

# 5. 预览生产构建
pnpm preview
```

### 🏗️ 架构总览

```mermaid
flowchart LR
    subgraph Entry["入口层"]
        HTML["index.html<br/>#root 挂载点"]
        MAIN["src/main.tsx<br/>React 入口"]
        CSS["src/index.css<br/>Tailwind v4 · 主题变量"]
    end

    subgraph AppLayer["应用层"]
        DATA["src/data/tracks.ts<br/>曲目数据 + isValidTrack 守卫"]
        FMT["src/utils/format.ts<br/>时间格式化"]
        PALETTE["src/utils/palette.ts<br/>Canvas 封面取色"]
        CAROUSEL["3D Album Carousel<br/>轮播 + 拖拽手势"]
        PLAYER["Player 控制面板<br/>播放/进度/音量"]
        VIZ["Visualizer<br/>AnalyserNode 频谱驱动"]
        BG["Ambient Background<br/>双缓冲环境光"]
    end

    subgraph Assets["静态资源 · public/"]
        AUDIO["audio/*.mp3<br/>音频资源"]
        COVERS["covers/*.jpg<br/>专辑封面"]
        ICONS["yyc3-icons/<br/>多端应用图标"]
        BRAND["yyc3-family.png<br/>yyc3-dong-music.png"]
    end

    HTML --> MAIN --> CSS
    MAIN --> DATA --> CAROUSEL
    DATA --> PALETTE --> BG
    DATA --> PLAYER --> VIZ
    FMT --> PLAYER
    CAROUSEL --> PLAYER
    AUDIO --> PLAYER
    COVERS --> CAROUSEL
    COVERS --> PALETTE
```

```mermaid
flowchart TD
    subgraph PlayFlow["播放数据流"]
        A["用户操作<br/>点击/拖拽/键盘"] --> B["changeTrack / togglePlayback"]
        B --> C["activeIndex 状态更新"]
        C --> D["audio.src 加载曲目"]
        D --> E["HTMLAudioElement 事件<br/>timeupdate / ended / error"]
        E --> F["progress / playing 状态同步 UI"]
        C --> G["extractPalette 封面取色"]
        G --> H["backgrounds 双缓冲切换环境光"]
    end
```

### 📁 目录结构

```text
YYC3-Aural-3D-Music-Player/
├── index.html                  # Vite HTML 外壳（#root）
├── package.json                # 依赖与脚本（dev/build/typecheck/format）
├── tsconfig.json               # TypeScript 严格模式配置
├── vite.config.ts              # Vite 8 配置（React + Tailwind v4 + Figma 插件）
├── .mise.toml                  # 工具链版本（Node 22 / pnpm 10）
├── .github/workflows/ci.yml    # CI：安装 → 类型检查 → 构建
├── public/
│   ├── audio/                  # 音频资源（沫言曲目 × 5：Opus + AAC + MP3 三源）
│   ├── covers/                 # 专辑封面 × 5
│   ├── yyc3-icons/             # 全端图标（favicon / web / iOS / Android / macOS / Windows / tvOS / watchOS）
│   ├── yyc3-family.png         # README 顶图（1800×450）
│   └── yyc3-dong-music.png     # 音乐项目 README 中图（1804×452）
├── src/
│   ├── main.tsx                # React 入口，挂载 App
│   ├── App.tsx                 # 主组件：曲目数据 + 3D 轮播 + 播放器
│   ├── index.css               # Tailwind v4 入口 + 全局样式与主题
│   └── vite-env.d.ts
└── docs/
    ├── YYC3-团队通用-标规文档/   # 团队强制标准（命名/标头标尾/文档闭环）
    ├── YYC3-团队通用-开发指南/   # 开发者落地指南
    ├── yyc3-aural-3d-music-player/  # 本项目专属开发者文档
    └── logs/                   # 会话与同步日志
```

### 📚 开发者文档导航

| 序号 | 文档 | 说明 |
| ---- | ---- | ---- |
| 00 | [文档索引](docs/yyc3-aural-3d-music-player/README.md) | 本项目专属文档目录索引 |
| 01 | [架构说明](docs/yyc3-aural-3d-music-player/yyc3-aural-3d-music-player-架构说明.md) | 模块结构、数据流、交互架构 |
| 02 | [快速开始](docs/yyc3-aural-3d-music-player/yyc3-aural-3d-music-player-快速开始.md) | 环境搭建、命令速查、调试 |
| 03 | [测试报告](docs/yyc3-aural-3d-music-player/yyc3-aural-3d-music-player-测试报告.md) | 构建/类型检查实测结果 |
| 04 | [审查报告](docs/yyc3-aural-3d-music-player/yyc3-aural-3d-music-player-审查报告.md) | 问题清单与修复记录 |
| 05 | [改进建议](docs/yyc3-aural-3d-music-player/yyc3-aural-3d-music-player-改进建议.md) | 分优先级后续优化项 |
| 06 | [部署运维](docs/yyc3-aural-3d-music-player/yyc3-aural-3d-music-player-部署运维.md) | 构建、CI、部署与监控 |

团队规范：[YYC³ 团队通用-标规文档](docs/YYC3-团队通用-标规文档/README.md) · [YYC³ 团队通用-开发指南](docs/YYC3-团队通用-开发指南/README.md)

### 🤝 参与贡献

欢迎提交 Issue 与 Pull Request。贡献前请阅读：

- [贡献指南](CONTRIBUTING.md)（CONTRIBUTING）
- [行为准则](CODE_OF_CONDUCT.md)（Code of Conduct）
- [安全政策](SECURITY.md)（Security Policy）

### 📄 许可证

本项目基于 [MIT License](LICENSE) 开源。
© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a>

---

## 🇬🇧 English

### Overview

**YYC³ Aural · 3D Music Player** is an immersive music player by YYC³ (YanYuCloudCube™). It features a 3D album-cover carousel as the core interaction, artwork-extracted ambient backgrounds, a real-time visualizer, and a complete player (play/pause, prev/next, seek, volume, mute, drag-to-switch, and keyboard control). The project is built with React 19 + Vite 8 + TypeScript 5.7 + Tailwind CSS 4 and follows the YYC³ team standards.

### Quick Start

```bash
git clone https://github.com/YYC-Cube/YYC3-Aural-3D-Music-Player.git
cd YYC3-Aural-3D-Music-Player
pnpm install      # Node 22 + pnpm 10
pnpm dev          # dev server on port 8443
pnpm lint         # ESLint
pnpm typecheck    # zero-error gate
pnpm test         # Vitest unit tests
pnpm build        # production build (PWA artifacts included)
pnpm e2e          # Playwright smoke tests
```

### Key Features

- **3D album carousel** with perspective, rotation, depth scaling, and pointer-drag switching
- **Artwork palette extraction** driving smoothly cross-fading ambient backgrounds
- **Real-spectrum visualizer**: a Web Audio AnalyserNode drives 12 bars, with CSS-animation fallback
- **Full playback control**: play/pause, prev/next with 3-second rewind, seek, volume with mute memory
- **State persistence**: localStorage remembers track/volume/boost (with private-mode degradation)
- **PWA ready**: installable, offline app shell (vite-plugin-pwa, audio excluded from precache)
- **Accessibility**: ARIA labels on all controls; `←`/`→` for track switching, `Space` for play/pause
- **Responsive** across desktop, tablet, and mobile

### Documentation

Project docs live under `docs/yyc3-aural-3d-music-player/` (architecture, quick start, test report, review report, improvement suggestions, deployment). Team standards: [docs/YYC3-团队通用-标规文档](docs/YYC3-团队通用-标规文档/README.md).

### Contributing & License

Please read [CONTRIBUTING.md](CONTRIBUTING.md), the [Code of Conduct](CODE_OF_CONDUCT.md), and the [Security Policy](SECURITY.md) before contributing. Released under the [MIT License](LICENSE).

---

## 变更历史

| 版本 | 日期 | 变更内容 | 作者 |
| ---- | ---- | -------- | ---- |
| v1.2.0 | 2026-12-18 | 音频三源协商（Opus/AAC/MP3）、版本徽章更新 | YYC³ Team |
| v1.1.0 | 2026-12-18 | 执行优化建议：频谱可视化、状态持久化、PWA、Vitest/ESLint/Playwright 门禁、发布自动化；徽章与特性同步更新 | YYC³ Team || v1.0.0 | 2026-12-18 | 建立双语 README：顶图与中图、徽章体系、Mermaid 架构可视化、文档导航、社区健康文件入口 | YYC³ Team |

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>

## 文档

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-aural-3d-music-player/README.md) · [架构说明](./docs/yyc3-aural-3d-music-player/yyc3-aural-3d-music-player-架构说明.md) · [快速开始](./docs/yyc3-aural-3d-music-player/yyc3-aural-3d-music-player-快速开始.md) · [部署运维](./docs/yyc3-aural-3d-music-player/yyc3-aural-3d-music-player-部署运维.md)

