import { ArrowRight } from 'lucide-react'
import { Reveal } from '#/components/motion/Reveal'
import { BuildScene } from '#/components/BuildScene'
import { localePath, useLocale, useT } from '#/i18n'

export function AboutSection() {
  const { about: t, traits } = useT()
  const locale = useLocale()

  return (
    <section
      id="sobre-mi"
      className="scroll-mt-16 border-t border-border/40 bg-surface-secondary/30 px-4 py-20 sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal from="right" className="lg:col-span-5">
            <BuildScene className="mx-auto aspect-square max-w-md rounded-[2rem]" />
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.1}>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              {t.title}
            </h2>
            <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-muted">
              {t.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <a
              href={localePath(locale, '/about')}
              className="mt-6 inline-flex items-center gap-1.5 text-base font-semibold text-brand underline-offset-4 hover:underline"
            >
              {t.more}
              <ArrowRight aria-hidden className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <h3 className="mt-20 text-2xl font-bold tracking-tight text-foreground">{t.traitsTitle}</h3>
        <dl className="mt-8 grid gap-x-12 gap-y-9 sm:grid-cols-2">
          {traits.slice(0, 4).map(({ title, text }, index) => (
            <Reveal key={title} delay={(index % 2) * 0.08}>
              <dt className="font-display text-xl font-bold text-foreground">{title}</dt>
              <dd className="mt-1.5 max-w-md text-base leading-relaxed text-muted">{text}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
