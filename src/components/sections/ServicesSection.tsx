import { ArrowRight, Bot, MonitorSmartphone, Rocket, Workflow } from 'lucide-react'
import { Reveal } from '#/components/motion/Reveal'
import { useT } from '#/i18n'
import { SectionHeading } from './SectionHeading'

/** Icono y proyecto de ejemplo de cada servicio, en el orden de los textos. */
const details = [
  { icon: MonitorSmartphone, project: 'findyourpilot' },
  { icon: Bot, project: 'rag' },
  { icon: Workflow, project: 'n8n' },
  { icon: Rocket, project: 'hodlienda' },
]

export function ServicesSection() {
  const t = useT().services

  return (
    <section
      id="servicios"
      className="scroll-mt-16 border-t border-border/40 bg-surface-secondary/30 px-4 py-20 sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading title={t.title}>{t.text}</SectionHeading>

        <div className="grid gap-5 sm:grid-cols-2">
          {t.items.map(({ title, text, example }, index) => {
            const { icon: Icon, project } = details[index]
            return (
            <Reveal
              key={title}
              delay={(index % 2) * 0.08}
              className="flex flex-col rounded-2xl border border-border/60 bg-surface p-6 sm:p-8"
            >
              <Icon aria-hidden className="h-7 w-7 text-brand" />
              <h3 className="mt-4 text-xl font-bold text-foreground">{title}</h3>
              <p className="mt-2 text-base leading-relaxed text-muted">{text}</p>
              <a
                href={`#proyecto-${project}`}
                className="mt-auto inline-flex items-center gap-1.5 pt-5 text-base font-semibold text-brand underline-offset-4 hover:underline"
              >
                {t.example}: {example}
                <ArrowRight aria-hidden className="h-4 w-4" />
              </a>
            </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
