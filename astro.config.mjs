// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import cloudflare from "@astrojs/cloudflare";

import tailwindcss from "@tailwindcss/vite";

import svelte from "@astrojs/svelte";
import compress from "astro-compress";

const isProduction = process.env.NODE_ENV === "production";

// https://astro.build/config
export default defineConfig({
  site: "https://zotero.fukeke.com",
  base: "/",
  trailingSlash: "never",
  adapter: cloudflare({
    platformProxy: {
      enabled: true,
    },
  }),
  prefetch: {
    prefetchAll: false,
    defaultStrategy: "hover",
  },
  build: {
    inlineStylesheets: "auto", // 自动内联小CSS文件以减少渲染阻塞
  },
  // redirects: {
  //   "/en": "/",
  // },
  integrations: [
    starlight({
      title: "Zotero AI Bar",
      // 为此网站设置英语为默认语言。
      defaultLocale: "en",
      locales: {
        // 英文文档在 `src/content/docs/en/` 中。
        en: {
          label: "English",
        },
        // 简体中文文档在 `src/content/docs/zh-cn/` 中。
        "zh-cn": {
          label: "简体中文",
          lang: "zh-CN",
        },
      },
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/swcxito/zotero-ai-bar",
        },
      ],
      sidebar: [
        {
          label: "Guides",
          translations: {
            "zh-CN": "指南",
          },
          items: [
            // Each item here is one entry in the navigation menu.
            "guides/install",
            "guides/key",
            "guides/pickup",
            "guides/addmodel",
          ],
        },
        {
          label: "Features",
          translations: {
            "zh-CN": "功能介绍",
          },
          items: [
            "features/overview",
            "features/reader-toolbar",
            "features/chat-window",
            "features/prompts",
            "features/context-management",
          ],
        },
        {
          label: "Settings Reference",
          translations: {
            "zh-CN": "设置参考",
          },
          items: [
            "reference/ui",
            "reference/model-settings",
            "reference/prompt-settings",
            "reference/ui-settings",
            "reference/advanced-settings",
          ],
        },
      ],
      head: [
        {
          tag: "script",
          attrs: {
            "data-name": "BMC-Widget",
            "data-cfasync": "false",
            src: "https://cdnjs.buymeacoffee.com/1.0.0/widget.prod.min.js",
            "data-id": "fukeke",
            "data-description": "Support me on Buy me a coffee!",
            "data-color": "#FF5F5F",
            "data-position": "Right",
            "data-x_margin": "18",
            "data-y_margin": "18",
          },
        },
      ],
      customCss: ["./src/styles/docs.css"],
    }),
    svelte(),
    isProduction && compress(),
  ].filter(Boolean),

  vite: {
    ssr: {
      noExternal: ["@astrojs/starlight-tailwind"],
    },
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: ["svelte", "lucide-svelte"],
      exclude: ["astro:*"],
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: isProduction
            ? {
                "svelte-vendor": ["svelte"],
              }
            : undefined,
        },
      },
    },
    server: {
      fs: {
        strict: false,
      },
      watch: {
        usePolling: false,
        ignored: ["**/node_modules/**", "**/.git/**", "**/dist/**"],
      },
    },
    css: {
      devSourcemap: false,
    },
    esbuild: {
      logOverride: { "this-is-undefined-in-esm": "silent" },
    },
  },
});
