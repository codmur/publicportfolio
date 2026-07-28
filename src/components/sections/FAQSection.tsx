import { Card } from '@heroui/react'

export function FAQSection() {
  return (
    <section className="px-4 py-20 sm:px-8 bg-surface-secondary/20 border-t border-border/30">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center" data-aos="fade-up">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Preguntas Frecuentes
          </h2>
          <p className="text-sm text-muted sm:text-base max-w-2xl mx-auto mt-2">
            Preguntas habituales sobre mi metodología, disponibilidad y forma de colaborar en equipos de ingeniería.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              q: '¿Tienes disponibilidad para remoto?',
              a: 'Sí, tengo experiencia trabajando de forma 100% remota y cuento con habilidades de comunicación síncrona y asíncrona para integrarme rápidamente en equipos.'
            },
            {
              q: '¿Cómo manejas el control de versiones y despliegue?',
              a: 'Trabajo principalmente con Git, GitLab y Gitea para gestionar ramas y repositorios. Para desplegar y automatizar, utilizo contenedores Docker y configuraciones en Azure DevOps y Jenkins.'
            },
            {
              q: '¿Qué experiencia tienes integrando ERPs?',
              a: 'He desarrollado soluciones para la sincronización de inventario, clientes, pedidos y facturación entre portales web y A3ERP, optimizando los flujos de gestión empresarial.'
            }
          ].map((faq, index) => (
            <Card key={faq.q} className="h-full border border-border/60 bg-surface transition-all duration-300 hover:shadow-sm" data-aos="fade-up" data-aos-delay={index * 100}>
              <Card.Header className="pt-5 px-5">
                <Card.Title className="text-sm font-bold text-foreground leading-snug">{faq.q}</Card.Title>
              </Card.Header>
              <Card.Content className="pb-5 px-5 pt-2">
                <p className="text-xs leading-relaxed text-muted">{faq.a}</p>
              </Card.Content>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
