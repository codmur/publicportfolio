import { Reveal } from '#/components/motion/Reveal'

/** Título y entradilla, iguales en todas las secciones de la portada. */
export function SectionHeading({ title, children }: { title: string; children: string }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{title}</h2>
      <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">{children}</p>
    </Reveal>
  )
}
