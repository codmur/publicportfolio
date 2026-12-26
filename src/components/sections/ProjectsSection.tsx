import { useEffect, useState } from 'react'
import { Button, Modal } from '@heroui/react'
import { Carousel } from '@heroui-pro/react'
import { AnimatePresence, motion } from 'motion/react'
import { Reveal } from '#/components/motion/Reveal'
import { ProjectCard } from '#/components/sections/ProjectCard'
import { FeaturedProject } from '#/components/sections/FeaturedProject'
import { SectionHeading } from '#/components/sections/SectionHeading'
import {
  defaultProjects,
  projectFilters,
  type Project,
  type ProjectCategory,
  type ProjectFilter,
} from '#/data/projects'

/** Cuántos se ven de entrada; en el móvil menos, para no alargar la página. */
const PAGE_SIZE = 6
const PAGE_SIZE_MOBILE = 3

const featured = defaultProjects.filter((project) => project.highlights)
const others = defaultProjects.filter((project) => !project.highlights)
const filters = Object.keys(projectFilters) as ProjectFilter[]

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('Todos')
  const [showAll, setShowAll] = useState(false)

  // Un enlace a un proyecto oculto por el filtro o el límite lo muestra antes.
  useEffect(() => {
    const revealTarget = () => {
      const id = window.location.hash.slice(1)
      if (!others.some((project) => id === `proyecto-${project.id}`)) return
      if (document.getElementById(id)?.offsetParent) return
      setActiveFilter('Todos')
      setShowAll(true)
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    }
    revealTarget()
    window.addEventListener('hashchange', revealTarget)
    return () => window.removeEventListener('hashchange', revealTarget)
  }, [])

  const [selectedProjectForModal, setSelectedProjectForModal] = useState<Project | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const openGallery = (project: Project) => {
    setSelectedProjectForModal(project)
    setIsOpen(true)
  }
  const onOpenChange = (open: boolean) => setIsOpen(open)

  const categories: ProjectCategory[] | null = projectFilters[activeFilter]
  const filteredProjects = others.filter((p) => !categories || categories.includes(p.category))
  const displayedProjects = showAll ? filteredProjects : filteredProjects.slice(0, PAGE_SIZE)

  return (
    <section
      id="proyectos"
      className="scroll-mt-16 border-t border-border/40 bg-background px-4 py-20 sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Proyectos">
          Productos propios y webs para clientes. Varios están en línea: ábrelos y pruébalos.
        </SectionHeading>

        <div className="space-y-20 lg:space-y-28">
          {featured.map((project, index) => (
            <FeaturedProject
              key={project.id}
              project={project}
              flipped={index % 2 === 1}
              onOpenGallery={openGallery}
            />
          ))}
        </div>

        <Reveal className="mb-8 mt-24 flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-2xl font-bold tracking-tight text-foreground">Más proyectos</h3>
          <div role="group" aria-label="Filtrar proyectos" className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <Button
                key={filter}
                variant={activeFilter === filter ? 'primary' : 'outline'}
                aria-pressed={activeFilter === filter}
                onPress={() => setActiveFilter(filter)}
                className={
                  activeFilter === filter
                    ? 'bg-primary font-bold text-primary-foreground'
                    : 'border-border font-semibold text-muted hover:text-foreground'
                }
              >
                {filter}
              </Button>
            ))}
          </div>
        </Reveal>

        {/* Al filtrar, las tarjetas que siguen se recolocan y las demás se desvanecen. */}
        <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project, index) => (
              <motion.div
                key={project.id}
                data-reveal
                layout="position"
                id={`proyecto-${project.id}`}
                className={`h-full min-w-0 scroll-mt-24 ${!showAll && index >= PAGE_SIZE_MOBILE ? 'max-sm:hidden' : ''}`}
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

        {!showAll && filteredProjects.length > PAGE_SIZE_MOBILE && (
          <Reveal
            className={`mt-10 flex justify-center ${filteredProjects.length <= PAGE_SIZE ? 'sm:hidden' : ''}`}
          >
            <Button
              variant="outline"
              size="lg"
              className="border-border px-8 font-semibold text-foreground hover:bg-surface-secondary/40"
              onPress={() => setShowAll(true)}
            >
              Ver todos los proyectos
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
                    Cerrar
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
