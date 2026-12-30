import type { Project } from '#/data/projects'

type Translation = Pick<Project, 'description'> &
  Partial<Pick<Project, 'title' | 'summary' | 'highlights'>> & { alts?: string[] }

/** Traducción de `data/projects.ts`, por id. `alts` sigue el orden de las imágenes. */
export const projectsEn: Record<string, Translation> = {
  hodlienda: {
    description:
      'Crypto tax calculator for the Spanish income tax return. Imports your history from Binance, Kraken, Coinbase or Bit2Me, applies FIFO and tells you what goes in each box.',
    summary: 'Works out the tax on your crypto for the Spanish income tax return.',
    highlights: [
      'Imports your history from Binance, Kraken, Coinbase and Bit2Me',
      'Applies FIFO and tells you what goes in each box',
      'Everything is calculated in your browser',
    ],
    alts: ['Landing page', 'Yearly summary with sample data', 'Step-by-step filing guide', '3D scene in the privacy section'],
  },
  relevo: {
    description:
      'Prepares an encrypted plan so your family can find your crypto when you are gone. It only opens when several of the keys you hand out are put together, and everything happens in the browser, with no sign-up.',
    summary: 'An encrypted plan so your family can find your crypto.',
    highlights: [
      'You hand out keys and decide how many it takes to open it',
      'Your family opens it offline and sees the steps to follow',
      'No sign-up: nothing leaves your browser',
    ],
    alts: ['Home page', 'Sample plan opened with two keys', 'Interactive explanation of how it works', 'Handing out keys, with sample data'],
  },
  findyourpilot: {
    description:
      'A map of drone pilot services in Spain. Clients search by area and category and contact the pilot directly.',
    summary: 'A map to find drone pilots all over Spain.',
    highlights: ['Search by area and type of service', 'Direct contact with the pilot', 'Each pilot publishes their own services'],
    alts: ['Map of services', 'Pilot sign-up'],
  },
  rag: {
    title: 'RAG assistant for websites',
    description:
      "A chat that answers using only each site's documentation and cites its sources. The team can also look up business data.",
    summary: 'A chat for your website that answers from your own documentation.',
    highlights: ["Answers only from that site's content and cites the source", 'The team can also look up orders and users', 'Added with a single tag'],
    alts: ['Test answer with a table and cited sources', 'Team query with sample data'],
  },
  bgremover: {
    description: 'Removes the background from a photo with AI. Upload it, download it cut out, in Spanish or English.',
    alts: ['Home page with a before and after slider'],
  },
  trasluz: {
    description:
      'Hides a text or a file inside a photo. It looks the same to the naked eye and can only be read with the password. Everything is encrypted in the browser, with no sign-up.',
    alts: ['Home page', 'Photo with a hidden message, ready to download', 'Message recovered with the password'],
  },
  'edicion-unica': {
    description: 'Turns a photo of your pet into a collectible figure with AI, inside its box and with its name on it.',
    alts: ['Sample figure in its box', 'The same pet in an 80s-style blister pack'],
  },
  'victoria-seguros': {
    description: 'Website for an insurance broker, built to bring in clients: one page per policy and a quote request.',
    alts: ['Home page', 'Types of insurance available'],
  },
  qrte: {
    description:
      'One-of-a-kind illustrations with a QR code inside. The buyer can change where it leads at any time, without reprinting it, and see how often it is scanned.',
    alts: ['Home page', 'Pieces for sale', 'Sample panel to change the destination and see the scans', 'What happens when a piece is scanned'],
  },
  arteqr: {
    description: 'Turns a QR code into an AI illustration and checks that it still scans before accepting it.',
    alts: ['Gallery of generated QR codes'],
  },
  n8n: {
    title: 'n8n automations',
    description: "Workflows that move data between a company's tools so nobody has to do it by hand.",
    alts: ['Workflow 1', 'Workflow 2', 'Workflow 3'],
  },
  grepevic: {
    description:
      'Website for a construction company in San Pedro del Pinatar, with its services, real photos of its work and a quote request.',
    alts: ['Home page', "The company's services"],
  },
  esthelia: {
    description: 'Website for a wedding and event planner, with its own identity and a gallery for each type of celebration.',
    alts: ['Home page'],
  },
  'conversation-ai': {
    description: 'Records a conversation, shows the text live and sums it up as decisions, tasks and dates.',
    alts: ['Recording, summary and transcript on a phone', 'Summary with decisions and tasks', 'Transcript with the time of each sentence', 'Live text while recording'],
  },
  faros: {
    description:
      'A pixel art survival game. By day you explore the island and gather materials; by night you defend the lighthouse from sea creatures. Graphics and sound are generated by code.',
    alts: ['Game menu', 'The island by day', 'The first night, with the lighthouse lit'],
  },
  vencimientos: {
    title: 'Contract expiry alerts',
    description: 'Sends a WhatsApp message and an email when a contract is about to expire.',
  },
  correo: {
    title: 'Email sending API',
    description: 'A service that sends automatic emails and campaigns from any of the company’s applications.',
    alts: ['Screenshot'],
  },
  'crm-sat': {
    title: 'CRM for technical support',
    description: 'Customer management and fault tracking for technical support teams. Made for a company: the image is an illustration.',
    alts: ['Illustration of a board of repair jobs'],
  },
  inventario: {
    title: 'Mobile inventory',
    description: 'Mobile app to track stock and prepare orders in the warehouse. Made for a company: the image is an illustration.',
    alts: ['Illustration of an order being prepared with a phone'],
  },
}

/** Etiquetas, nombres y usos sueltos. Lo que no está aquí se escribe igual. */
export const termsEn: Record<string, string> = {
  Rendimiento: 'Performance',
  'SEO local': 'Local SEO',
  Gestión: 'Management',
  Criptografía: 'Cryptography',
  'API REST': 'REST API',
  'Lo que se ve': 'What you see',
  'Lo que hay detrás': "What's behind it",
  'Inteligencia artificial': 'Artificial intelligence',
  'Publicar y trabajar en equipo': 'Shipping and teamwork',
  'React y TypeScript': 'React and TypeScript',
  'Interfaces, con TanStack': 'Interfaces, with TanStack',
  'Tailwind CSS y Sass': 'Tailwind CSS and Sass',
  'Diseño adaptable': 'Responsive design',
  'Wallets y firma de transacciones': 'Wallets and transaction signing',
  'Node.js y Java': 'Node.js and Java',
  'APIs y servicios': 'APIs and services',
  'SQL Server y PostgreSQL': 'SQL Server and PostgreSQL',
  'Datos e integración con ERP': 'Data and ERP integration',
  'Automatización de procesos': 'Process automation',
  'Asistentes que citan sus fuentes': 'Assistants that cite their sources',
  'Claude Code y MCP': 'Claude Code and MCP',
  'Desarrollo con agentes': 'Development with agents',
  'Resúmenes de conversaciones': 'Conversation summaries',
  'fal.ai y Python': 'fal.ai and Python',
  'Generación y edición de imágenes': 'Image generation and editing',
  'Docker y nginx': 'Docker and nginx',
  'Contenedores y servidor web': 'Containers and web server',
  'Despliegue en servidor propio': 'Deployment on my own server',
  'Azure DevOps y Jenkins': 'Azure DevOps and Jenkins',
  'Entregas automáticas': 'Automated releases',
  'Git, GitLab y Jira': 'Git, GitLab and Jira',
  'Código y tareas en equipo': 'Code and tasks as a team',
}
