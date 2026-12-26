import { Button } from '@heroui/react'
import { ArrowRight, Award, Calendar, CodeXml, Mail, MapPin } from 'lucide-react'
import { BuildScene } from '#/components/BuildScene'
import { Enye } from '#/components/Wordmark'
import { localePath, useLocale, useT } from '#/i18n'

const primary = 'gap-2 bg-primary font-semibold text-primary-foreground'
const secondary = 'gap-2 border-border font-semibold text-foreground hover:bg-surface-secondary/40'

export function AboutPage() {
  const { aboutPage: t, about, traits } = useT()
  const contact = localePath(useLocale(), '/#contacto')
  const facts = [
    { icon: MapPin, text: t.place },
    { icon: Calendar, text: t.birth },
    { icon: Award, text: t.focus },
    { icon: Mail, text: 'juan.penalver@outlook.com' },
  ]

  return (
    <main className="min-h-screen bg-background px-4 sm:px-8">
      <section className="mx-auto grid max-w-6xl items-start gap-12 py-16 lg:grid-cols-12 lg:gap-16 lg:py-24">
        <div className="lg:col-span-7">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-6xl">
            {t.title}
            <span className="whitespace-nowrap">
              Juan Pe
              <Enye />
              alver
            </span>
          </h1>
          <div className="mt-7 max-w-2xl space-y-5 text-lg leading-relaxed text-muted">
            {t.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={contact}>
              <Button size="lg" className={primary}>
                {t.contact}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
            <a href="https://github.com/codmur" target="_blank" rel="noreferrer">
              <Button size="lg" variant="outline" className={secondary}>
                <CodeXml className="h-4 w-4" />
                {t.github}
              </Button>
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-sm overflow-hidden rounded-[2rem] border border-border bg-surface lg:col-span-5">
          <BuildScene className="aspect-square" />
          <div className="p-6">
            <p className="text-xl font-bold text-foreground">{t.role}</p>
            <ul className="mt-4 space-y-3">
              {facts.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 text-base text-muted">
                  <Icon aria-hidden className="h-4 w-4 shrink-0 text-brand" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl border-t border-border py-16 lg:py-24">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {about.traitsTitle}
        </h2>
        <p className="mt-3 text-lg text-muted">{t.traitsText}</p>
        <dl className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {traits.map(({ title, text }) => (
            <div key={title}>
              <dt className="font-display text-xl font-bold text-foreground">{title}</dt>
              <dd className="mt-1.5 text-base leading-relaxed text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto mb-20 max-w-4xl rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 to-brand/10 px-6 py-14 text-center sm:px-12">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">{t.ctaTitle}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted">{t.ctaText}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={contact}>
            <Button size="lg" className={primary}>
              {t.ctaButton}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </a>
          <a href="https://github.com/codmur" target="_blank" rel="noreferrer">
            <Button size="lg" variant="outline" className={secondary}>
              <CodeXml className="h-4 w-4" />
              {t.ctaGithub}
            </Button>
          </a>
        </div>
      </section>
    </main>
  )
}
