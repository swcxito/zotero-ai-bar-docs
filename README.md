# Zotero AI Bar 文档网站

[![Website](https://img.shields.io/badge/Website-zotero.fukeke.com-e11d48?style=flat-square)](https://zotero.fukeke.com)
[![Plugin Repo](https://img.shields.io/badge/Plugin-swcxito%2Fzotero--ai--bar-181717?style=flat-square&logo=github)](https://github.com/swcxito/zotero-ai-bar)
[![Built with Starlight](https://astro.badg.es/v2/built-with-starlight/tiny.svg)](https://starlight.astro.build)
[![License: CC BY-NC 4.0](https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey?style=flat-square)](LICENSE)

[Zotero AI Bar](https://github.com/swcxito/zotero-ai-bar) 的中英文官网与使用文档源码，线上地址：<https://zotero.fukeke.com>。

基于 Astro 5、Starlight、Svelte 5 和 TailwindCSS 4 构建，通过 Wrangler 部署到 Cloudflare Workers。插件源码位于 [swcxito/zotero-ai-bar](https://github.com/swcxito/zotero-ai-bar)（本地开发时通常放在相邻的 `../zotero-ai-bar` 目录）；版本发布与安装包以 [GitHub Releases](https://github.com/swcxito/zotero-ai-bar/releases) 为准。

## 环境要求与常用命令

需要 Node.js 与 `pnpm`：

```sh
pnpm install --frozen-lockfile
pnpm dev          # 启动本地开发服务器（默认 http://localhost:4321）
pnpm build        # 构建生产站点到 ./dist/
pnpm preview      # 构建并通过 Wrangler 本地预览
pnpm deploy       # 发布 ./dist 到 wrangler.toml 配置的 Cloudflare Worker
pnpm cf-typegen   # 生成 worker-configuration.d.ts 类型定义
```

`pnpm deploy` 需要本地具备有效的 Cloudflare 登录状态。

## 目录结构

```text
.
├── astro.config.mjs                 # Astro / Starlight 路由、双语与侧边栏配置
├── wrangler.toml                    # Cloudflare Workers 静态资源与 Worker 配置
├── public/
│   ├── screenshots/                 # 文档截图（含脱敏说明）
│   └── videos/                      # 官网展示视频（-en / -zh）
└── src/
    ├── content/docs/
    │   ├── en/                      # 英文文档（guides / features / reference）
    │   └── zh-cn/                   # 简体中文文档
    ├── pages/                       # 首页、下载页、下载完成页（en / zh-cn）
    ├── components/                  # 官网与文档组件（含 SettingsPanelMock.astro）
    ├── data/plugin.ts               # 已核验的插件版本号、发布日期、下载链接与最低 Codex 版本
    ├── i18n/                        # 官网与公共组件文案（ui.ts / utils.ts）
    ├── scripts/                     # 首页交互脚本
    └── styles/                      # 全局样式与 Starlight 文档样式
```

## 同步插件信息

插件发布新版本后，按以下顺序同步文档站：

1. 核对插件源码、最新正式 Release 及 `.xpi` 下载资产。
2. 更新 `src/data/plugin.ts`、双语「版本与反馈」（`reference/working.md`）和「功能概览」（`features/overview.mdx`）。
3. 按实际实现同步双语功能、设置、集成说明及 `src/components/SettingsPanelMock.astro` 的文案、默认值与锚点；实验性集成状态与插件正式发布状态分别标注。
4. 运行 `pnpm build`，检查内部链接、下载入口和中英文页面，再发布并验证线上内容。

最近同步为 2026-11-19，对应插件正式版 v1.6.11。

## 参与贡献

欢迎通过 Issue 或 Pull Request 修正错别字、补充说明或改进中英文文档。提交前请注意：

- 尽量保持 `src/content/docs/en/` 与 `src/content/docs/zh-cn/` 的结构与内容对应。
- 涉及截图或录屏时，请务必遮挡 API Key、账号邮箱及私人文献信息，不要提交原始未处理录屏（本地 `or_video/` 已忽略）。
- 提交前运行 `pnpm build` 确认构建通过。
- AI 编程助手协作规范见 [AGENTS.md](AGENTS.md)。

如遇到插件本身的功能问题或 Bug，请前往插件主仓库提交 [GitHub Issues](https://github.com/swcxito/zotero-ai-bar/issues)。

## 许可证

本仓库内容采用 [Creative Commons Attribution-NonCommercial 4.0 International（CC BY-NC 4.0）](LICENSE) 协议发布，允许在署名且非商业用途的前提下共享与改编。

Zotero AI Bar 插件本体的源代码另行在 [swcxito/zotero-ai-bar](https://github.com/swcxito/zotero-ai-bar) 仓库中采用 `AGPL-3.0-or-later` 协议发布。
