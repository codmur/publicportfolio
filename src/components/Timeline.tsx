import { motion } from 'motion/react'
import { GrowingLine } from '#/components/motion/GrowingLine'
import { Reveal } from '#/components/motion/Reveal'
import { useT } from '#/i18n'
import { SectionHeading } from '#/components/sections/SectionHeading'

interface Entry {
  date: string
  title: string
  place: string
  text: string
}

function Entries({ items }: { items: Entry[] }) {
  return (
    <GrowingLine>
      {items.map(({ date, title, place, text }) => (
        <div key={date + title} className="relative">
          <motion.span
            data-reveal
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: '0px 0px -20% 0px' }}
            transition={{ type: 'spring', stiffness: 320, damping: 16 }}
            className="absolute -left-[21px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-background bg-primary"
          />
          <p className="text-base font-semibold text-brand">{date}</p>
          <h4 className="mt-1 text-xl font-bold text-foreground">{title}</h4>
          <p className="text-base font-medium text-foreground/80">{place}</p>
          <p className="mt-2 text-base leading-relaxed text-muted">{text}</p>
        </div>
      ))}
    </GrowingLine>
  )
}

export function Timeline() {
  const t = useT().timeline

  return (
    <section
      id="timeline"
      className="scroll-mt-16 border-t border-border/40 bg-surface-secondary/30 px-4 py-20 sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading title={t.title}>{t.text}</SectionHeading>

        <div className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h3 className="mb-6 text-lg font-bold text-foreground">{t.experienceTitle}</h3>
            <Entries items={t.experience} />
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <h3 className="mb-6 text-lg font-bold text-foreground">{t.educationTitle}</h3>
            <Entries items={t.education} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
