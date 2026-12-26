import { Card } from '@heroui/react'
import { Phone, Mail, Linkedin } from 'lucide-react'
import { Reveal } from '#/components/motion/Reveal'
import { ContactForm } from './ContactForm'

/**
 * El formulario está oculto hasta que tenga un backend real que envíe el
 * mensaje. Poner a `true` cuando ContactForm apunte a un endpoint. */
const SHOW_CONTACT_FORM = false

export function ContactSection() {
  return (
    <section id="contacto" className="px-4 pb-20 pt-6 sm:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <Reveal from="zoom">
          <Card className="overflow-hidden border border-primary/20 bg-gradient-to-br from-primary/[0.04] to-indigo-500/[0.04]">
            <Card.Content className="px-6 py-12 sm:px-12">
              <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                ¿Trabajamos juntos en tu próximo proyecto?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm text-muted sm:text-base">
                Si buscas un desarrollador web con experiencia en integraciones y automatizaciones de flujos empresariales, puedes contactarme directamente.
              </p>

              <div className="mt-8 mb-4 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm font-medium text-muted">
                <a href="tel:+34607162915" className="flex items-center gap-2 hover:text-primary transition-colors no-underline">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                    <Phone className="h-4 w-4 text-primary" />
                  </div>
                  607 162 915
                </a>
                <a href="mailto:juan.penalver@outlook.com" className="flex items-center gap-2 hover:text-primary transition-colors no-underline">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                    <Mail className="h-4 w-4 text-primary" />
                  </div>
                  juan.penalver@outlook.com
                </a>
                <a href="https://www.linkedin.com/in/juanpenalversanchez" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors no-underline">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                    <Linkedin className="h-4 w-4 text-primary" />
                  </div>
                  LinkedIn
                </a>
              </div>

              {SHOW_CONTACT_FORM && <ContactForm />}
            </Card.Content>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}
