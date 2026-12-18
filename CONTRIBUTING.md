# 贡献指南 / Contributing to YYC³ Aural · 3D Music Player

感谢你对 YYC³（YanYuCloudCube™）项目的关注！本文档说明如何参与贡献。

Thank you for your interest in contributing! This document explains how to get involved.

## 开发环境 / Environment

| 项 | 要求 |
| ---- | ---- |
| Node.js | 22（推荐使用 `.mise.toml`，`mise install`） |
| 包管理器 | pnpm 10.34.3（禁止 npm / yarn） |
| 技术栈 | React 19 · Vite 8 · TypeScript 5.7 · Tailwind CSS 4 |

## 快速上手 / Quick Start

```bash
git clone https://github.com/YYC-Cube/YYC3-Aural-3D-Music-Player.git
cd YYC3-Aural-3D-Music-Player
pnpm install
pnpm dev          # 开发服务器，默认端口 8443
```

## 质量门禁 / Quality Gates

提交 Pull Request 前，必须满足：

```bash
pnpm typecheck    # tsc --noEmit 零错误
pnpm build        # 生产构建通过
pnpm format       # oxfmt 格式化
```

CI（`.github/workflows/ci.yml`）将在 push / pull_request 时自动执行上述检查，任一失败将阻塞合并。

## 规范要求 / Standards

1. **品牌写法**：正文与标题使用 `YYC³`；文件名、路径、包名使用 ASCII `YYC3` / `yyc3-*`
2. **文档格式**：`docs/` 下新增文档须遵循《YYC³ 团队通用-标头标尾》的 Markdown 标头（front matter）与完整标尾（变更历史 + 居中页脚）
3. **命名规范**：遵循《YYC³ 团队通用-命名规范》；项目专属文档以 `yyc3-aural-3d-music-player-` 为前缀
4. **代码风格**：字符串含撇号时使用双引号或转义；JSX 标签闭合、大括号配对；组件默认导出
5. **最小变更**：PR 只包含与目标相关的改动，不夹带无关重构

## 提交流程 / Workflow

1. 从 `main` 拉出分支：`git checkout -b feat/your-feature`
2. 开发并自测通过质量门禁
3. 提交 Issue 或 PR，描述变更动机、改动范围与验证方式
4. 等待 CI 通过与维护者评审
5. 评审通过后由维护者合并入 `main`

## 提交信息 / Commit Messages

格式：`<type>: <summary>`，type 取 `feat` / `fix` / `docs` / `style` / `refactor` / `ci` / `chore`。示例：`fix: 修正曲目音频路径与实际资源匹配`

## 行为准则 / Code of Conduct

参与贡献即表示同意 [贡献者公约行为准则](CODE_OF_CONDUCT.md)。

## 报告安全漏洞 / Security Issues

请勿以公开 Issue 形式报告安全漏洞，见 [安全政策](SECURITY.md)。

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
