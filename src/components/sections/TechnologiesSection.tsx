import { useState } from 'react'
import { Button, Card, Chip } from '@heroui/react'
import { technologies } from '#/data/technologies'

function TechCard({ tech, index }: { tech: typeof technologies[0], index: number }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Card
      isPressable
      onPress={() => setIsOpen(!isOpen)}
      className="border border-border/60 bg-surface shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 h-full w-full"
      data-aos="fade-up"
      data-aos-delay={index * 50}
    >
      <Card.Content className="p-4 flex flex-col justify-center items-center text-center gap-2 w-full h-full">
        <div className="flex gap-3 justify-center items-center mb-1">
          {tech.icons.map((url, i) => (
            <img key={i} src={url} alt={tech.name} className="w-8 h-8 object-contain drop-shadow-sm" />
          ))}
        </div>
        <h4 className="text-sm font-bold text-foreground leading-tight">{tech.name}</h4>
        
        <div className="flex flex-wrap justify-center gap-1.5 mt-1">
          <Chip size="sm" variant="flat" color="primary" className="text-[9px] h-5 px-1.5">{tech.level}</Chip>
          <Chip size="sm" variant="flat" color="default" className="text-[9px] h-5 px-1.5">{tech.category}</Chip>
        </div>

        {isOpen && (
          <div className="mt-3 pt-3 border-t border-border/40 w-full animate-fadeIn text-left">
            <p className="text-xs text-muted leading-relaxed">{tech.desc}</p>
          </div>
        )}
      </Card.Content>
    </Card>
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
        <div className="mb-12 text-center" data-aos="fade-up">
          <span className="text-xs font-bold uppercase tracking-widest text-primary font-mono">Competencias Técnicas</span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mt-2">
            Habilidades & Stack Tecnológico
          </h2>
          <p className="mt-3 text-sm text-muted sm:text-base max-w-2xl mx-auto">
            Especializado en la creación de aplicaciones funcionales e integraciones limpias utilizando tecnologías modernas.
          </p>
        </div>

        <div className="flex flex-col gap-8 mt-10">
          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2" data-aos="fade-up">
            {['Todos', 'Frontend', 'Backend', 'Bases de Datos', 'DevOps', 'Automatización', 'Colaboración'].map(cat => (
              <Button
                key={cat}
                size="sm"
                variant={activeTechCategory === cat ? 'solid' : 'outline'}
                onPress={() => setActiveTechCategory(cat)}
                className={`font-semibold transition-all ${activeTechCategory === cat
                  ? 'bg-primary text-primary-foreground font-bold'
                  : 'border-border text-muted hover:text-foreground'
                  }`}
              >
                {cat}
              </Button>
            ))}
          </div>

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
