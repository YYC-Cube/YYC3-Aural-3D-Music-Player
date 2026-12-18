# 安全政策 / Security Policy

## 支持版本 / Supported Versions

| 版本 | 状态 | 支持情况 |
| ---- | ---- | -------- |
| v1.0.x | stable | ✅ 支持安全修复 |

## 报告漏洞 / Reporting a Vulnerability

如果你发现安全漏洞，**请勿**在公开 Issue / Discussion 中披露。请通过私密渠道报告：

1. 邮件：**[admin@0379.email](mailto:admin@0379.email)**（推荐，请附标题 `[Security] YYC3-Aural-3D-Music-Player`）
2. GitHub 私密安全公告：仓库 → Security → Report a vulnerability

报告时请尽量包含：

- 漏洞类型与影响范围（如 XSS、路径穿越、依赖供应链）
- 复现步骤或 PoC（最小化，勿含敏感数据）
- 受影响版本 / 提交哈希
- 可选：修复建议

## 响应流程 / Response Process

| 阶段 | 目标时限 | 说明 |
| ---- | -------- | ---- |
| 确认收到 | 3 个工作日内 | 确认报告并分配负责人 |
| 初步评估 | 7 个工作日内 | 评估严重级别（CVSS）与影响面 |
| 修复开发 | 按严重级别 | Critical ≤ 7 天，High ≤ 14 天，中低级随版本发布 |
| 公开披露 | 修复发布后 | 经报告者同意后发布安全通告并致谢 |

## 安全基线 / Security Baselines

本项目遵循《YYC³ 团队通用-开发指南》§安全合规，执行以下基线：

1. **密钥管理**：仓库不含任何密钥、令牌与隐私数据；敏感配置仅通过环境变量注入
2. **依赖安全**：锁文件（`pnpm-lock.yaml`）提交入库；CI 使用 `--frozen-lockfile` 保证依赖一致性
3. **运行时安全**：音频与封面资源仅来自本地 `public/` 目录，无第三方跨域加载（封面取色 Canvas 隔离在 `crossOrigin=anonymous` + 本地资源场景内）
4. **用户输入**：播放器交互均为受控 UI 事件，无 `dangerouslySetInnerHTML`、无 `eval` 类动态执行
5. **CI 安全**：工作流不引用不可信输入（issue/PR title/body 等）注入 `run:` 命令

## 致谢 / Acknowledgements

经确认的漏洞报告者将在安全通告中获得致谢（可匿名）。

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
