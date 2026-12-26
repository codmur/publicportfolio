import { createFileRoute } from '@tanstack/react-router'
import { HomePage } from '#/components/HomePage'
import { en } from '#/i18n/en'
import { faqJsonLd, seo } from '#/lib/seo'

export const Route = createFileRoute('/en/')({
  head: () =>
    seo({
      title: 'Juan Peñalver | React & Full Stack Developer in Spain',
      description:
        'Full stack web developer in Spain, working remotely. Websites, AI products, Web3 interfaces and automations with React and Node.js.',
      canonicalPath: '/en',
      jsonLd: faqJsonLd(en.faq.items),
    }),
  component: HomePage,
})
