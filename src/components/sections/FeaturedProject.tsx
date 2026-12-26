import { ArrowUpRight, Check, Images } from 'lucide-react'
import { Reveal } from '#/components/motion/Reveal'
import { useT } from '#/i18n'
import type { Project } from '#/data/projects'

interface Props {
  project: Project
  /** Pone la imagen a la derecha, para alternar. */
  flipped: boolean
  onOpenGallery: (project: Project) => void
}

/** Proyecto destacado: imagen grande y lo que aporta, en tres puntos. */
export function FeaturedProject({ project, flipped, onOpenGallery }: Props) {
  const t = useT().projects
  const { title, summary, highlights = [], images = [], tags, liveUrl } = project
  const [cover] = images

  return (
    <article
      id={`proyecto-${project.id}`}
      className="grid scroll-mt-24 items-center gap-8 lg:grid-cols-12 lg:gap-12"
    >
      <Reveal
        from={flipped ? 'left' : 'right'}
        className={`lg:col-span-7 ${flipped ? 'lg:order-2' : ''}`}
      >
        <button
          type="button"
          onClick={() => onOpenGallery(project)}
          aria-label={`${t.seeShots} ${title}`}
          className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl border border-border shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <img
            src={cover.src}
            alt=""
            width={1280}
            height={800}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
          {images.length > 1 && (
            <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1.5 text-sm font-medium text-white">
              <Images aria-hidden className="h-4 w-4" />
              {images.length} {t.shots}
            </span>
          )}
        </button>
      </Reveal>

      <Reveal className="lg:col-span-5" delay={0.1}>
        <h3 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{title}</h3>
        <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">{summary}</p>
        <ul className="mt-5 space-y-2.5">
          {highlights.map((item) => (
            <li key={item} className="flex items-start gap-3 text-base text-foreground">
              <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-brand" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-muted">{tags.join(' · ')}</p>
        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-1.5 text-base font-semibold text-brand underline-offset-4 hover:underline"
          >
            {t.open} {title}
            <ArrowUpRight aria-hidden className="h-4 w-4" />
          </a>
        )}
      </Reveal>
    </article>
  )
}
