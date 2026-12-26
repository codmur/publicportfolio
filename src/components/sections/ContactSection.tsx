import { Linkedin, Mail, Phone } from 'lucide-react'
import { Reveal } from '#/components/motion/Reveal'
import { ContactForm } from './ContactForm'

/**
 * El formulario está oculto hasta que tenga un backend real que envíe el
 * mensaje. Poner a `true` cuando ContactForm apunte a un endpoint. */
const SHOW_CONTACT_FORM = false

const EMAIL = 'juan.penalver@outlook.com'
const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent('Hola, Juan: tengo un proyecto')}`

export function ContactSection() {
  return (
    <section id="contacto" className="scroll-mt-16 border-t border-border/40 px-4 py-20 sm:px-8 lg:py-28">
      <Reveal
        from="zoom"
        className="mx-auto max-w-4xl rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 to-indigo-500/10 px-6 py-14 text-center sm:px-12"
      >
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Cuéntame qué necesitas
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          Con tres líneas basta: qué quieres hacer, para quién y para cuándo. Lo leo y te contesto yo.
        </p>

        <a
          href={mailto}
          className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-primary px-7 py-3.5 text-base font-bold text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <Mail aria-hidden className="h-5 w-5" />
          Escríbeme un correo
        </a>
        <p className="mt-3 select-all text-base text-muted">{EMAIL}</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-base font-semibold">
          <a
            href="tel:+34607162915"
            className="inline-flex items-center gap-2 text-foreground underline-offset-4 hover:underline"
          >
            <Phone aria-hidden className="h-4 w-4 text-brand" />
            607 162 915
          </a>
          <a
            href="https://www.linkedin.com/in/juanpenalversanchez"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-foreground underline-offset-4 hover:underline"
          >
            <Linkedin aria-hidden className="h-4 w-4 text-brand" />
            LinkedIn
          </a>
        </div>

        {SHOW_CONTACT_FORM && <ContactForm />}
      </Reveal>
    </section>
  )
}
