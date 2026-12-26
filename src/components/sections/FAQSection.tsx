import { Card } from '@heroui/react'
import { Reveal } from '#/components/motion/Reveal'
import { faqs } from '#/data/faqs'

export function FAQSection() {
  return (
    <section className="px-4 py-20 sm:px-8 bg-surface-secondary/20 border-t border-border/30">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Preguntas Frecuentes
          </h2>
          <p className="text-sm text-muted sm:text-base max-w-2xl mx-auto mt-2">
            Preguntas habituales sobre mi metodología, disponibilidad y forma de colaborar en equipos de ingeniería.
          </p>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {faqs.map((faq, index) => (
            <Reveal key={faq.q} delay={index * 0.1}>
              <Card className="h-full border border-border/60 bg-surface transition-all duration-300 hover:shadow-sm">
                <Card.Header className="pt-5 px-5">
                  <Card.Title className="text-sm font-bold text-foreground leading-snug">{faq.q}</Card.Title>
                </Card.Header>
                <Card.Content className="pb-5 px-5 pt-2">
                  <p className="text-xs leading-relaxed text-muted">{faq.a}</p>
                </Card.Content>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
