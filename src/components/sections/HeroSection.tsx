import { useState } from 'react'
import { Button } from '@heroui/react'
import { ArrowRight } from 'lucide-react'
import { HeroBackdrop } from '#/components/hero/HeroBackdrop'
import { HeroPortrait } from '#/components/hero/HeroPortrait'
import { Enye } from '#/components/Wordmark'
import { defaultProjects } from '#/data/projects'
import { RotatingText } from '#/components/motion/RotatingText'

const facts = [
  { value: '5 años', label: 'programando' },
  { value: `${defaultProjects.length} proyectos`, label: 'en esta web' },
  { value: 'Remoto', label: 'o en Murcia' },
]

export function HeroSection() {
  // Una sola pausa para todo lo que se mueve en la portada.
  const [paused, setPaused] = useState(false)

  return (
    <section className="relative isolate flex items-center overflow-hidden px-4 pb-20 pt-14 sm:px-8 lg:min-h-svh lg:py-16">
      <HeroBackdrop paused={paused} />

      <div className="mx-auto w-full max-w-6xl">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col items-start text-left lg:col-span-7">
            <p className="animate-rise mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3.5 py-1.5 text-sm font-semibold text-foreground">
              <span aria-hidden className="h-2 w-2 rounded-full bg-primary" />
              Programador Web3 en Trustyfy
            </p>

            <h1 className="animate-rise text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground [animation-delay:80ms] sm:text-5xl lg:text-6xl">
              Soy Juan Pe
              <Enye />
              alver. Desarrollo{' '}
              <RotatingText
                phrases={['webs y aplicaciones', 'productos con IA', 'interfaces Web3', 'automatizaciones']}
                className="text-brand"
              />
            </h1>

            <p className="animate-rise mt-6 max-w-xl text-lg leading-relaxed text-muted [animation-delay:160ms] sm:text-xl">
              Desde San Javier, junto al Mar Menor. Diseño, programo y publico el producto entero, de
              la primera pantalla al servidor.
            </p>

            <div className="animate-rise mt-8 flex flex-wrap items-center gap-4 [animation-delay:240ms]">
              <a href="#proyectos">
                <Button
                  size="lg"
                  className="gap-2 bg-primary font-bold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:scale-105"
                >
                  Ver proyectos
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
              <a href="#contacto">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-border font-semibold transition-all hover:scale-105 hover:bg-surface-secondary/40"
                >
                  Escríbeme
                </Button>
              </a>
            </div>

            <dl className="animate-rise mt-12 flex gap-x-6 whitespace-nowrap sm:gap-x-10 [animation-delay:320ms]">
              {facts.map(({ value, label }) => (
                <div key={value} className="flex flex-col-reverse">
                  <dt className="text-sm text-muted sm:text-base">{label}</dt>
                  <dd className="text-lg font-bold text-foreground sm:text-xl">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="animate-rise [animation-delay:120ms] lg:col-span-5">
            <HeroPortrait paused={paused} onTogglePaused={() => setPaused(!paused)} />
          </div>
        </div>
      </div>
    </section>
  )
}
