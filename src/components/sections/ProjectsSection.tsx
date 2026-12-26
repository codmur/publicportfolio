import { useState } from 'react'
import { Button, Modal } from '@heroui/react'
import { Carousel } from '@heroui-pro/react'
import { AnimatePresence, motion } from 'motion/react'
import { Reveal } from '#/components/motion/Reveal'
import { ProjectCard } from '#/components/sections/ProjectCard'
import { defaultProjects, projectCategories, type Project } from '#/data/projects'

const PAGE_SIZE = 9

export function ProjectsSection() {
  const [activeProjCategory, setActiveProjCategory] = useState('Todos')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const [selectedProjectForModal, setSelectedProjectForModal] = useState<Project | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const openGallery = (project: Project) => {
    setSelectedProjectForModal(project)
    setIsOpen(true)
  }
  const onOpenChange = (open: boolean) => setIsOpen(open)

  const handleCategoryChange = (cat: string) => {
    setActiveProjCategory(cat)
    setVisibleCount(PAGE_SIZE)
  }

  const filteredProjects = activeProjCategory === 'Todos'
    ? defaultProjects
    : defaultProjects.filter(p => p.category === activeProjCategory)

  const displayedProjects = filteredProjects.slice(0, visibleCount)

  return (
    <section id="proyectos" className="px-4 py-20 sm:px-8 bg-background border-t border-border/40">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-primary font-mono">Portfolio</span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mt-2">
            Proyectos & Integraciones
          </h2>
          <p className="mt-2 text-sm text-muted">
            Productos propios, webs para clientes e integraciones con sistemas de empresa.
          </p>
        </Reveal>

        {/* Project Filters */}
        <Reveal className="flex flex-wrap gap-2 mb-8">
          {['Todos', ...projectCategories].map(cat => (
            <Button
              key={cat}
              size="sm"
              variant={activeProjCategory === cat ? 'primary' : 'outline'}
              aria-pressed={activeProjCategory === cat}
              onPress={() => handleCategoryChange(cat)}
              className={`font-semibold transition-all ${activeProjCategory === cat
                ? 'bg-primary text-primary-foreground font-bold'
                : 'border-border text-muted hover:text-foreground'
                }`}
            >
              {cat}
            </Button>
          ))}
        </Reveal>

        {/* Al filtrar, las tarjetas que siguen se recolocan y las demás se desvanecen. */}
        <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project, index) => (
              <motion.div
                key={project.id}
                data-reveal
                layout="position"
                className="h-full min-w-0"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.5,
                    delay: (index % 3) * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  },
                }}
                viewport={{ once: true, amount: 0.1 }}
                exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
              >
                <ProjectCard project={project} onOpenGallery={openGallery} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {visibleCount < filteredProjects.length && (
          <Reveal className="mt-10 flex justify-center">
            <Button
              variant="outline"
              size="lg"
              className="border-border text-foreground hover:bg-surface-secondary/40 font-semibold px-8"
              onPress={() => setVisibleCount(prev => prev + PAGE_SIZE)}
            >
              Cargar más proyectos
            </Button>
          </Reveal>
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
