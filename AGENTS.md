# Project Agent Instructions

## Commands and workflow

- Package manager: `pnpm` (`pnpm-lock.yaml`, `pnpm-workspace.yaml`). Run `pnpm install --frozen-lockfile` after pulling dependency changes.
- `pnpm dev`: start the local Astro dev server (`http://localhost:4321`).
- `pnpm build`: build the production site into `./dist/` (enables `astro-compress` when `NODE_ENV=production`).
- `pnpm preview`: build and preview locally through Wrangler (`astro build && wrangler dev`).
- `pnpm deploy`: publish `./dist` to the Cloudflare Worker configured in `wrangler.toml` (`wrangler deploy`; requires valid Cloudflare authentication).
- `pnpm cf-typegen`: regenerate `worker-configuration.d.ts` via `wrangler types`.

## Architecture

This repository hosts the bilingual (`en` and `zh-cn`) website and documentation for **Zotero AI Bar** (`https://zotero.fukeke.com`), built with Astro 5, Starlight, Svelte 5, TailwindCSS 4, and `@astrojs/cloudflare`. Two page-rendering paths coexist:

1. **Starlight documentation (`src/content/docs/{en,zh-cn}/`)**
   - Configured in `astro.config.mjs` (`defaultLocale: "en"`, `trailingSlash: "never"`).
   - Content collections are loaded via `docsLoader()` and `docsSchema()` in `src/content.config.ts`.
   - Sidebar groups in `astro.config.mjs`: **Guides**, **Features**, **Settings Reference**, and **Project & Integrations**.
   - Custom Starlight overrides: `SiteTitle` (`src/components/DocsSiteTitle.astro`), `Footer` (`src/components/StarlightFooter.astro`), and `src/styles/docs.css`.
   - Documentation helper components: `DocScreenshot.astro`, `DocIllustration.astro`, and `SettingsPanelMock.astro`.

2. **Custom landing and download pages (`src/pages/`)**
   - Hand-built Astro pages using `src/styles/global.css` (outside Starlight):
     - `src/pages/index.astro` (English landing page with browser-language redirect to `/zh-cn` unless `localStorage['selected-lang']` is set)
     - `src/pages/en/index.astro` (`Astro.rewrite("/")`)
     - `src/pages/zh-cn/index.astro` (Chinese landing page)
     - `src/pages/downloads.astro`, `src/pages/en/downloads.astro`, `src/pages/zh-cn/downloads.astro`
     - `src/pages/success.astro`, `src/pages/en/success.astro`, `src/pages/zh-cn/success.astro`
   - Landing page section order: `Navigation` → `Hero` → `Capabilities` → `#features` (`SelectionBar`, `Context`, `RichText`, `MultiLang`) → `#quickstart` (`QuickStart`) → `Footer`, with interactive behavior in `src/scripts/homeInteractions.ts`.
   - Interactive Svelte 5 components live in `src/components/` (`QuickStart.svelte`, `ThankYouContent.svelte`, `Features/RichText.svelte`, `Features/MultiLangSwitcher.svelte`, `Features/ImageSwitcher.svelte`).

## i18n, release metadata, and styling

- UI strings live in `src/i18n/ui.ts` keyed by `en` and `zh-cn`. Helpers `getLangFromUrl`, `useTranslations`, and `getVideoSuffix` are in `src/i18n/utils.ts`.
- `src/data/plugin.ts` is the single source of truth for the published plugin version, release date, release URL, download URL, and minimum Codex runtime version (used by `ReleaseBadge.astro`, `DownloadsPageContent.astro`, and `ThankYouContent.svelte`).
- TailwindCSS 4 is loaded through `@tailwindcss/vite` in `astro.config.mjs`; dark mode uses `@custom-variant dark (&:where(.dark, .dark *))` in `src/styles/global.css`.
- Videos in `public/videos/` use `-en` / `-zh` suffixes matched by `getVideoSuffix(lang)`.

## Syncing with the plugin repository

When updating docs to match a plugin release (sibling repository `../zotero-ai-bar`):

1. Verify against the plugin source, latest stable GitHub Release, and published `.xpi` asset.
2. Update `src/data/plugin.ts`, bilingual release pages (`src/content/docs/{en,zh-cn}/reference/working.md`), and bilingual overviews (`src/content/docs/{en,zh-cn}/features/overview.mdx`).
3. Keep `en` and `zh-cn` guides, settings references, and `src/components/SettingsPanelMock.astro` labels, defaults, and heading anchors synchronized. Clearly separate beta/experimental integration notes from stable plugin release status.
4. Update the last-synced note in `README.md` when completing a release sync.

## Repository hygiene and verification

- Never commit API keys, tokens, account emails, Cloudflare account/zone IDs, `.env*`, `.wrangler/`, or local raw footage (`or_video/` is local-only and gitignored).
- Before adding screenshots or demo videos, flatten opaque redactions over any email address, API key field, or private library information, and avoid committing unedited recordings with active credentials.
- Run `pnpm build` after changes to confirm Astro/MDX compilation, routes, and assets build cleanly before committing or deploying.
