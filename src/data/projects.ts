export interface ProjectImage {
  alt: string
  src: string
}

export const projectCategories = [
  'IA',
  'Full Stack',
  'Frontend',
  'Backend',
  'Automatización',
  'Mobile',
] as const

export type ProjectCategory = (typeof projectCategories)[number]

export interface Project {
  id: string
  title: string
  description: string
  category: ProjectCategory
  tags: string[]
  /** Sólo si el repositorio es público. */
  githubUrl?: string
  /** Sólo si hay una versión publicada: sin ella no se muestra el enlace. */
  liveUrl?: string
  images?: ProjectImage[]
}

/** Captura local de 1280×800 en `public/projects`. */
const shot = (file: string, alt: string): ProjectImage => ({
  alt,
  src: `/projects/${file}.webp`,
})

const n8nImages = [
  { alt: "Captura 1", src: "https://res.cloudinary.com/dtdpzsppb/image/upload/f_auto,q_auto,w_1280/v1783597389/n8n.png" },
  {
    alt: "Captura 2", src: "https://res.cloudinary.com/dtdpzsppb/image/upload/f_auto,q_auto,w_1280/v1783598995/Captura_de_pantalla_2026-07-09_140850_bis1tm.png"
  },
  {
    alt: "Captura 3", src: "https://res.cloudinary.com/dtdpzsppb/image/upload/f_auto,q_auto,w_1280/v1783598994/Captura_de_pantalla_2026-07-09_140832_zttyzh.png"
  },
]

const apiRestNode = [
  { alt: "Captura 1", src: "https://res.cloudinary.com/dtdpzsppb/image/upload/f_auto,q_auto,w_1280/v1783600258/Captura_de_pantalla_2026-07-09_143036_zg1pfb.png" },

]

const crmSat = [
  { alt: "Captura 1", src: "https://res.cloudinary.com/dtdpzsppb/image/upload/f_auto,q_auto,w_1280/v1783603792/kanban10_ghfzsc.webp" }
]

const pickingImage = [
  { alt: "Captura 1", src: "https://res.cloudinary.com/dtdpzsppb/image/upload/f_auto,q_auto,w_1280/v1783603750/Captura_de_pantalla_2026-07-09_151635_az5bhr.png" },
  { alt: "Captura 2", src: "https://res.cloudinary.com/dtdpzsppb/image/upload/f_auto,q_auto,w_1280/v1783603777/Captura_de_pantalla_2026-07-09_151643_o1j7bw.png" },
  { alt: "Captura 3", src: "https://res.cloudinary.com/dtdpzsppb/image/upload/f_auto,q_auto,w_1280/v1783603749/Captura_de_pantalla_2026-07-09_151651_vd10e8.png" },
]

export const defaultProjects: Project[] = [
  {
    id: 'hodlienda',
    title: 'Hodlienda',
    description:
      'Calculadora de criptomonedas para la Renta en España. Importa el historial de Binance, Kraken, Coinbase o Bit2Me, aplica FIFO y dice qué poner en cada casilla. El cálculo se hace en el navegador.',
    category: 'Frontend',
    tags: ['React', 'TypeScript', 'HeroUI', 'Three.js', 'Docker'],
    liveUrl: 'https://hodlienda.p3n4lv3r.es',
    images: [
      shot('hodlienda-landing', 'Portada de la web de presentación'),
      shot('hodlienda-resumen', 'Resumen anual con datos de ejemplo'),
      shot('hodlienda-declarar', 'Guía para declarar paso a paso'),
      shot('hodlienda-privacidad', 'Escena 3D de la sección de privacidad'),
    ],
  },
  {
    id: 'findyourpilot',
    title: 'FindYourPilot',
    description:
      'Mapa de servicios de pilotos de dron en España. El cliente busca por zona y categoría y contacta directamente con el piloto, que publica sus propios servicios.',
    category: 'Full Stack',
    tags: ['TanStack Start', 'PocketBase', 'MapLibre', 'Capacitor', 'Playwright'],
    liveUrl: 'https://findyourpilot.es/',
    images: [
      shot('findyourpilot-mapa', 'Mapa de servicios'),
      shot('findyourpilot-registro', 'Registro de pilotos'),
    ],
  },
  {
    id: 'rag',
    title: 'Asistente RAG para webs',
    description:
      'Chat que responde usando sólo la documentación de cada web y cita sus fuentes. API con búsqueda híbrida, reranking y respuestas en streaming, más un widget que se inserta con una etiqueta script.',
    category: 'IA',
    tags: ['Claude API', 'Fastify', 'PostgreSQL', 'pgvector', 'React'],
    images: [shot('rag-chat', 'Respuesta de prueba con tabla y fuentes citadas')],
  },
  {
    id: 'arteqr',
    title: 'arteqr',
    description:
      'Generador de códigos QR artísticos: esconde el código en una escena creada con IA y comprueba automáticamente que se puede escanear antes de darla por buena.',
    category: 'IA',
    tags: ['Python', 'OpenCV', 'fal.ai'],
    images: [shot('arteqr-galeria', 'Galería de códigos QR generados')],
  },
  {
    id: 'conversation-ai',
    title: 'Conversation AI',
    description:
      'PWA para grabar conversaciones, ver el texto en directo y obtener un resumen con decisiones, tareas y fechas. Se instala en móvil y escritorio.',
    category: 'IA',
    tags: ['React', 'PWA', 'Express', 'PostgreSQL', 'OpenAI'],
    images: [shot('conversation-ai-acceso', 'Pantalla de acceso')],
  },
  {
    id: 'bgremover',
    title: 'BgRemover',
    description:
      'Quita el fondo de una imagen con IA: la subes, se recorta sola y la descargas con fondo transparente o de color. En español e inglés.',
    category: 'IA',
    tags: ['TanStack Start', 'Supabase', 'HeroUI', 'Paraglide'],
    githubUrl: 'https://github.com/codmur/removebackgroung',
    liveUrl: 'https://bgremove.p3n4lv3r.es/',
    images: [shot('bgremover-portada', 'Portada con comparador de antes y después')],
  },
  {
    id: 'grepevic',
    title: 'GREPEVIC',
    description:
      'Web corporativa para una constructora de San Pedro del Pinatar, en español e inglés, con páginas por servicio, fotos reales de obra y formulario de presupuesto.',
    category: 'Frontend',
    tags: ['TanStack Start', 'HeroUI', 'Motion', 'SEO local', 'i18n'],
    images: [
      shot('grepevic-portada', 'Portada'),
      shot('grepevic-servicios', 'Servicios de la constructora'),
    ],
  },
  {
    id: 'victoria-seguros',
    title: 'Victoria Seguros',
    description:
      'Web de captación para una corredora de seguros, con una página por ramo, petición de precio y un trabajo a fondo de SEO y rendimiento.',
    category: 'Frontend',
    tags: ['TanStack Start', 'Tailwind CSS', 'SEO', 'Rendimiento'],
    liveUrl: 'https://victoriaseguros.es/',
    images: [
      shot('victoria-portada', 'Portada'),
      shot('victoria-seguros', 'Ramos de seguro disponibles'),
    ],
  },
  {
    id: 'esthelia',
    title: 'Esthelia Eventos',
    description:
      'Web para una organizadora de bodas, comuniones y eventos de empresa, con identidad propia, galería por tipo de evento y modo claro y oscuro.',
    category: 'Frontend',
    tags: ['TanStack Start', 'HeroUI', 'Tailwind CSS', 'UI/UX'],
    liveUrl: 'https://estheliaeventos.com/',
    images: [shot('esthelia-portada', 'Portada')],
  },
  {
    id: 'n8n',
    title: 'Sistemas de Automatización (n8n)',
    description:
      'Automatización de flujos de integración de datos empresariales y orquestación de tareas complejas.',
    category: 'Automatización',
    tags: ['n8n', 'APIs', 'Webhooks', 'RAG'],
    images: n8nImages,
  },
  {
    id: 'crm-sat',
    title: 'CRM para Equipos de SAT',
    description:
      'Sistema de gestión de clientes y seguimiento de incidencias para equipos de Servicio de Asistencia Técnica (SAT).',
    category: 'Backend',
    tags: ['CRM', 'Gestión', 'Node.js'],
    images: crmSat,
  },
  {
    id: 'inventario',
    title: 'Inventario (Mobile)',
    description: 'Aplicación móvil para la gestión de inventario y picking en almacén.',
    category: 'Mobile',
    tags: ['Mobile', 'Gestión', 'Picking'],
    images: pickingImage,
  },
  {
    id: 'vencimientos',
    title: 'Alerta de Vencimiento de Contratos',
    description:
      'Servicio automatizado que notifica sobre vencimientos de contratos mediante WhatsApp y correo electrónico.',
    category: 'Automatización',
    tags: ['WhatsApp API', 'Mailing', 'Cron'],
  },
  {
    id: 'correo',
    title: 'API de Envío de Correo',
    description:
      'Servicio de integración para el envío masivo y transaccional de correos electrónicos mediante proveedores externos.',
    category: 'Backend',
    tags: ['Node.js', 'Mailer', 'API REST'],
    images: apiRestNode,
  },
]
