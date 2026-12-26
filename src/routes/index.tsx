import { createFileRoute } from '@tanstack/react-router'
import { HomePage } from '#/components/HomePage'
import { es } from '#/i18n/es'
import { seo, GEO_KEYWORDS, SKILL_KEYWORDS, faqJsonLd } from '#/lib/seo'

export const Route = createFileRoute('/')({
  head: () =>
    seo({
      title: 'Juan Peñalver | Desarrollador React & DevOps en Murcia',
      description:
        'Desarrollador web full stack en Murcia y en remoto: React, Node.js, DevOps e integraciones ERP. Mira mis proyectos y hablemos de tu web.',
      keywords: `desarrollador Juan Peñalver, desarrollador web murcia, programador react murcia, desarrollador zona costa, full stack murcia, devops levante, experto react, ${SKILL_KEYWORDS}, ${GEO_KEYWORDS}`,
      canonicalPath: '/',
      // El schema Person/WebSite vive en __root (aplica a todo el sitio).
      // Aquí sólo el que es específico de esta página.
      jsonLd: faqJsonLd(es.faq.items),
    }),
  component: HomePage,
})
