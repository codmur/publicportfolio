import { motion } from 'motion/react'
import { GrowingLine } from '#/components/motion/GrowingLine'
import { Reveal } from '#/components/motion/Reveal'
import { SectionHeading } from '#/components/sections/SectionHeading'

interface Entry {
  date: string
  title: string
  place: string
  text: string
}

const experience: Entry[] = [
  {
    date: 'Septiembre 2026 – hoy',
    title: 'Programador Web3',
    place: 'Trustyfy',
    text: 'Desarrollo la interfaz de la wallet (saldos, envíos, intercambios y tarjetas) y la conecto con blockchain para leer datos y firmar transacciones.',
  },
  {
    date: '2024 – 2026',
    title: 'Desarrollador full stack',
    place: 'JNC · San Javier, Murcia',
    text: 'Llevé el sistema interno de asistencia técnica, conectado con A3ERP, y creé aplicaciones a medida: CRM, preparación de pedidos, control horario y contabilidad.',
  },
  {
    date: '2022 – 2024',
    title: 'Desarrollador Middle',
    place: 'NTT Data · Remoto',
    text: 'Dos ascensos en poco más de un año. También di soporte y formación a otras áreas de la compañía.',
  },
  {
    date: '2021 – 2022',
    title: 'Desarrollador web',
    place: 'NTT Data · Murcia',
    text: 'Componentes React para la web comercial de una multinacional de la energía, en un equipo de 15 personas.',
  },
]

const education: Entry[] = [
  {
    date: '2019 – 2021',
    title: 'Grado Superior en Desarrollo de Aplicaciones Web',
    place: 'IES Dos Mares · San Pedro del Pinatar, Murcia',
    text: 'Interfaces, bases de datos y despliegue de aplicaciones.',
  },
  {
    date: '2018 – 2019',
    title: 'Administración de Sistemas Informáticos (sin finalizar)',
    place: 'CIPF Carlos Tercero · Cartagena, Murcia',
    text: 'Redes, sistemas y seguridad.',
  },
]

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
  return (
    <section
      id="timeline"
      className="scroll-mt-16 border-t border-border/40 bg-surface-secondary/30 px-4 py-20 sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Mi trayectoria">
          De mantener la web de una multinacional a crear productos propios y trabajar en Web3.
        </SectionHeading>

        <div className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h3 className="mb-6 text-lg font-bold text-foreground">Experiencia</h3>
            <Entries items={experience} />
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <h3 className="mb-6 text-lg font-bold text-foreground">Formación</h3>
            <Entries items={education} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
