import { Reveal } from '#/components/motion/Reveal'
import { Enye } from '#/components/Wordmark'

export function AboutSection() {
  return (
    <section
      id="sobre-mi"
      className="scroll-mt-16 border-t border-border/40 px-4 py-20 sm:px-8 lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal from="right" className="lg:col-span-5">
          <div className="mx-auto max-w-sm overflow-hidden rounded-[2rem] bg-primary pt-8">
            <img
              src="/profile-about.webp"
              alt="Juan Peñalver con los brazos cruzados"
              width={800}
              height={871}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={0.1}>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            De San Javier, y con <Enye />
          </h2>
          <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-muted">
            <p>
              Empecé en 2021 en un equipo de 15 personas que mantenía la web de una multinacional de
              la energía. Después hice las herramientas que una empresa de aquí, de San Javier, usaba
              cada día. Ahora programo en Web3.
            </p>
            <p>
              Entre medias construyo mis propios productos: una calculadora para declarar criptos, un
              mapa de pilotos de dron o un chat que responde con tus documentos.
            </p>
            <p className="font-semibold text-foreground">
              Los pienso, los programo y los publico yo. Así trabajo también para los demás.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
