# Zotero AI Bar 文档网站

Zotero AI Bar 的中英文官网与使用文档，线上地址：<https://zotero.fukeke.com>。

使用 Astro、Starlight 和 Svelte，部署到 Cloudflare Workers。插件源码位于相邻的 `../zotero-ai-bar` 仓库；发布信息以 [GitHub Releases](https://github.com/swcxito/zotero-ai-bar/releases) 为准。

## 开发与发布

```sh
pnpm install
pnpm dev
pnpm build
pnpm deploy
```

开发预览默认为 `http://localhost:4321`。`pnpm preview` 构建后通过 Wrangler 预览，`pnpm deploy` 将构建结果发布到 `wrangler.toml` 配置的 Worker，需要有效的 Cloudflare 登录。

## 内容位置

- `src/content/docs/en/`、`src/content/docs/zh-cn/`：英文与简体中文指南。
- `src/i18n/ui.ts`：首页、下载页及公共组件文案。
- `src/data/plugin.ts`：已核验的插件版本、发布日期、下载地址与最低 Codex 运行时版本。
- `src/components/SettingsPanelMock.astro`：设置界面导览；文案、默认值与锚点需要随插件同步。
- `public/screenshots/`、`public/videos/`：截图与演示。

## 同步插件信息

1. 核对插件源码、最新正式 Release 及 `.xpi` 下载资产。
2. 更新 `src/data/plugin.ts`、双语「版本与反馈」和「功能概览」。
3. 按实际实现同步双语功能、设置、集成说明及设置导览；实验性集成状态与插件正式发布状态分别标注。
4. 构建并检查内部链接、下载入口、中英文页面，再发布并验证线上内容。

最近同步为 2026-11-19，对应插件正式版 v1.6.11。
