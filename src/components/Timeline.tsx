import { Award, BookOpen } from 'lucide-react'
import { motion } from 'motion/react'
import { GrowingLine } from '#/components/motion/GrowingLine'
import { Reveal } from '#/components/motion/Reveal'

const experienceData = [
  {
    date: 'Septiembre 2026 – Actualidad',
    title: 'Programador Web3',
    company: 'Trustyfy',
    description: (
      <div className="text-sm text-muted leading-relaxed mt-2 space-y-1">
        <p>Desarrollo de la interfaz de la wallet en React y TypeScript: saldos, envíos, intercambios y tarjetas.</p>
        <p>Conexión de la aplicación con blockchain: enlace de wallets, lectura de datos de la cadena y firma de transacciones.</p>
      </div>
    ),
    active: true,
  },
  {
    date: '2024 – 2026',
    title: 'Desarrollador Web (Full Stack)',
    company: 'JNC · San Javier, Murcia',
    description: (
      <div className="text-sm text-muted leading-relaxed mt-2 space-y-1">
        <p>Administración y evolución del sistema interno de SAT mediante un CRM conectado con A3ERP.</p>
        <p>Desarrollo de aplicaciones empresariales a medida: CRM, gestión de avisos, picking, control horario y sistemas de contabilidad multiempresa.</p>
      </div>
    ),
    active: true,
  },
  {
    date: '2022 – Crecimiento y promoción',
    title: 'Desarrollador Middle',
    company: 'NTT Data · Remoto',
    description: (
      <div className="text-sm text-muted leading-relaxed mt-2 space-y-1">
        <p>Participé en uno de los proyectos más ambiciosos de la compañía, con nuevos cambios en la infraestructura.</p>
        <p>Presté soporte técnico y formación a diferentes áreas de la compañía.</p>
        <p>Obtuve un doble ascenso en poco más de un año, alcanzando la posición de Desarrollador Mid.</p>

      </div>
    ),
    active: true,
  },
  {
    date: '2021 – Inicio y Desarrollo Frontend',
    title: 'Desarrollador Web',
    company: 'NTT Data · Murcia',
    description: (
      <div className="text-sm text-muted leading-relaxed mt-2 space-y-1">
        <p>Me incorporé a un equipo de 15 desarrolladores de distintas partes de España para el mantenimiento de la web comercial de una de las multinacionales más grandes de españa en el sector de los carburantes y energias renovables.</p>
        <p>Responsable del mantenimiento y evolución de componentes React integrados sobre un CMS. Gestión de formularios internos y de su seguridad.</p>
      </div >
    ),
    active: true,
  },
]

const educationData = [
  {
    date: '2019 - 2021',
    title: 'Grado Superior en Desarrollo de Aplicaciones Web (DAW)',
    company: 'IES Dos Mares · San Pedro del Pinatar, Murcia',
    description: (
      <p className="text-sm text-muted leading-relaxed mt-2">
        Estudios enfocados en la programación estructurada de interfaces web, bases de datos relacionales, lenguajes de marcado y despliegue de aplicaciones sobre servidores.
      </p>
    ),
    active: true,
  },
  {
    date: '2018 - 2019',
    title: 'Grado Superior en Administración de sistemas informáticos (ASIR)',
    company: 'CIPF Carlos Tercero · Cartagena, Murcia',
    description: (
      <p className="text-sm text-muted leading-relaxed mt-2">
        Conocimientos en redes, sistemas, hardware, ofimática, seguridad y gestión de sistemas.(No finalizado)
      </p>
    ),
    active: true,
  },
]

export function Timeline() {
  return (
    <section id="timeline" className="px-4 py-20 sm:px-8 bg-background border-t border-border/40">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mb-12 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-primary font-mono">Trayectoria</span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mt-2">
            Experiencia & Educación
          </h2>
          <p className="mt-3 text-sm text-muted sm:text-base max-w-2xl mx-auto">
            Mi evolución profesional y académica en el mundo del desarrollo de software.
          </p>
        </Reveal>

        <div className="grid gap-12 md:grid-cols-2">
          {/* Experiencia Laboral */}
          <Reveal from="right">
            <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2.5">
              <Award className="h-5 w-5 text-primary" />
              Experiencia Profesional
            </h3>

            <GrowingLine>
              {experienceData.map((item, index) => (
                <div key={index} className="relative">
                  <motion.span
                    data-reveal
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: '0px 0px -20% 0px' }}
                    transition={{ type: 'spring', stiffness: 320, damping: 16 }}
                    className={`absolute -left-[21px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-background ${item.active ? 'bg-primary' : 'bg-border'}`}
                  />
                  <span className={`text-sm font-bold font-mono block ${item.active ? 'text-primary' : 'text-muted'}`}>
                    {item.date}
                  </span>
                  <h4 className="text-lg font-bold text-foreground mt-1">{item.title}</h4>
                  {item.company !== 'Transición' && (
                    <p className="text-sm text-muted font-semibold">{item.company}</p>
                  )}
                  {item.description}
                </div>
              ))}
            </GrowingLine>
          </Reveal>

          {/* Educación */}
          <Reveal from="left">
            <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2.5">
              <BookOpen className="h-5 w-5 text-primary" />
              Formación
            </h3>

            <GrowingLine>
              {educationData.map((item, index) => (
                <div key={index} className="relative">
                  <motion.span
                    data-reveal
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: '0px 0px -20% 0px' }}
                    transition={{ type: 'spring', stiffness: 320, damping: 16 }}
                    className={`absolute -left-[21px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-background ${item.active ? 'bg-primary' : 'bg-border'}`}
                  />
                  <span className={`text-sm font-bold font-mono block ${item.active ? 'text-primary' : 'text-muted'}`}>
                    {item.date}
                  </span>
                  <h4 className="text-lg font-bold text-foreground mt-1">{item.title}</h4>
                  <p className="text-sm text-muted font-semibold">{item.company}</p>
                  {item.description}
                </div>
              ))}
            </GrowingLine>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
