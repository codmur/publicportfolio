import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    tailwindcss(),
    tanstackStart({
      prerender: {
        // Crawl all links automatically — no manual route list needed
        enabled: true,
        crawlLinks: true,
        concurrency: 4,
        filter: (page) => !page.path.startsWith('/demo') && !page.path.endsWith('.pdf'),
      },
    }),
    viteReact(),
    nitro()
  ],
})

export default config
