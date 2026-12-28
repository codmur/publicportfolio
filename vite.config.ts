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
const SITE_URL = 'https://juanpenalver.es'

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
        { path: '/en', sitemap: { priority: 0.9, changefreq: 'weekly' } },
        { path: '/en/about', sitemap: { priority: 0.7, changefreq: 'monthly' } },
        { path: '/en/privacy', sitemap: { priority: 0.3, changefreq: 'yearly' } },
        { path: '/en/cookies', sitemap: { priority: 0.3, changefreq: 'yearly' } },
        // El crawler descubre anclas, `/en/` y el PDF: fuera del sitemap.
        ...['/', '/en'].flatMap((page) =>
          ['proyectos', 'servicios', 'tecnologias', 'contacto'].map((id) => ({
            path: `${page}#${id}`,
            sitemap: { exclude: true },
          })),
        ),
        { path: '/en/', sitemap: { exclude: true } },
        { path: '/CV-JuanPS.pdf', sitemap: { exclude: true } },
        { path: '/CV-JuanPS-EN.pdf', sitemap: { exclude: true } },
      ],
      prerender: {
        // Crawl all links automatically — no manual route list needed
        enabled: true,
        crawlLinks: true,
        concurrency: 4,
        // Las anclas (`/#contacto`) y `/en/` escriben el mismo archivo que su
        // página. Generadas a la vez podían dejar index.html vacío.
        filter: ({ path }) =>
          !path.startsWith('/demo') &&
          !path.endsWith('.pdf') &&
          !path.includes('#') &&
          path !== '/en/',
      },
    }),
    viteReact(),
    nitro()
  ],
})

export default config
