import type { PointerEvent } from 'react'
import { Card } from '@heroui/react'
import { Carousel } from '@heroui-pro/react'
import { CodeXml, ExternalLink as LinkIcon, Lock } from 'lucide-react'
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
  const images = project.images ?? []

  return (
    <Card
      onPointerMove={trackSpotlight}
      className="spotlight relative border border-border/80 bg-surface shadow-sm hover:shadow-lg hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 flex flex-col h-full"
    >
      <Card.Header className="pt-6 px-6 pb-2 flex flex-col items-start">
        <span className="inline-block bg-primary/10 text-primary text-xs font-mono font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wide border border-primary/20">
          {project.category}
        </span>
        <Card.Title className="text-xl font-bold text-foreground mt-2 leading-snug">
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
                    aria-label={`Ampliar: ${project.title}, ${image.alt}`}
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
        <p className="text-sm text-muted leading-relaxed mb-4">{project.description}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs bg-surface-secondary px-2.5 py-1 rounded-md text-muted font-medium border border-border/40"
            >
              {tag}
            </span>
          ))}
        </div>
      </Card.Content>

      <Card.Footer className="relative z-[2] px-6 py-4 border-t border-border/40 bg-surface-secondary/10 flex items-center justify-between mt-auto">
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-sm text-muted hover:text-foreground no-underline font-semibold"
          >
            <CodeXml className="h-4 w-4" />
            Ver código
          </a>
        ) : (
          <span className="flex items-center gap-1.5 text-sm text-muted font-semibold">
            <Lock className="h-3.5 w-3.5" />
            Código privado
          </span>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Ver ${project.title} en vivo`}
            className="group/link flex items-center gap-1.5 text-sm text-primary hover:underline no-underline font-semibold"
          >
            Ver en vivo
            <LinkIcon className="h-4 w-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
          </a>
        )}
      </Card.Footer>
    </Card>
  )
}
