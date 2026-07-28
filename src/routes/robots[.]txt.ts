import { createFileRoute } from '@tanstack/react-router'
import { SITE_URL } from '#/lib/seo'

/**
 * robots.txt servido desde la ruta (ya no existe public/robots.txt, que lo
 * sombreaba y no declaraba el sitemap).
 */
export const Route = createFileRoute('/robots.txt')({
  server: {
    handlers: {
      GET: async () => {
        const robots = [
          'User-agent: *',
          'Allow: /',
          '',
          '# Rutas sin valor para buscadores',
          'Disallow: /demo',
          '',
          `Sitemap: ${SITE_URL}/sitemap.xml`,
          `Host: ${SITE_URL}`,
          '',
        ].join('\n')

        return new Response(robots, {
          headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
          },
        })
      },
    },
  },
})
