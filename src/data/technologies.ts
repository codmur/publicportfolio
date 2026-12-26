const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons'
const AI_ICONS = 'https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1/icons'

export interface Technology {
  name: string
  category: string
  level: string
  desc: string
  icons: string[]
  /** Logos negros: se invierten en el tema oscuro. */
  mono?: boolean
}

export const technologies: Technology[] = [
  { 
    name: 'React / TypeScript', 
    category: 'Frontend', 
    level: 'Experto', 
    desc: 'JavaScript/TypeScript, ecosistema TanStack y creación de interfaces interactivas modulares.',
    icons: ['https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg', 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg']
  },
  { 
    name: 'Tailwind & Sass', 
    category: 'Frontend', 
    level: 'Avanzado', 
    desc: 'Diseño responsivo estético y estructurado mediante preprocesamiento Sass y utilidades Tailwind.',
    icons: ['https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg', 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sass/sass-original.svg']
  },
  { 
    name: 'Node.js & Java', 
    category: 'Backend', 
    level: 'Avanzado', 
    desc: 'Desarrollo e integración de backend, middlewares y APIs REST orientadas a servicios.',
    icons: ['https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg', 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg']
  },
  { 
    name: 'Docker', 
    category: 'DevOps', 
    level: 'Avanzado', 
    desc: 'Contenerización de aplicaciones web, APIs y microservicios para garantizar la uniformidad en despliegue.',
    icons: ['https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg']
  },
  { 
    name: 'SQL & Postgres', 
    category: 'Bases de Datos', 
    level: 'Avanzado', 
    desc: 'Consultas optimizadas, estructuración de bases de datos relacionales e integración en ERPs.',
    icons: ['https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-original.svg', 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg']
  },
  {
    name: 'Web3',
    category: 'Web3',
    level: 'En uso',
    desc: 'Interfaces de wallet y conexión de aplicaciones React con blockchain: enlace de wallets, lectura de la cadena y firma de transacciones.',
    icons: ['/tech/ethereum.svg']
  },
  {
    name: 'Dokploy',
    category: 'DevOps',
    level: 'En uso',
    desc: 'Despliegue de mis productos y webs en servidor propio: contenedores, dominios, bases de datos y registros desde un solo panel.',
    icons: ['/tech/dokploy.svg'],
    mono: true
  },
  {
    name: 'nginx',
    category: 'DevOps',
    level: 'En uso',
    desc: 'Servidor de las webs estáticas dentro de cada contenedor: rutas, caché y cabeceras de seguridad.',
    icons: [`${DEVICON}/nginx/nginx-original.svg`]
  },
  {
    name: 'Claude API',
    category: 'IA',
    level: 'En uso',
    desc: 'Asistentes que responden con la documentación del cliente: RAG con búsqueda híbrida, streaming y fuentes citadas.',
    icons: [`${AI_ICONS}/claude-color.svg`]
  },
  {
    name: 'Claude Code & MCP',
    category: 'IA',
    level: 'En uso',
    desc: 'Desarrollo asistido por agentes, con skills propias y servidores MCP conectados a mis herramientas y despliegues.',
    icons: [`${AI_ICONS}/claudecode-color.svg`]
  },
  {
    name: 'OpenAI',
    category: 'IA',
    level: 'En uso',
    desc: 'Resúmenes estructurados de conversaciones: decisiones, tareas, fechas y dudas a partir del texto transcrito.',
    icons: [`${AI_ICONS}/openai.svg`],
    mono: true
  },
  {
    name: 'fal.ai & Python',
    category: 'IA',
    level: 'En uso',
    desc: 'Generación y edición de imágenes con IA, con validación automática del resultado mediante Python y OpenCV.',
    icons: [`${AI_ICONS}/fal-color.svg`, `${DEVICON}/python/python-original.svg`]
  },
  { 
    name: 'n8n', 
    category: 'Automatización', 
    level: 'Avanzado', 
    desc: 'Automatización de flujos lógicos, sincronizaciones automáticas de datos e integraciones de herramientas.',
    icons: ['https://raw.githubusercontent.com/n8n-io/n8n/master/assets/n8n-logo.png']
  },
  { 
    name: 'Git & GitLab', 
    category: 'Colaboración', 
    level: 'Avanzado', 
    desc: 'Control de versiones ágil, flujos de desarrollo colaborativo y repositorios locales/remotos.',
    icons: ['https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg', 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/gitlab/gitlab-original.svg']
  },
  { 
    name: 'Azure & Jenkins', 
    category: 'DevOps', 
    level: 'Avanzado', 
    desc: 'Integración continua (CI) y despliegue continuo (CD) mediante orquestadores en la nube y servidores locales.',
    icons: ['https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg', 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jenkins/jenkins-original.svg']
  },
  { 
    name: 'Jira & Notion', 
    category: 'Colaboración', 
    level: 'Herramienta', 
    desc: 'Manejo ágil de proyectos ágiles en Kanban/Scrum, control de incidencias y documentación técnica.',
    icons: ['https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jira/jira-original.svg', 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/notion/notion-original.svg']
  },
]
