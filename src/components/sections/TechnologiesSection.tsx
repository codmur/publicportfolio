import { Reveal } from '#/components/motion/Reveal'
import { technologyGroups } from '#/data/technologies'
import { SectionHeading } from './SectionHeading'

export function TechnologiesSection() {
  return (
    <section
      id="tecnologias"
      className="scroll-mt-16 border-t border-border/40 px-4 py-20 sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Tecnologías que uso">
          Las que tengo entre manos y para qué uso cada una.
        </SectionHeading>

        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {technologyGroups.map(({ title, items }, index) => (
            <Reveal key={title} delay={index * 0.08}>
              <h3 className="border-b border-border pb-3 text-lg font-bold text-foreground">
                {title}
              </h3>
              <ul className="mt-5 space-y-5">
                {items.map(({ name, desc, icon, mono }) => (
                  <li key={name} className="flex items-start gap-3">
                    <img
                      src={icon}
                      alt=""
                      width={28}
                      height={28}
                      loading="lazy"
                      decoding="async"
                      className={`mt-0.5 h-7 w-7 shrink-0 object-contain ${mono ? 'dark:invert' : ''}`}
                    />
                    <div>
                      <p className="text-base font-semibold leading-snug text-foreground">{name}</p>
                      <p className="mt-0.5 text-sm text-muted">{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
