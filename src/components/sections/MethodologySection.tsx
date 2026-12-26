import { Reveal } from '#/components/motion/Reveal'
import { useT } from '#/i18n'
import { SectionHeading } from './SectionHeading'

export function MethodologySection() {
  const t = useT().method

  return (
    <section className="border-t border-border/40 px-4 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title={t.title}>{t.text}</SectionHeading>

        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {t.steps.map(({ title, text }, index) => (
            <li key={title}>
              <Reveal delay={index * 0.1} className="border-t-2 border-primary pt-5">
                <span aria-hidden className="text-base font-semibold text-brand">
                  {index + 1}
                </span>
                <h3 className="mt-1 text-xl font-bold text-foreground">{title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted">{text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
