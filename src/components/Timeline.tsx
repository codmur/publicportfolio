import { Award, BookOpen } from 'lucide-react'

const experienceData = [
  {
    date: '2024 – Actualidad',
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
        <div className="mb-12 text-center" data-aos="fade-up">
          <span className="text-xs font-bold uppercase tracking-widest text-primary font-mono">Trayectoria</span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mt-2">
            Experiencia & Educación
          </h2>
          <p className="mt-3 text-sm text-muted sm:text-base max-w-2xl mx-auto">
            Mi evolución profesional y académica en el mundo del desarrollo de software.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-2">
          {/* Experiencia Laboral */}
          <div data-aos="fade-right">
            <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2.5">
              <Award className="h-5 w-5 text-primary" />
              Experiencia Profesional
            </h3>

            <div className="space-y-8 relative pl-4 border-l border-border/80">
              {experienceData.map((item, index) => (
                <div key={index} className="relative">
                  <span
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
            </div>
          </div>

          {/* Educación */}
          <div data-aos="fade-left">
            <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2.5">
              <BookOpen className="h-5 w-5 text-primary" />
              Formación
            </h3>

            <div className="space-y-8 relative pl-4 border-l border-border/80">
              {educationData.map((item, index) => (
                <div key={index} className="relative">
                  <span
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
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
