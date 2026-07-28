/**
 * SEO utility — GREPEVIC
 * Generates complete meta tag arrays for TanStack Start's head() function.
 *
 * Usage:
 *   head: () => ({ meta: seo({ title: '...', description: '...', ... }) })
 */

const BASE_URL = 'https://developerportfolio.io'
const SITE_NAME = 'Developer Portfolio'
const TWITTER_HANDLE = '@dev_portfolio'

export const GEO_KEYWORDS =
  'Murcia, Región de Murcia, Costa Cálida, San Javier, zona de costa, levante español, España, Spain, remoto'

export const SKILL_KEYWORDS =
  'React, TypeScript, Node.js, Docker, Jenkins, Jira, Notion, Java, Git, GitHub, Dokploy, Tailwind, CSS, Full Stack, DevOps, a3erp, n8n, integraciones'

export interface SeoOptions {
  /** Page <title> — keep under 60 chars */
  title: string
  /** Meta description — keep 140-160 chars */
  description?: string
  /** Comma-separated keywords */
  keywords?: string
  /** Absolute URL for og:image / twitter:image */
  image?: string
  /** Canonical page URL (path only, e.g. "/salud") */
  canonicalPath?: string
  /** og:type — defaults to "website" */
  type?: 'website' | 'article'
  /** Inline JSON-LD structured data object (will be stringified) */
  jsonLd?: Record<string, unknown>
}

export function seo({
  title,
  description,
  keywords,
  image,
  canonicalPath = '/',
  type = 'website',
  jsonLd,
}: SeoOptions) {
  const canonical = `${BASE_URL}${canonicalPath}`
  const ogImage = image ?? `${BASE_URL}/hero.png`

  const tags: Record<string, string>[] = [
    // ── Primary ─────────────────────────────────────────────────────────────
    { title },
    ...(description
      ? [{ name: 'description', content: description }]
      : []),
    ...(keywords ? [{ name: 'keywords', content: keywords }] : []),
    // ── Icons ────────────────────────────────────────────────────────────────
    { rel: 'icon', href: '/favicon.ico', type: "image/x-icon" },
    // ── Indexing directives ──────────────────────────────────────────────────
    { name: 'robots', content: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1' },

    // ── Canonical (via link tag key) ─────────────────────────────────────────
    // TanStack Start accepts { rel, href } in meta array as link tags
    { rel: 'canonical', href: canonical },

    // ── Open Graph ───────────────────────────────────────────────────────────
    { property: 'og:type', content: type },
    { property: 'og:site_name', content: SITE_NAME },
    { property: 'og:locale', content: 'es_ES' },
    { property: 'og:url', content: canonical },
    { property: 'og:title', content: title },
    ...(description
      ? [{ property: 'og:description', content: description }]
      : []),
    { property: 'og:image', content: ogImage },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: `${SITE_NAME} — ${title}` },

    // ── Twitter Card ─────────────────────────────────────────────────────────
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:site', content: TWITTER_HANDLE },
    { name: 'twitter:creator', content: TWITTER_HANDLE },
    { name: 'twitter:title', content: title },
    ...(description
      ? [{ name: 'twitter:description', content: description }]
      : []),
    { name: 'twitter:image', content: ogImage },

    // ── Geo meta (helps local SEO) ───────────────────────────────────────────
    { name: 'geo.region', content: 'ES-MC' },
    { name: 'geo.placename', content: 'Murcia, Costa Cálida, San Javier, España' },
    { name: 'geo.position', content: '37.8063;-0.8374' },
    { name: 'ICBM', content: '37.8063, -0.8374' },
  ]

  // JSON-LD structured data — injected as a special script tag marker
  if (jsonLd) {
    tags.push({
      // TanStack Start meta arrays don't natively support script tags,
      // so we use a custom key that __root.tsx picks up via a portal.
      // Alternatively, use the 'scripts' key in head() if available.
      'data-json-ld': JSON.stringify(jsonLd),
    })
  }

  return tags
}

// ── Pre-built JSON-LD schemas ─────────────────────────────────────────────────

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Juan Peñalver',
  url: BASE_URL,
  image: `${BASE_URL}/profile.webp`,
  description:
    'Portfolio profesional de Juan Peñalver, Desarrollador React en Murcia y DevOps. Especialista en integraciones empresariales, React, Node.js y automatizaciones.',
  jobTitle: 'Desarrollador React & DevOps en Murcia',
  telephone: '+34607162915',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'San Javier',
    addressRegion: 'Murcia',
    addressCountry: 'ES',
  },
  sameAs: [
    'https://github.com',
    'https://www.linkedin.com/in/juanpenalversanchez',
  ],
}

export const breadcrumbJsonLd = (items: { name: string; url: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: item.url,
  })),
})

export const faqJsonLd = (faqs: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
})
