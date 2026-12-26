const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons'
const AI_ICONS = 'https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1/icons'
const icon = (name: string, variant = 'original') => `${DEVICON}/${name}/${name}-${variant}.svg`

export interface Technology {
  name: string
  desc: string
  icon: string
  /** Logo negro: se invierte en el tema oscuro. */
  mono?: boolean
}

export const technologyGroups: { title: string; items: Technology[] }[] = [
  {
    title: 'Lo que se ve',
    items: [
      { name: 'React y TypeScript', desc: 'Interfaces, con TanStack', icon: icon('react') },
      { name: 'Tailwind CSS y Sass', desc: 'Diseño adaptable', icon: icon('tailwindcss') },
      { name: 'Web3', desc: 'Wallets y firma de transacciones', icon: '/tech/ethereum.svg' },
    ],
  },
  {
    title: 'Lo que hay detrás',
    items: [
      { name: 'Node.js y Java', desc: 'APIs y servicios', icon: icon('nodejs') },
      { name: 'SQL Server y PostgreSQL', desc: 'Datos e integración con ERP', icon: icon('postgresql') },
      { name: 'n8n', desc: 'Automatización de procesos', icon: `${AI_ICONS}/n8n-color.svg` },
    ],
  },
  {
    title: 'Inteligencia artificial',
    items: [
      { name: 'Claude API', desc: 'Asistentes que citan sus fuentes', icon: `${AI_ICONS}/claude-color.svg` },
      { name: 'Claude Code y MCP', desc: 'Desarrollo con agentes', icon: `${AI_ICONS}/claudecode-color.svg` },
      { name: 'OpenAI', desc: 'Resúmenes de conversaciones', icon: `${AI_ICONS}/openai.svg`, mono: true },
      { name: 'fal.ai y Python', desc: 'Generación y edición de imágenes', icon: `${AI_ICONS}/fal-color.svg` },
    ],
  },
  {
    title: 'Publicar y trabajar en equipo',
    items: [
      { name: 'Docker y nginx', desc: 'Contenedores y servidor web', icon: icon('docker') },
      { name: 'Dokploy', desc: 'Despliegue en servidor propio', icon: '/tech/dokploy.svg', mono: true },
      { name: 'Azure DevOps y Jenkins', desc: 'Entregas automáticas', icon: icon('azure') },
      { name: 'Git, GitLab y Jira', desc: 'Código y tareas en equipo', icon: icon('git') },
    ],
  },
]
