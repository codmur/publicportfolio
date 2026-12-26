import type { PointerEvent } from 'react'
import { Card } from '@heroui/react'
import { Carousel } from '@heroui-pro/react'
import { ArrowUpRight, CodeXml } from 'lucide-react'
import { useT } from '#/i18n'
import type { Project } from '#/data/projects'

interface ProjectCardProps {
  project: Project
  onOpenGallery: (project: Project) => void
}

/** Guarda la posición del ratón para la luz de `.spotlight` (styles.css). */
function trackSpotlight(event: PointerEvent<HTMLDivElement>) {
  const box = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--spot-x', `${event.clientX - box.left}px`)
  event.currentTarget.style.setProperty('--spot-y', `${event.clientY - box.top}px`)
}

export function ProjectCard({ project, onOpenGallery }: ProjectCardProps) {
  const t = useT().projects
  const images = project.images ?? []

  return (
    <Card
      onPointerMove={trackSpotlight}
      className="spotlight relative border border-border/80 bg-surface shadow-sm hover:shadow-lg hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 flex flex-col h-full"
    >
      <Card.Header className="pt-6 px-6 pb-2 flex flex-col items-start">
        <Card.Title className="text-xl font-bold text-foreground leading-snug">
          {project.title}
        </Card.Title>
      </Card.Header>

      {images.length > 0 && (
        <div className="px-6 pb-4">
          <Carousel opts={{ loop: true }} type="modal">
            <Carousel.Content>
              {images.map((image) => (
                <Carousel.Item key={image.src}>
                  <button
                    type="button"
                    aria-label={`${t.enlarge}: ${project.title}, ${image.alt}`}
                    onClick={() => onOpenGallery(project)}
                    className="block w-full cursor-pointer overflow-hidden rounded-xl shadow-md border border-border/50 focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <img
                      alt=""
                      className="aspect-[16/10] w-full select-none object-cover object-top transition-transform duration-500 hover:scale-105"
                      draggable={false}
                      src={image.src}
                      width={1280}
                      height={800}
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                </Carousel.Item>
              ))}
            </Carousel.Content>
            {images.length > 1 && (
              <>
                <Carousel.Previous className="left-2 bg-background/50 hover:bg-background/80" />
                <Carousel.Next className="right-2 bg-background/50 hover:bg-background/80" />
              </>
            )}
          </Carousel>
        </div>
      )}

      <Card.Content className="px-6 py-2 flex-grow">
        <p className="text-base text-muted leading-relaxed mb-4">{project.description}</p>
        <p className="text-sm text-muted">{project.tags.join(' · ')}</p>
      </Card.Content>

      {(project.githubUrl || project.liveUrl) && (
        <Card.Footer className="relative z-[2] mt-auto flex items-center gap-6 px-6 pb-6 pt-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${t.open} ${project.title}`}
              className="flex items-center gap-1.5 text-base font-semibold text-brand underline-offset-4 hover:underline"
            >
              {t.openSite}
              <ArrowUpRight aria-hidden className="h-4 w-4" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-base font-semibold text-muted underline-offset-4 hover:text-foreground hover:underline"
            >
              <CodeXml aria-hidden className="h-4 w-4" />
              {t.code}
            </a>
          )}
        </Card.Footer>
      )}
    </Card>
  )
}
