import { MotionConfig } from 'motion/react'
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
import { AboutSection } from '#/components/sections/AboutSection'
import { ServicesSection } from '#/components/sections/ServicesSection'
import { ScrollProgress } from '#/components/motion/ScrollProgress'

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
  return (
    // `user`: sin desplazamientos si el sistema pide menos movimiento.
    <MotionConfig reducedMotion="user">
      <noscript>
        <style>{'[data-reveal]{opacity:1!important;transform:none!important}'}</style>
      </noscript>
      <ScrollProgress />
      <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
        <HeroSection />
        <ProjectsSection />
        <AboutSection />
        <ServicesSection />
        <MethodologySection />
        <Timeline />
        <TechnologiesSection />
        <FAQSection />
        <ContactSection />
      </main>
    </MotionConfig>
  )
}
