import { Button } from '@heroui/react'
import { ArrowRight } from 'lucide-react'
import { RotatingText } from '#/components/motion/RotatingText'
import { TiltFrame } from '#/components/motion/TiltFrame'

/**
 * Logos flotantes del hero.
 * TODO: se sirven desde jsdelivr — descargarlos a /public/tech/ para eliminar
 * la conexión a un tercero en la ruta crítica. Ver MEJORAS.md
 */
const floatingLogos = [
  { name: 'React', icon: 'react/react-original.svg', className: '-top-6 -left-6 animate-float-delayed' },
  { name: 'Node.js', icon: 'nodejs/nodejs-original.svg', className: 'top-1/3 -right-8 animate-float-reverse' },
  { name: 'Docker', icon: 'docker/docker-original.svg', className: '-bottom-6 left-12 animate-float' },
]

export function HeroSection() {
  return (
    <section className="relative px-4 pb-20 pt-16 sm:px-8 sm:pt-28 lg:pb-28">
      {/* Glow meshes using new cyan/blue theme colors */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-[450px] w-[450px] rounded-full bg-[radial-gradient(circle,oklch(78.00%_0.1600_225.00/0.12),transparent_70%)]" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,oklch(78.00%_0.1600_225.00/0.08),transparent_70%)]" />

      <div className="mx-auto max-w-6xl relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Info Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <h1 className="animate-rise text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Juan Peñalver{' '}
              <RotatingText
                phrases={['Web & Integraciones', 'Interfaces Web3', 'Productos con IA', 'Automatización']}
                className="bg-gradient-to-r from-primary via-primary/80 to-indigo-400 bg-clip-text text-transparent"
              />
            </h1>

            <p className="animate-rise [animation-delay:120ms] mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Frontend Software Engineer especializado en React y arquitecturas modernas. Desarrollo aplicaciones escalables, creo productos con IA, automatizo procesos e integro APIs, ERPs y CRMs para transformar necesidades de negocio en soluciones eficientes y de alto rendimiento.
            </p>

            <div className="animate-rise [animation-delay:240ms] mt-8 flex flex-wrap items-center gap-4">
              <a href="#proyectos">
                <Button
                  size="lg"
                  className="gap-2 font-bold shadow-lg shadow-primary/10 transition-all hover:scale-105"
                  style={{
                    backgroundColor: 'oklch(78.00% 0.1600 225.00)',
                    color: 'oklch(15% 0.0300 225.00)'
                  }}
                >
                  Ver Proyectos
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
              <a href="#contacto">
                <Button size="lg" variant="outline" className="gap-2 border-border hover:bg-surface-secondary/40 font-semibold transition-all hover:scale-105">
                  Hablemos
                </Button>
              </a>
            </div>

            {/* Technologies quick summary */}
            <div className="animate-rise [animation-delay:360ms] mt-8 pt-6 border-t border-border/40 w-full grid grid-cols-3 gap-4 text-xs text-muted">
              <div>
                <span className="block font-bold text-foreground text-sm">Frontend</span>
                React · TypeScript · Tailwind CSS
              </div>
              <div>
                <span className="block font-bold text-foreground text-sm">Backend</span>
                Node.js · Java · SQL Server
              </div>
              <div>
                <span className="block font-bold text-foreground text-sm">DevOps & Sync</span>
                Docker · Azure DevOps · n8n
              </div>
            </div>
          </div>

          {/* Right Visual Column (Styled Professional Photo Avatar) */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            {/* Geometric decoration in background */}
            <div className="absolute inset-0 bg-foreground/5 rounded-full blur-3xl pointer-events-none" />

            {/* Image Frame Container */}
            <TiltFrame className="relative w-72 h-72 sm:w-80 sm:h-80 group animate-rise [animation-delay:120ms]">
              <div className="absolute inset-0 rounded-3xl bg-foreground/10 blur-2xl group-hover:bg-foreground/15 transition-all duration-500" />

              {/* The Photo Frame */}
              <div className="relative w-full h-full rounded-4xl border border-border/40 bg-background/20 backdrop-blur-sm transition-transform duration-500 hover:scale-[1.02] shadow-2xl overflow-hidden flex items-center justify-center p-2">
                {/* Imagen LCP: se prioriza y nunca se difiere.
                    TODO: el original es 2048x2048 (298 KB) para mostrarse a
                    320 px — reescalar a 640px. Ver MEJORAS.md */}
                <img
                  src="/profile.webp"
                  alt="Juan Peñalver, desarrollador web full stack en Murcia"
                  width={320}
                  height={320}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover rounded-[1.4rem]"
                />
                {/* Subtle overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent pointer-events-none" />
              </div>

              {/* Floating Tech Logos */}
              {floatingLogos.map(({ name, icon, className }) => (
                <div
                  key={name}
                  className={`absolute rounded-2xl bg-surface/80 border border-border/50 p-3 shadow-xl backdrop-blur-md flex items-center justify-center ${className}`}
                >
                  <img
                    src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}`}
                    alt={name}
                    width={32}
                    height={32}
                    loading="lazy"
                    decoding="async"
                    className="w-8 h-8 drop-shadow-sm"
                  />
                </div>
              ))}
            </TiltFrame>
          </div>
        </div>
      </div>
    </section>
  )
}
