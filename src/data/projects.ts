export interface ProjectImage {
  alt: string
  src: string
}

/** Filtros de la portada: pocos y en palabras de quien visita, no técnicas. */
export const projectFilters = {
  Todos: null,
  Webs: ['Frontend', 'Full Stack'],
  IA: ['IA'],
  'Para empresas': ['Backend', 'Automatización', 'Mobile'],
} satisfies Record<string, ProjectCategory[] | null>

export type ProjectFilter = keyof typeof projectFilters

export type ProjectCategory =
  | 'IA'
  | 'Full Stack'
  | 'Frontend'
  | 'Backend'
  | 'Automatización'
  | 'Mobile'
  | 'Juego'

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
  /** Los destacados abren la sección, en grande: necesitan estos dos campos e imagen. */
  summary?: string
  highlights?: string[]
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

export const defaultProjects: Project[] = [
  {
    id: 'hodlienda',
    title: 'Hodlienda',
    description:
      'Calculadora de criptomonedas para la Renta en España. Importa el historial de Binance, Kraken, Coinbase o Bit2Me, aplica FIFO y dice qué poner en cada casilla. El cálculo se hace en el navegador.',
    summary: 'Calcula los impuestos de tus criptomonedas para la Renta en España.',
    highlights: [
      'Importa el historial de Binance, Kraken, Coinbase y Bit2Me',
      'Aplica FIFO y te dice qué poner en cada casilla',
      'Todo se calcula en tu navegador',
    ],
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
    id: 'relevo',
    title: 'Relevo',
    description:
      'Prepara un plan cifrado para que tu familia encuentre tus criptomonedas cuando faltes. Se abre sólo juntando varias de las llaves que repartes, y todo se hace en el navegador, sin registro.',
    summary: 'Un plan cifrado para que tu familia encuentre tus criptomonedas.',
    highlights: [
      'Repartes llaves y tú decides cuántas hacen falta para abrirlo',
      'Tu familia lo abre sin conexión y ve los pasos a seguir',
      'Sin registro: nada sale de tu navegador',
    ],
    category: 'Frontend',
    tags: ['React', 'TypeScript', 'HeroUI', 'Criptografía', 'Docker'],
    liveUrl: 'https://relevo.p3n4lv3r.es',
    images: [
      shot('relevo-portada', 'Portada'),
      shot('relevo-demo', 'Plan de ejemplo abierto con dos llaves'),
      shot('relevo-pasos', 'Explicación interactiva de cómo funciona'),
      shot('relevo-personas', 'Reparto de llaves con datos de ejemplo'),
    ],
  },
  {
    id: 'findyourpilot',
    title: 'FindYourPilot',
    description:
      'Mapa de servicios de pilotos de dron en España. El cliente busca por zona y categoría y contacta directamente con el piloto, que publica sus propios servicios.',
    summary: 'Un mapa para encontrar pilotos de dron en toda España.',
    highlights: [
      'Búsqueda por zona y tipo de servicio',
      'Contacto directo con el piloto',
      'Cada piloto publica sus propios servicios',
    ],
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
      'Chat que responde usando sólo la documentación de cada web y cita sus fuentes. API con búsqueda híbrida, reranking y respuestas en streaming, más un widget que se inserta con una etiqueta script. El equipo puede consultar además datos del negocio.',
    summary: 'Un chat para tu web que responde con tu propia documentación.',
    highlights: [
      'Contesta sólo con el contenido de esa web y cita la fuente',
      'El equipo también puede consultar pedidos y usuarios',
      'Se añade con una sola etiqueta',
    ],
    category: 'IA',
    tags: ['Claude API', 'Fastify', 'PostgreSQL', 'pgvector', 'React'],
    images: [
      shot('rag-chat', 'Respuesta de prueba con tabla y fuentes citadas'),
      shot('rag-equipo', 'Consulta del equipo con datos de ejemplo'),
    ],
  },
  {
    id: 'bgremover',
    title: 'BgRemover',
    description:
      'Quita el fondo de una foto con IA. La subes y la descargas recortada, en español o en inglés.',
    category: 'IA',
    tags: ['TanStack Start', 'Supabase', 'HeroUI', 'Paraglide'],
    githubUrl: 'https://github.com/codmur/removebackgroung',
    liveUrl: 'https://bgremove.p3n4lv3r.es/',
    images: [shot('bgremover-portada', 'Portada con comparador de antes y después')],
  },
  {
    id: 'trasluz',
    title: 'Trasluz',
    description:
      'Esconde un texto o un archivo dentro de una foto. A simple vista no cambia, y sólo se lee con la contraseña. Todo se cifra en el navegador, sin registro.',
    category: 'Frontend',
    tags: ['React', 'TypeScript', 'HeroUI', 'Criptografía', 'Docker'],
    liveUrl: 'https://trasluz.p3n4lv3r.es',
    images: [
      shot('trasluz-portada', 'Portada'),
      shot('trasluz-lista', 'Foto con un mensaje escondido, lista para descargar'),
      shot('trasluz-leer', 'Mensaje recuperado con la contraseña'),
    ],
  },
  {
    id: 'edicion-unica',
    title: 'Edición Única',
    description:
      'Convierte la foto de tu mascota en una figura de colección con IA, dentro de su caja y con su nombre.',
    category: 'IA',
    tags: ['Node.js', 'JavaScript', 'fal.ai'],
    images: [
      shot('edicion-unica-inicio', 'Figura de ejemplo en su caja'),
      shot('edicion-unica-blister', 'La misma mascota en un blíster de los años 80'),
    ],
  },
  {
    id: 'victoria-seguros',
    title: 'Victoria Seguros',
    description:
      'Web de una corredora de seguros pensada para captar clientes: una página por seguro y petición de precio.',
    category: 'Frontend',
    tags: ['TanStack Start', 'Tailwind CSS', 'SEO', 'Rendimiento'],
    liveUrl: 'https://victoriaseguros.es/',
    images: [
      shot('victoria-portada', 'Portada'),
      shot('victoria-seguros', 'Ramos de seguro disponibles'),
    ],
  },
  {
    id: 'qrte',
    title: 'qrte',
    description:
      'Ilustraciones únicas con un código QR dentro. El comprador cambia adónde lleva cuando quiere, sin volver a imprimirla, y ve cuántas veces se escanea.',
    category: 'Full Stack',
    tags: ['Node.js', 'Fastify', 'SQLite', 'Docker', 'UI/UX'],
    liveUrl: 'https://qrte.es',
    images: [
      shot('qrte-portada', 'Portada'),
      shot('qrte-piezas', 'Piezas a la venta'),
      shot('qrte-panel', 'Panel de ejemplo para cambiar el destino y ver los escaneos'),
      shot('qrte-como', 'Explicación de lo que pasa al escanear una pieza'),
    ],
  },
  {
    id: 'conversation-ai',
    title: 'Conversation AI',
    description:
      'Graba una conversación, muestra el texto en directo y la resume en decisiones, tareas y fechas.',
    category: 'IA',
    tags: ['React', 'PWA', 'Express', 'PostgreSQL', 'OpenAI'],
    images: [
      shot('conversation-ai-movil', 'Grabación, resumen y transcripción en el móvil'),
      shot('conversation-ai-resumen', 'Resumen con decisiones y tareas'),
      shot('conversation-ai-texto', 'Transcripción con el minuto de cada frase'),
      shot('conversation-ai-grabar', 'Texto en directo mientras se graba'),
    ],
  },
  {
    id: 'arteqr',
    title: 'arteqr',
    description:
      'Convierte un código QR en una ilustración hecha con IA y comprueba que se puede escanear antes de darla por buena.',
    category: 'IA',
    tags: ['Python', 'OpenCV', 'fal.ai'],
    images: [shot('arteqr-galeria', 'Galería de códigos QR generados')],
  },
  {
    id: 'n8n',
    title: 'Automatizaciones con n8n',
    description:
      'Flujos que mueven datos entre las herramientas de una empresa sin que nadie tenga que hacerlo a mano.',
    category: 'Automatización',
    tags: ['n8n', 'APIs', 'Webhooks', 'RAG'],
    images: n8nImages,
  },
  {
    id: 'grepevic',
    title: 'GREPEVIC',
    description:
      'Web de una constructora de San Pedro del Pinatar, con sus servicios, fotos reales de obra y petición de presupuesto.',
    category: 'Frontend',
    tags: ['TanStack Start', 'HeroUI', 'Motion', 'SEO local', 'i18n'],
    images: [
      shot('grepevic-portada', 'Portada'),
      shot('grepevic-servicios', 'Servicios de la constructora'),
    ],
  },
  {
    id: 'esthelia',
    title: 'Esthelia Eventos',
    description:
      'Web de una organizadora de bodas y eventos, con identidad propia y una galería para cada tipo de celebración.',
    category: 'Frontend',
    tags: ['TanStack Start', 'HeroUI', 'Tailwind CSS', 'UI/UX'],
    liveUrl: 'https://estheliaeventos.com/',
    images: [shot('esthelia-portada', 'Portada')],
  },
  {
    id: 'faros',
    title: 'FAROS',
    description:
      'Juego de supervivencia en pixel art. De día exploras la isla y recoges materiales; de noche defiendes el faro de las criaturas del mar. Los gráficos y el sonido se generan por código.',
    category: 'Juego',
    tags: ['Phaser', 'TypeScript', 'Pixel art', 'Capacitor', 'Tauri'],
    liveUrl: 'https://hilarious-eclair-47c1cf.netlify.app/',
    images: [
      shot('faros-portada', 'Menú del juego'),
      shot('faros-dia', 'La isla de día'),
      shot('faros-noche', 'La primera noche, con el faro encendido'),
    ],
  },
  {
    id: 'vencimientos',
    title: 'Avisos de vencimiento de contratos',
    description:
      'Avisa por WhatsApp y correo cuando un contrato está a punto de vencer.',
    category: 'Automatización',
    tags: ['WhatsApp API', 'Mailing', 'Cron'],
  },
  {
    id: 'correo',
    title: 'API de envío de correo',
    description:
      'Servicio que envía correos automáticos y campañas desde cualquier aplicación de la empresa.',
    category: 'Backend',
    tags: ['Node.js', 'Mailer', 'API REST'],
    images: apiRestNode,
  },
  {
    id: 'crm-sat',
    title: 'CRM para asistencia técnica',
    description:
      'Gestión de clientes y seguimiento de averías para equipos de asistencia técnica. Hecho para una empresa: la imagen es una ilustración.',
    category: 'Backend',
    tags: ['CRM', 'Gestión', 'Node.js'],
    images: [shot('crm-ilustracion', 'Ilustración de un tablero de averías')],
  },
  {
    id: 'inventario',
    title: 'Inventario en el móvil',
    description:
      'Aplicación móvil para controlar el inventario y preparar pedidos en el almacén. Hecha para una empresa: la imagen es una ilustración.',
    category: 'Mobile',
    tags: ['Mobile', 'Gestión', 'Picking'],
    images: [shot('inventario-ilustracion', 'Ilustración de un pedido que se prepara con el móvil')],
  },
]
