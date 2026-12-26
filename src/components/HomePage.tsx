import { MotionConfig } from 'motion/react'
import { Timeline } from '#/components/Timeline'
import { ScrollProgress } from '#/components/motion/ScrollProgress'
import { AboutSection } from '#/components/sections/AboutSection'
import { ContactSection } from '#/components/sections/ContactSection'
import { FAQSection } from '#/components/sections/FAQSection'
import { HeroSection } from '#/components/sections/HeroSection'
import { MethodologySection } from '#/components/sections/MethodologySection'
import { NextProjectsSection } from '#/components/sections/NextProjectsSection'
import { ProjectsSection } from '#/components/sections/ProjectsSection'
import { ServicesSection } from '#/components/sections/ServicesSection'
import { TechnologiesSection } from '#/components/sections/TechnologiesSection'

/** Portada. El idioma lo pone la ruta que la usa (`/` o `/en`). */
export function HomePage() {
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
        <NextProjectsSection />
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
