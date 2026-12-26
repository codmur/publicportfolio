/**
 * SEO utilities — juanpenalver.com
 *
 * `seo()` devuelve el objeto `head()` COMPLETO de TanStack Start
 * (`meta` + `links` + `scripts`), no sólo el array de meta.
 *
 * Uso:
 *   head: () => seo({ title: '...', description: '...', canonicalPath: '/about' })
 *
 * Importante: `canonical` y los iconos son <link>, no <meta>. Por eso viven en
 * `links`. El JSON-LD es un <script type="application/ld+json">, por eso vive
 * en `scripts`. Meterlos en `meta` genera etiquetas inválidas que Google ignora.
 */

/** Dominio de producción. Único sitio donde se define. */
export const SITE_URL = 'https://juanpenalver.com'
export const SITE_NAME = 'Juan Peñalver'
export const DEFAULT_LOCALE = 'es_ES'

/**
 * Imagen por defecto para Open Graph / Twitter.
 * TODO: sustituir por un /og-image.png de 1200x630 (ver MEJORAS.md).
 */
const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/logo1.png`,
  width: '500',
  height: '500',
}

export const GEO_KEYWORDS =
  'Murcia, Región de Murcia, Costa Cálida, San Javier, zona de costa, levante español, España, Spain, remoto'

export const SKILL_KEYWORDS =
  'React, TypeScript, Node.js, Docker, Jenkins, Jira, Notion, Java, Git, GitHub, Dokploy, Tailwind, CSS, Full Stack, DevOps, a3erp, n8n, integraciones'

export interface SeoOptions {
  /** Page <title> — mantener por debajo de 60 caracteres */
  title: string
  /** Meta description — mantener entre 140 y 160 caracteres */
  description?: string
  /** Keywords separadas por comas (Google las ignora; útiles para otros buscadores) */
  keywords?: string
  /** URL absoluta para og:image / twitter:image */
  image?: string
  /** Ruta canónica (sólo el path, p.ej. "/about") */
  canonicalPath?: string
  /** og:type — por defecto "website" */
  type?: 'website' | 'article' | 'profile'
  /** Excluir la página del índice (páginas legales, gracias, etc.) */
  noindex?: boolean
  /** Uno o varios objetos JSON-LD; se serializan a <script type="application/ld+json"> */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
}

export function seo({
  title,
  description,
  keywords,
  image,
  canonicalPath = '/',
  type = 'website',
  noindex = false,
  jsonLd,
}: SeoOptions) {
  const canonical = `${SITE_URL}${canonicalPath}`
  const ogImage = image ?? DEFAULT_OG_IMAGE.url
  const isDefaultImage = ogImage === DEFAULT_OG_IMAGE.url

  const meta: Array<Record<string, string>> = [
    { title },
    ...(description ? [{ name: 'description', content: description }] : []),
    ...(keywords ? [{ name: 'keywords', content: keywords }] : []),

    // ── Directivas de indexación ────────────────────────────────────────────
    {
      name: 'robots',
      content: noindex
        ? 'noindex, follow'
        : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
    },

    // ── Open Graph ──────────────────────────────────────────────────────────
    { property: 'og:type', content: type },
    { property: 'og:site_name', content: SITE_NAME },
    { property: 'og:locale', content: DEFAULT_LOCALE },
    { property: 'og:url', content: canonical },
    { property: 'og:title', content: title },
    ...(description ? [{ property: 'og:description', content: description }] : []),
    { property: 'og:image', content: ogImage },
    ...(isDefaultImage
      ? [
          { property: 'og:image:width', content: DEFAULT_OG_IMAGE.width },
          { property: 'og:image:height', content: DEFAULT_OG_IMAGE.height },
        ]
      : []),
    { property: 'og:image:alt', content: `${SITE_NAME} — ${title}` },

    // ── Twitter / X ─────────────────────────────────────────────────────────
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    ...(description ? [{ name: 'twitter:description', content: description }] : []),
    { name: 'twitter:image', content: ogImage },

    // ── Geo (SEO local) ─────────────────────────────────────────────────────
    { name: 'geo.region', content: 'ES-MC' },
    { name: 'geo.placename', content: 'San Javier, Murcia, Costa Cálida, España' },
    { name: 'geo.position', content: '37.8063;-0.8374' },
    { name: 'ICBM', content: '37.8063, -0.8374' },
  ]

  const links: Array<Record<string, string>> = [
    { rel: 'canonical', href: canonical },
  ]

  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []
  const scripts = schemas.map((schema) => ({
    type: 'application/ld+json',
    children: JSON.stringify(schema),
  }))

  return { meta, links, scripts }
}

// ── Esquemas JSON-LD ─────────────────────────────────────────────────────────

/** Entidad principal del sitio. Se inyecta una sola vez, desde __root.tsx. */
export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_URL}/#juan-penalver`,
  name: 'Juan Peñalver',
  url: SITE_URL,
  image: `${SITE_URL}/profile.webp`,
  description:
    'Portfolio profesional de Juan Peñalver, Desarrollador React en Murcia y DevOps. Especialista en integraciones empresariales, React, Node.js y automatizaciones.',
  jobTitle: 'Desarrollador React & DevOps',
  email: 'mailto:juan.penalver@outlook.com',
  telephone: '+34607162915',
  knowsAbout: [
    'React',
    'TypeScript',
    'Node.js',
    'DevOps',
    'Docker',
    'Integraciones ERP',
    'A3ERP',
    'SQL Server',
    'n8n',
    'Web3',
  ],
  worksFor: { '@type': 'Organization', name: 'Trustyfy' },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'San Javier',
    addressRegion: 'Murcia',
    addressCountry: 'ES',
  },
  sameAs: ['https://www.linkedin.com/in/juanpenalversanchez'],
}

/** Alias retrocompatible. Preferir `personJsonLd`. */
export const organizationJsonLd = personJsonLd

export const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  inLanguage: 'es-ES',
  publisher: { '@id': `${SITE_URL}/#juan-penalver` },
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
