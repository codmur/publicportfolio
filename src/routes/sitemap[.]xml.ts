import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: async () => {
        // Base domain
        const baseUrl = 'https://juanpenalver.com'
        
        // Static routes
        const routes = [
          { path: '', changefreq: 'weekly', priority: '1.0' },
          { path: '/timeline', changefreq: 'monthly', priority: '0.8' },
          { path: '/about', changefreq: 'monthly', priority: '0.8' },
          { path: '/privacidad', changefreq: 'yearly', priority: '0.3' },
          { path: '/cookies', changefreq: 'yearly', priority: '0.3' },
        ]

        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${routes
    .map(
      (route) => `<url>
    <loc>${baseUrl}${route.path}</loc>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
    )
    .join('\n  ')}
</urlset>`

        return new Response(sitemap, {
          headers: {
            'Content-Type': 'application/xml',
            'Cache-Control': 'public, max-age=3600',
          },
        })
      },
    },
  },
})
