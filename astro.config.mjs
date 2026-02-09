// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

import tailwindcss from "@tailwindcss/vite";

import svelte from "@astrojs/svelte";
import compress from "astro-compress";

const isProduction = process.env.NODE_ENV === 'production';

// https://astro.build/config
export default defineConfig({
  site: "https://zotero.fukeke.com",
  base: "/",
  trailingSlash: "never",
  i18n: {
    locales: ["en", "zh-CN"],
    defaultLocale: "en",
  },
  integrations: [starlight({
    title: "Zotero AI Bar",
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
        items: [
          // Each item here is one entry in the navigation menu.
          { label: "Example Guide", slug: "guides/example" },
        ],
      },
      {
        label: "Reference",
        autogenerate: { directory: "reference" },
      },

    ],
  }), react(), svelte(), isProduction && compress()].filter(Boolean),

  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: ['react', 'react-dom', 'svelte', 'lucide-react'],
      exclude: ['astro:*']
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: isProduction ? {
            'react-vendor': ['react', 'react-dom'],
            'svelte-vendor': ['svelte']
          } : undefined
        }
      }
    },
    server: {
      fs: {
        strict: false
      },
      watch: {
        usePolling: false,
        ignored: ['**/node_modules/**', '**/.git/**', '**/dist/**']
      }
    },
    css: {
      devSourcemap: false
    },
    esbuild: {
      logOverride: { 'this-is-undefined-in-esm': 'silent' }
    }
  },
});
