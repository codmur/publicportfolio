import { useEffect } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { seo, GEO_KEYWORDS, SKILL_KEYWORDS, faqJsonLd } from '#/lib/seo'
import { faqs } from '#/data/faqs'
import { Timeline } from '#/components/Timeline'
import { HeroSection } from '#/components/sections/HeroSection'
import { TechnologiesSection } from '#/components/sections/TechnologiesSection'
import { MethodologySection } from '#/components/sections/MethodologySection'
import { ProjectsSection } from '#/components/sections/ProjectsSection'
import { FAQSection } from '#/components/sections/FAQSection'
import { ContactSection } from '#/components/sections/ContactSection'

export const Route = createFileRoute('/')({
  head: () =>
    seo({
      title: 'Juan Peñalver | Desarrollador React & Web Full Stack en Murcia',
      description:
        'Portfolio de Juan Peñalver. Desarrollador Web Full Stack, experto en React y DevOps en Murcia, San Javier y zona de costa. Especialista en Node.js y automatizaciones.',
      keywords: `desarrollador Juan Peñalver, desarrollador web murcia, programador react murcia, desarrollador zona costa, full stack murcia, devops levante, experto react, ${SKILL_KEYWORDS}, ${GEO_KEYWORDS}`,
      canonicalPath: '/',
      // El schema Person/WebSite vive en __root (aplica a todo el sitio).
      // Aquí sólo el que es específico de esta página.
      jsonLd: faqJsonLd(faqs),
    }),
  component: PortfolioPage,
})

function PortfolioPage() {
  useEffect(() => {
    import('aos').then((AOS) => {
      AOS.default.init({
        duration: 800,
        once: true,
        easing: 'ease-out-cubic',
      })
    })
  }, [])

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <HeroSection />
      <TechnologiesSection />
      <ProjectsSection />
      <Timeline />
      <MethodologySection />
      <FAQSection />
      <ContactSection />
    </main>
  )
}
