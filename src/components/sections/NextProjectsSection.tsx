import { ArrowRight } from 'lucide-react'
import { Reveal } from '#/components/motion/Reveal'
import { useT } from '#/i18n'
import { SectionHeading } from './SectionHeading'

/** Proyectos en marcha, aún sin publicar. */
export function NextProjectsSection() {
  const t = useT().next

  return (
    <section
      id="proximo"
      className="scroll-mt-16 border-t border-border/40 px-4 py-20 sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading title={t.title}>{t.text}</SectionHeading>

        <ul className="divide-y divide-border border-y border-border">
          {t.items.map(({ title, status, text }, index) => (
            <li key={title}>
              <Reveal
                delay={index * 0.08}
                className="grid gap-x-10 gap-y-3 py-8 lg:grid-cols-12 lg:items-baseline"
              >
                <h3 className="text-2xl font-bold tracking-tight text-foreground lg:col-span-5">
                  {title}
                </h3>
                <p className="text-base leading-relaxed text-muted lg:col-span-5 lg:text-lg">
                  {text}
                </p>
                <p className="flex items-center gap-2.5 text-base font-semibold text-foreground lg:col-span-2 lg:justify-end">
                  <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-primary" />
                  {status}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>

        <a
          href="#contacto"
          className="mt-8 inline-flex items-center gap-1.5 text-base font-semibold text-brand underline-offset-4 hover:underline"
        >
          {t.cta}
          <ArrowRight aria-hidden className="h-4 w-4" />
        </a>
      </div>
    </section>
  )
}
