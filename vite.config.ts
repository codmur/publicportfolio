import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'

/**
 * Dominio de producción. Debe coincidir con SITE_URL en src/lib/seo.ts —
 * lo usan el sitemap generado y las URLs canónicas.
 */
const SITE_URL = 'https://juanpenalver.com'

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    tailwindcss(),
    tanstackStart({
      // Genera public/sitemap.xml en el build a partir de las páginas
      // prerenderizadas. Sustituye al antiguo src/routes/sitemap[.]xml.ts,
      // que se servía en runtime y podía quedar sombreado por public/.
      sitemap: {
        enabled: true,
        host: SITE_URL,
      },
      // Prioridades por página; el resto se descubre por crawling.
      pages: [
        { path: '/', sitemap: { priority: 1.0, changefreq: 'weekly' } },
        { path: '/about', sitemap: { priority: 0.8, changefreq: 'monthly' } },
        { path: '/privacidad', sitemap: { priority: 0.3, changefreq: 'yearly' } },
        { path: '/cookies', sitemap: { priority: 0.3, changefreq: 'yearly' } },
        // El crawler sigue los enlaces del footer/sidebar y descubre anclas y
        // el PDF. No son URLs indexables por separado: fuera del sitemap.
        { path: '/#contacto', sitemap: { exclude: true } },
        { path: '/#tecnologias', sitemap: { exclude: true } },
        { path: '/#proyectos', sitemap: { exclude: true } },
        { path: '/CV-JuanPS.pdf', sitemap: { exclude: true } },
      ],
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
