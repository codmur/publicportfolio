import { createFileRoute } from '@tanstack/react-router'
import { AboutPage } from '#/components/AboutPage'
import { SITE_URL, breadcrumbJsonLd, seo } from '#/lib/seo'

export const Route = createFileRoute('/en/about')({
  head: () =>
    seo({
      title: 'About me · Juan Peñalver, web developer',
      description:
        "Who I am, how I work and where I've been: NTT Data, JNC and now Web3 at Trustyfy, plus the products I build on my own.",
      canonicalPath: '/en/about',
      type: 'profile',
      jsonLd: breadcrumbJsonLd([
        { name: 'Home', url: `${SITE_URL}/en` },
        { name: 'About me', url: `${SITE_URL}/en/about` },
      ]),
    }),
  component: AboutPage,
})
