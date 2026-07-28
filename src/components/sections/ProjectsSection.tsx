import { useState } from 'react'
import { Button, Card, Modal } from '@heroui/react'
import { Carousel } from '@heroui-pro/react'
import { CodeXml, ExternalLink as LinkIcon, Lock } from 'lucide-react'
import { defaultProjects, type Project } from '#/data/projects'

export function ProjectsSection() {
  const [activeProjCategory, setActiveProjCategory] = useState('Todos')
  const [visibleCount, setVisibleCount] = useState(6)

  const [selectedProjectForModal, setSelectedProjectForModal] = useState<Project | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const onOpen = () => setIsOpen(true)
  const onOpenChange = (open: boolean) => setIsOpen(open)

  const handleCategoryChange = (cat: string) => {
    setActiveProjCategory(cat)
    setVisibleCount(6)
  }

  const filteredProjects = activeProjCategory === 'Todos'
    ? defaultProjects
    : defaultProjects.filter(p => p.category === activeProjCategory)

  const displayedProjects = filteredProjects.slice(0, visibleCount)

  return (
    <section id="proyectos" className="px-4 py-20 sm:px-8 bg-background border-t border-border/40">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-left" data-aos="fade-up">
          <span className="text-xs font-bold uppercase tracking-widest text-primary font-mono">Portfolio</span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mt-2">
            Proyectos & Integraciones
          </h2>
          <p className="mt-2 text-sm text-muted">
            Una selección de desarrollos web e integraciones de bases de datos empresariales.
          </p>
        </div>

        {/* Project Filters */}
        <div className="flex flex-wrap gap-2 mb-8" data-aos="fade-up">
          {['Todos', 'Frontend', 'Backend', 'Full Stack', 'Automatización', 'Mobile'].map(cat => (
            <Button
              key={cat}
              size="sm"
              variant={activeProjCategory === cat ? 'primary' : 'outline'}
              onPress={() => handleCategoryChange(cat)}
              className={`font-semibold transition-all ${activeProjCategory === cat
                ? 'bg-primary text-primary-foreground font-bold'
                : 'border-border text-muted hover:text-foreground'
                }`}
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayedProjects.map((project, index) => (
            <Card
              key={project.id}
              className="border border-border/80 bg-surface shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col h-full"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <Card.Header className="pt-6 px-6 pb-2 justify-between items-start flex gap-4">
                <div>
                  <span className="inline-block bg-primary/10 text-primary text-xs font-mono font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wide border border-primary/20">
                    {project.category}
                  </span>
                  <Card.Title className="text-xl font-bold text-foreground mt-2 leading-snug">
                    {project.title}
                  </Card.Title>
                </div>
              </Card.Header>

              {project.images && project.images.length > 0 && (
                <div className="px-6 pb-4">
                  <Carousel opts={{ loop: true }} type="modal">
                    <Carousel.Content>
                      {project.images.map((image, i) => (
                        <Carousel.Item key={image.src}>
                          <div className="overflow-hidden rounded-xl shadow-md border border-border/50">
                            <img
                              alt={`${project.title} — ${image.alt}`}
                              className="aspect-[16/10] w-full select-none object-cover transition-transform duration-500 hover:scale-105 cursor-pointer"
                              draggable={false}
                              src={image.src}
                              loading={index < 3 && i === 0 ? undefined : 'lazy'}
                              decoding="async"
                              onClick={() => {
                                setSelectedProjectForModal(project)
                                onOpen()
                              }}
                            />
                          </div>
                        </Carousel.Item>
                      ))}
                    </Carousel.Content>
                    <Carousel.Previous className="left-2 bg-background/50 hover:bg-background/80" />
                    <Carousel.Next className="right-2 bg-background/50 hover:bg-background/80" />
                  </Carousel>
                </div>
              )}

              <Card.Content className="px-6 py-2 flex-grow">
                <p className="text-sm text-muted leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs bg-surface-secondary px-2.5 py-1 rounded-md text-muted font-medium border border-border/40">
                      {tag}
                    </span>
                  ))}
                </div>
              </Card.Content>

              <Card.Footer className="px-6 py-4 border-t border-border/40 bg-surface-secondary/10 flex items-center justify-between mt-auto">
                <span
                  className="flex items-center gap-1.5 text-sm text-muted/50 cursor-not-allowed font-semibold"
                  title="Repositorio Privado"
                >
                  <Lock className="h-3.5 w-3.5" />
                  Código Privado
                </span>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-sm text-primary hover:underline no-underline font-semibold"
                >
                  Ver Demo
                  <LinkIcon className="h-4 w-4" />
                </a>
              </Card.Footer>
            </Card>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16 border border-dashed border-border rounded-2xl bg-surface/50">
            <CodeXml className="h-10 w-10 text-muted mx-auto mb-3" />
            <p className="text-sm font-semibold text-foreground">No hay proyectos subidos en esta categoría.</p>
            <p className="text-xs text-muted mt-1">Pulsa en 'Subir Proyecto' para subir el tuyo.</p>
          </div>
        )}

        {visibleCount < filteredProjects.length && (
          <div className="mt-10 flex justify-center" data-aos="fade-up">
            <Button
              variant="outline"
              size="lg"
              className="border-border text-foreground hover:bg-surface-secondary/40 font-semibold px-8"
              onPress={() => setVisibleCount(prev => prev + 6)}
            >
              Cargar más proyectos
            </Button>
          </div>
        )}

        {/* Fullscreen Gallery Modal */}
        <Modal>
          <Modal.Backdrop
            variant="blur"
            isOpen={isOpen}
            onOpenChange={(open) => {
              onOpenChange(open)
              if (!open) {
                // Clear the project after the closing animation (approx 300ms)
                setTimeout(() => setSelectedProjectForModal(null), 300)
              }
            }}
          >
            <Modal.Container placement="center">
              <Modal.Dialog className="sm:max-w-[90vw]">
                <Modal.CloseTrigger className="absolute right-4 top-4 z-50 bg-default-100 hover:bg-default-200 text-foreground backdrop-blur-md rounded-full border border-border" />

                <Modal.Header className="border-b border-border/40 pb-4">
                  <Modal.Heading className="text-xl font-bold text-foreground">
                    {selectedProjectForModal?.title || "Galería del Proyecto"}
                  </Modal.Heading>
                  <p className="text-sm text-muted mt-1">{selectedProjectForModal?.category}</p>
                </Modal.Header>

                <Modal.Body className="p-4 sm:p-6 overflow-hidden flex flex-col items-center justify-center">
                  {selectedProjectForModal && selectedProjectForModal.images && (
                    <div className="w-full h-full flex items-center justify-center">
                      <Carousel opts={{ loop: true }} className="w-full">
                        <Carousel.Content>
                          {selectedProjectForModal.images.map((image) => (
                            <Carousel.Item key={image.src}>
                              <div className="flex items-center justify-center h-[50vh] sm:h-[65vh]">
                                <img
                                  alt={`${selectedProjectForModal.title} — ${image.alt}`}
                                  className="max-h-full max-w-full object-contain rounded-lg border border-border/20 shadow-md"
                                  draggable={false}
                                  src={image.src}
                                  decoding="async"
                                />
                              </div>
                            </Carousel.Item>
                          ))}
                        </Carousel.Content>
                        <Carousel.Previous className="left-2 sm:left-4 bg-background/90 hover:bg-background border-border" />
                        <Carousel.Next className="right-2 sm:right-4 bg-background/90 hover:bg-background border-border" />
                      </Carousel>
                    </div>
                  )}
                </Modal.Body>

                <Modal.Footer className="border-t border-border/40 pt-4 flex justify-end">
                  <Button
                    variant="secondary"
                    className="font-semibold text-foreground hover:bg-surface-secondary"
                    onPress={() => onOpenChange(false)}
                  >
                    Cerrar Galería
                  </Button>
                </Modal.Footer>

              </Modal.Dialog>
            </Modal.Container>
          </Modal.Backdrop>
        </Modal>

      </div>
    </section>
  )
}
