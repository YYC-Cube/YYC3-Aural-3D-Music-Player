# 变更日志 / Changelog

本项目所有显著变更记录于此文件。格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本遵循 [语义化版本](https://semver.org/lang/zh-CN/)。

**YYC³**（YanYuCloudCube™ · 注册商标）— 言启象限 | 语枢未来

## [Unreleased]

## [1.2.0] - 2026-12-18

### 新增

- **音频三源**：ffmpeg 8.1.1 将 5 首曲目各转码 Opus 96k（`.opus`）与 AAC 128k（`.m4a`），保留元数据；运行时经 `canPlayType` 协商择优（`src/utils/audio.ts`：Opus → AAC → MP3 兜底），传输体积相对 MP3 约降 30%
- **源协商单测**：`pickPreferredSource` 优先级 3 例，资源路径守卫扩展至三源

## [1.1.0] - 2026-12-18

### 新增

- **PWA 支持**：`vite-plugin-pwa`（autoUpdate）manifest + Service Worker，预缓存仅含应用外壳与封面（15 entries / 2.88MB，音频与多端图标排除）
- **单元测试**：Vitest 5，3 个测试文件 8 用例（时间格式化、曲目数据守卫、音频/封面资源路径防 404 回归、封面取色降级）
- **E2E 冒烟**：Playwright（Chromium）2 用例（页面渲染 + 切曲交互），CI 独立 e2e job
- **ESLint**：ESLint 10 + typescript-eslint 8 + eslint-plugin-react-hooks 7（flat config），接入 CI
- **发布自动化**：`release.yml`——`v*` 标签触发，五项门禁通过后打包 `dist/` 并创建 GitHub Release
- **播放状态持久化**：localStorage 记忆曲目索引/音量/静音记忆/增强态（含范围校验与隐私模式降级）
- **CHANGELOG**：本文件

### 变更

- **可视化器**：12 柱律动条改由 Web Audio `AnalyserNode`（fftSize 64）真实频谱驱动（rAF 写入 `--bar-level`），链路失败自动降级 CSS 脉动动画
- **曲目数据抽离**：`src/data/tracks.ts`（含 `isValidTrack` 类型守卫）；`formatTime`/`extractPalette` 抽离至 `src/utils/`
- **CI 扩展**：主流水线为 lint → typecheck → test → build，另加 Playwright 冒烟 job；actions 升级至最新大版本（checkout v7 / setup-node v7 / upload-artifact v7 / pnpm-action-setup v6 / gh-release v3）
- **oxfmt 配置**：新增 `.oxfmtrc.json` 限定格式化范围为代码文件，不再触碰 Markdown 文档与静态资源

### 修复

- **键盘快捷键 effect**：显式依赖数组并移至回调声明之后；拖拽态由渲染期 ref 读取改为 `dragActive` state（react-hooks v7 规则零错误）

## [1.0.0] - 2026-12-18

### 新增

- 沉浸式 3D 专辑轮播播放器：封面取色环境光、实时可视化、完整播放控制、键盘与无障碍支持
- 双语 README（顶图 `public/yyc3-family.png` 原尺寸、中图 `public/yyc3-dong-music.png`、徽章体系、Mermaid 架构可视化）
- MIT LICENSE、行为准则、贡献指南、安全政策
- 项目专属开发者文档（架构/快速开始/测试/审查/改进/部署）与会话日志体系
- GitHub Actions CI 基础流水线

### 修复

- 曲目音频路径与实际资源不匹配（`/audio/*.wav` 404 → 对齐 `public/audio/沫言 - *.mp3`）

[Unreleased]: https://github.com/YYC-Cube/YYC3-Aural-3D-Music-Player/compare/v1.2.0...HEAD
[1.2.0]: https://github.com/YYC-Cube/YYC3-Aural-3D-Music-Player/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/YYC-Cube/YYC3-Aural-3D-Music-Player/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/YYC-Cube/YYC3-Aural-3D-Music-Player/releases/tag/v1.0.0
