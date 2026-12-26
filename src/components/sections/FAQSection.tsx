import { Reveal } from '#/components/motion/Reveal'
import { useT } from '#/i18n'
import { SectionHeading } from './SectionHeading'

export function FAQSection() {
  const t = useT().faq

  return (
    <section className="border-t border-border/40 bg-surface-secondary/30 px-4 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title={t.title}>{t.text}</SectionHeading>

        <dl className="grid gap-10 lg:grid-cols-3">
          {t.items.map((faq, index) => (
            <Reveal key={faq.q} delay={index * 0.1}>
              <dt className="text-lg font-bold leading-snug text-foreground">{faq.q}</dt>
              <dd className="mt-3 text-base leading-relaxed text-muted">{faq.a}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
