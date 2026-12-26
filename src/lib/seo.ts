/**
 * SEO utilities — juanpenalver.es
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

import { localeOf, pagePairs } from '#/i18n'

/** Dominio de producción. Único sitio donde se define. */
export const SITE_URL = 'https://juanpenalver.es'
export const SITE_NAME = 'Juan Peñalver'
const OG_LOCALES = { es: 'es_ES', en: 'en_GB' }

/**
 * Usuario de X/Twitter (sin la @) para `twitter:site` y `twitter:creator`.
 *
 * Vacío a propósito: hoy no hay cuenta de X. Es preferible omitir las etiquetas
 * a apuntar a un handle inexistente, porque X lo valida al generar la tarjeta y
 * la descarta entera. La tarjeta grande funciona igual sin ellas; sólo se
 * pierde la atribución. Rellena esta constante y aparecerán solas.
 */
export const SITE_TWITTER = ''

/**
 * Imagen por defecto para Open Graph / Twitter: 1200×630, la proporción que
 * esperan WhatsApp, LinkedIn y X para la tarjeta grande (`summary_large_image`).
 * Se genera a mano; ver `scripts` en MEJORAS.md.
 */
const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/og-image.png`,
  width: '1200',
  height: '630',
  type: 'image/png',
  alt: 'Juan Peñalver, desarrollador React y DevOps en Murcia',
}

/** Longitudes que respetan el recorte de Google y las redes sociales. */
const MAX_TITLE = 60
const MAX_DESCRIPTION = 160

export const GEO_KEYWORDS =
  'Murcia, Región de Murcia, Costa Cálida, San Javier, zona de costa, levante español, España, Spain, remoto'

export const SKILL_KEYWORDS =
  'React, TypeScript, Node.js, Docker, Jenkins, Jira, Notion, Java, Git, GitHub, Dokploy, Tailwind, CSS, Full Stack, DevOps, a3erp, n8n, integraciones'

export interface SeoOptions {
  /** Page <title> — mantener por debajo de 60 caracteres */
  title: string
  /** Meta description — mantener entre 110 y 160 caracteres */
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

/** La misma página en cada idioma, para que el buscador muestre la que toca. */
function alternates(path: string) {
  const pair = pagePairs.find((p) => p.es === path || p.en === path)
  if (!pair) return []
  return [
    { rel: 'alternate', hrefLang: 'es', href: SITE_URL + pair.es },
    { rel: 'alternate', hrefLang: 'en', href: SITE_URL + pair.en },
    { rel: 'alternate', hrefLang: 'x-default', href: SITE_URL + pair.en },
  ]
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
  // El alt describe la IMAGEN, no la página: repetir el título aquí no
  // aporta nada a quien la escucha con lector de pantalla.
  const imageAlt = isDefaultImage ? DEFAULT_OG_IMAGE.alt : `${SITE_NAME} — ${title}`

  // Sólo en desarrollo: avisa antes de que un título largo se recorte en el
  // buscador o en la tarjeta social. No cuesta nada en producción.
  if (import.meta.env.DEV) {
    if (title.length > MAX_TITLE) {
      console.warn(`[seo] title de ${title.length} caracteres (máx. ${MAX_TITLE}): "${title}"`)
    }
    if (description && description.length > MAX_DESCRIPTION) {
      console.warn(
        `[seo] description de ${description.length} caracteres (máx. ${MAX_DESCRIPTION}) en "${canonicalPath}"`,
      )
    }
  }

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
    { property: 'og:locale', content: OG_LOCALES[localeOf(canonicalPath)] },
    { property: 'og:url', content: canonical },
    { property: 'og:title', content: title },
    ...(description ? [{ property: 'og:description', content: description }] : []),
    { property: 'og:image', content: ogImage },
    // Facebook/LinkedIn usan `og:image:secure_url` cuando existe; el sitio es
    // HTTPS-only, así que apunta a la misma URL.
    { property: 'og:image:secure_url', content: ogImage },
    ...(isDefaultImage
      ? [
          { property: 'og:image:width', content: DEFAULT_OG_IMAGE.width },
          { property: 'og:image:height', content: DEFAULT_OG_IMAGE.height },
          { property: 'og:image:type', content: DEFAULT_OG_IMAGE.type },
        ]
      : []),
    { property: 'og:image:alt', content: imageAlt },

    // ── Twitter / X ─────────────────────────────────────────────────────────
    { name: 'twitter:card', content: 'summary_large_image' },
    ...(SITE_TWITTER
      ? [
          { name: 'twitter:site', content: `@${SITE_TWITTER}` },
          { name: 'twitter:creator', content: `@${SITE_TWITTER}` },
        ]
      : []),
    { name: 'twitter:title', content: title },
    ...(description ? [{ name: 'twitter:description', content: description }] : []),
    { name: 'twitter:image', content: ogImage },
    { name: 'twitter:image:alt', content: imageAlt },

    // ── Geo (SEO local) ─────────────────────────────────────────────────────
    { name: 'geo.region', content: 'ES-MC' },
    { name: 'geo.placename', content: 'San Javier, Murcia, Costa Cálida, España' },
    { name: 'geo.position', content: '37.8063;-0.8374' },
    { name: 'ICBM', content: '37.8063, -0.8374' },
  ]

  const links: Array<Record<string, string>> = [
    { rel: 'canonical', href: canonical },
    ...alternates(canonicalPath),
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
  inLanguage: ['es', 'en'],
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
