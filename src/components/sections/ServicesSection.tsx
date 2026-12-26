import { ArrowRight, Bot, MonitorSmartphone, Rocket, Workflow } from 'lucide-react'
import { Reveal } from '#/components/motion/Reveal'
import { SectionHeading } from './SectionHeading'

const services = [
  {
    icon: MonitorSmartphone,
    title: 'Webs y aplicaciones',
    text: 'Desde la web de tu negocio hasta un producto con usuarios y mapas. Rápidas y cómodas en el móvil.',
    example: { label: 'FindYourPilot', id: 'findyourpilot' },
  },
  {
    icon: Bot,
    title: 'IA que resuelve algo concreto',
    text: 'Asistentes que contestan con tu documentación, resúmenes de reuniones o edición de imágenes.',
    example: { label: 'Asistente para webs', id: 'rag' },
  },
  {
    icon: Workflow,
    title: 'Automatización e integraciones',
    text: 'Conecto tu web con el ERP, el CRM o el correo para que nadie tenga que copiar datos a mano.',
    example: { label: 'Automatizaciones con n8n', id: 'n8n' },
  },
  {
    icon: Rocket,
    title: 'Publicación y servidores',
    text: 'Dejo el proyecto en línea con Docker y Dokploy, y preparo las actualizaciones para que no den guerra.',
    example: { label: 'Hodlienda', id: 'hodlienda' },
  },
]

export function ServicesSection() {
  return (
    <section
      id="servicios"
      className="scroll-mt-16 border-t border-border/40 bg-surface-secondary/30 px-4 py-20 sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Qué puedo hacer por ti">
          Puedo encargarme del proyecto entero o de la parte que te falta.
        </SectionHeading>

        <div className="grid gap-5 sm:grid-cols-2">
          {services.map(({ icon: Icon, title, text, example }, index) => (
            <Reveal
              key={title}
              delay={(index % 2) * 0.08}
              className="flex flex-col rounded-2xl border border-border/60 bg-surface p-6 sm:p-8"
            >
              <Icon aria-hidden className="h-7 w-7 text-brand" />
              <h3 className="mt-4 text-xl font-bold text-foreground">{title}</h3>
              <p className="mt-2 text-base leading-relaxed text-muted">{text}</p>
              <a
                href={`#proyecto-${example.id}`}
                className="mt-auto inline-flex items-center gap-1.5 pt-5 text-base font-semibold text-brand underline-offset-4 hover:underline"
              >
                Ejemplo: {example.label}
                <ArrowRight aria-hidden className="h-4 w-4" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
