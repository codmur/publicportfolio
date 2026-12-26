import { useState } from 'react'
import { Button } from '@heroui/react'
import { ArrowRight } from 'lucide-react'
import { HeroBackdrop } from '#/components/hero/HeroBackdrop'
import { HeroPortrait } from '#/components/hero/HeroPortrait'
import { RotatingText } from '#/components/motion/RotatingText'

const stack = [
  { area: 'Frontend', tools: 'React · TypeScript · Tailwind CSS' },
  { area: 'IA', tools: 'Claude · OpenAI · fal.ai' },
  { area: 'Backend', tools: 'Node.js · Java · SQL Server' },
  { area: 'DevOps & Sync', tools: 'Docker · Dokploy · Azure · n8n' },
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
            <p className="animate-rise mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3.5 py-1.5 text-xs font-semibold text-foreground">
              <span aria-hidden className="h-2 w-2 rounded-full bg-primary" />
              Programador Web3 en Trustyfy
            </p>

            <h1 className="animate-rise text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground [animation-delay:80ms] sm:text-5xl lg:text-6xl">
              Juan Peñalver{' '}
              <RotatingText
                phrases={['Web & Integraciones', 'Interfaces Web3', 'Productos con IA', 'Automatización']}
                className="bg-gradient-to-r from-primary via-primary/80 to-indigo-400 bg-clip-text text-transparent"
              />
            </h1>

            <p className="animate-rise mt-6 max-w-xl text-base leading-relaxed text-muted [animation-delay:160ms] sm:text-lg">
              Desarrollo aplicaciones con React y arquitecturas modernas. Creo productos con IA,
              automatizo procesos e integro APIs, ERPs y CRMs para resolver necesidades reales de
              negocio.
            </p>

            <div className="animate-rise mt-8 flex flex-wrap items-center gap-4 [animation-delay:240ms]">
              <a href="#proyectos">
                <Button
                  size="lg"
                  className="gap-2 bg-primary font-bold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:scale-105"
                >
                  Ver Proyectos
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
              <a href="#contacto">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-border font-semibold transition-all hover:scale-105 hover:bg-surface-secondary/40"
                >
                  Hablemos
                </Button>
              </a>
            </div>

            <dl className="animate-rise mt-10 grid w-full grid-cols-2 gap-x-6 gap-y-5 border-t border-border/60 pt-6 text-xs text-muted [animation-delay:320ms] xl:grid-cols-4">
              {stack.map(({ area, tools }) => (
                <div key={area}>
                  <dt className="text-sm font-bold text-foreground">{area}</dt>
                  <dd className="mt-0.5 leading-relaxed">{tools}</dd>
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
