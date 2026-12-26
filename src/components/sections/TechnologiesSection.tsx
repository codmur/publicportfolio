import { useState } from 'react'
import { Button, Card, Chip } from '@heroui/react'
import { Reveal } from '#/components/motion/Reveal'
import { technologies, type Technology } from '#/data/technologies'

function TechCard({ tech, index }: { tech: Technology, index: number }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    // Card no expone `isPressable`/`onPress` en HeroUI v3: se hace accesible a
    // mano para que la tarjeta siga siendo operable por teclado.
    <Reveal className="h-full" delay={(index % 4) * 0.06}>
      <Card
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setIsOpen(!isOpen)
          }
        }}
        className="cursor-pointer border border-border/60 bg-surface shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 h-full w-full"
      >
        <Card.Content className="p-4 flex flex-col justify-center items-center text-center gap-2 w-full h-full">
          <div className="flex gap-3 justify-center items-center mb-1">
            {tech.icons.map((url) => (
              <img
                key={url}
                src={url}
                alt={tech.name}
                width={32}
                height={32}
                loading="lazy"
                decoding="async"
                className={`w-8 h-8 object-contain drop-shadow-sm ${tech.mono ? 'dark:invert' : ''}`}
              />
            ))}
          </div>
          <h3 className="text-sm font-bold text-foreground leading-tight">{tech.name}</h3>

          <div className="flex flex-wrap justify-center gap-1.5 mt-1">
            <Chip size="sm" variant="soft" color="accent" className="text-[9px] h-5 px-1.5">{tech.level}</Chip>
            <Chip size="sm" variant="soft" color="default" className="text-[9px] h-5 px-1.5">{tech.category}</Chip>
          </div>

          {isOpen && (
            <div className="mt-3 pt-3 border-t border-border/40 w-full animate-fadeIn text-left">
              <p className="text-xs text-muted leading-relaxed">{tech.desc}</p>
            </div>
          )}
        </Card.Content>
      </Card>
    </Reveal>
  )
}

export function TechnologiesSection() {
  const [activeTechCategory, setActiveTechCategory] = useState('Todos')

  const filteredTechs = activeTechCategory === 'Todos'
    ? technologies
    : technologies.filter(t => t.category === activeTechCategory)

  return (
    <section id="tecnologias" className="px-4 py-20 sm:px-8 border-t border-border/40 bg-surface-secondary/20 relative">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mb-12 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-primary font-mono">Competencias Técnicas</span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mt-2">
            Habilidades & Stack Tecnológico
          </h2>
          <p className="mt-3 text-sm text-muted sm:text-base max-w-2xl mx-auto">
            Especializado en la creación de aplicaciones funcionales e integraciones limpias utilizando tecnologías modernas.
          </p>
        </Reveal>

        <div className="flex flex-col gap-8 mt-10">
          {/* Category Filters */}
          <Reveal className="flex flex-wrap justify-center gap-2">
            {['Todos', 'Frontend', 'Backend', 'Bases de Datos', 'DevOps', 'IA', 'Web3', 'Automatización', 'Colaboración'].map(cat => (
              <Button
                key={cat}
                size="sm"
                variant={activeTechCategory === cat ? 'primary' : 'outline'}
                onPress={() => setActiveTechCategory(cat)}
                className={`font-semibold transition-all ${activeTechCategory === cat
                  ? 'bg-primary text-primary-foreground font-bold'
                  : 'border-border text-muted hover:text-foreground'
                  }`}
              >
                {cat}
              </Button>
            ))}
          </Reveal>

          {/* Tech Cards Grid */}
          <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            {filteredTechs.map((tech, index) => (
              <TechCard key={tech.name} tech={tech} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
