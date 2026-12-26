import { Reveal } from '#/components/motion/Reveal'
import { SectionHeading } from './SectionHeading'

const steps = [
  {
    title: 'Entender',
    text: 'Hablamos de qué necesitas, quién lo va a usar y qué sistemas hay que conectar.',
  },
  {
    title: 'Construir',
    text: 'Avanzo por partes que puedes ir viendo, con código ordenado y fácil de mantener.',
  },
  {
    title: 'Conectar',
    text: 'Lo enlazo con las herramientas que ya usas y automatizo las tareas repetitivas.',
  },
  {
    title: 'Publicar',
    text: 'Lo pongo en línea y dejo preparado el camino para sacar nuevas versiones sin sustos.',
  },
]

export function MethodologySection() {
  return (
    <section className="border-t border-border/40 px-4 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Cómo trabajo">
          Cuatro pasos, para que sepas en todo momento en qué punto estamos.
        </SectionHeading>

        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ title, text }, index) => (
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
