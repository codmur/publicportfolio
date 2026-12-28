/** Textos del CV. Si cambia la trayectoria en `src/i18n`, cámbiala también aquí. */
const contact = [
  ['juan.penalver@outlook.com', 'mailto:juan.penalver@outlook.com'],
  ['+34 607 162 915', 'tel:+34607162915'],
  ['juanpenalver.es', 'https://juanpenalver.es'],
  ['linkedin.com/in/juanpenalversanchez', 'https://www.linkedin.com/in/juanpenalversanchez'],
  ['github.com/codmur', 'https://github.com/codmur'],
]

export const cvs = [
  {
    lang: 'es',
    file: 'CV-JuanPS.pdf',
    photo: true,
    title: 'CV de Juan Peñalver, desarrollador full stack y Web3',
    role: 'Desarrollador full stack y Web3',
    place: 'San Javier, Murcia · Remoto o presencial',
    contact,
    profile:
      'Desarrollador web con cinco años de experiencia, sobre todo en React y TypeScript. He trabajado en la web de una multinacional de la energía, en las herramientas internas de una empresa y ahora en la interfaz de una wallet. También diseño, programo y publico mis propios productos, varios con IA.',
    headings: {
      profile: 'Perfil',
      experience: 'Experiencia',
      projects: 'Proyectos',
      skills: 'Tecnologías',
      education: 'Formación',
      courses: 'Cursos',
      languages: 'Idiomas',
    },
    experience: [
      {
        date: 'Sept. 2026 – actualidad',
        title: 'Programador Web3',
        place: 'Trustyfy',
        items: [
          'Desarrollo la interfaz de la wallet: saldos, envíos, intercambios y tarjetas.',
          'La conecto con blockchain para leer datos y firmar transacciones.',
        ],
      },
      {
        date: '2024 – 2026',
        title: 'Desarrollador full stack',
        place: 'JNC Sistemas Informáticos · Murcia',
        items: [
          'Llevé el sistema interno de asistencia técnica, con un CRM conectado al ERP A3ERP.',
          'Creé aplicaciones a medida: stock y preparación de pedidos, control horario y contabilidad multiempresa.',
          'Sincronicé inventario, clientes, pedidos y facturas entre portales web y A3ERP.',
        ],
      },
      {
        date: '2021 – 2024',
        title: 'Desarrollador web, después desarrollador middle',
        place: 'NTT Data · Murcia y remoto',
        items: [
          'Desarrollé componentes React para la web comercial de una multinacional de la energía, en un equipo de 15 personas.',
          'Conseguí dos ascensos en poco más de un año.',
          'Hice integraciones backend en Node.js y Java, resolví incidencias y di soporte y formación a otras áreas.',
        ],
      },
    ],
    projects: [
      ['Hodlienda', 'https://hodlienda.p3n4lv3r.es', 'Calcula los impuestos de las criptomonedas para la Renta en España, sin que los datos salgan del navegador. React, TypeScript, Three.js.'],
      ['Relevo', 'https://relevo.p3n4lv3r.es', 'Plan cifrado para que una familia encuentre las criptomonedas de quien falta. React, TypeScript, criptografía.'],
      ['FindYourPilot', 'https://findyourpilot.es', 'Mapa de pilotos de dron en España, desarrollado en equipo. TanStack Start, PocketBase, MapLibre.'],
      ['Asistente RAG para webs', '', 'Chat que responde con la documentación de cada web y cita sus fuentes. Claude API, Fastify, PostgreSQL y pgvector.'],
      ['Victoria Seguros', 'https://victoriaseguros.es', 'Web de una corredora de seguros, pensada para captar clientes. TanStack Start, SEO.'],
    ],
    skills: [
      ['Frontend', 'React, TypeScript, JavaScript, TanStack, Redux, Zustand, Tailwind CSS, Sass'],
      ['Backend y datos', 'Node.js, Java, Spring Boot, SQL Server, PostgreSQL, MySQL, API REST, webhooks'],
      ['IA y automatización', 'Claude API, Claude Code, MCP, RAG, OpenAI, fal.ai, Python, n8n'],
      ['Web3', 'Wallets, lectura de datos en blockchain y firma de transacciones'],
      ['Despliegue y equipo', 'Docker, nginx, Dokploy, Azure DevOps, Jenkins, Git, GitLab, Jira, Jest, Vitest'],
    ],
    education: [
      ['2019 – 2021', 'Grado Superior en Desarrollo de Aplicaciones Web', 'IES Dos Mares, San Pedro del Pinatar'],
    ],
    courses: [
      'n8n y MCP: automatización y agentes de IA (DevTalles, 2026)',
      'TanStack Query, Router y Store (JNC, 2024)',
      'Arquitectura hexagonal y fundamentos de AWS (NTT Data)',
      'Diseño de interfaces (Udemy, 2021)',
    ],
    languages: ['Español: nativo', 'Inglés: intermedio'],
  },
  {
    lang: 'en',
    file: 'CV-JuanPS-EN.pdf',
    /** En el Reino Unido y Estados Unidos el CV va sin foto. */
    photo: false,
    title: 'Juan Peñalver, Full Stack and Web3 Developer: CV',
    role: 'Full Stack and Web3 Developer',
    place: 'San Javier, Murcia, Spain · Remote or on-site',
    contact,
    profile:
      'Web developer with five years of experience, mainly in React and TypeScript. I have worked on a multinational energy company’s website, a business’s internal tools and now the interface of a crypto wallet. I also design, build and ship my own products, several of them with AI.',
    headings: {
      profile: 'Profile',
      experience: 'Experience',
      projects: 'Projects',
      skills: 'Skills',
      education: 'Education',
      courses: 'Courses',
      languages: 'Languages',
    },
    experience: [
      {
        date: 'Sept 2026 – present',
        title: 'Web3 Developer',
        place: 'Trustyfy',
        items: [
          'Build the wallet interface: balances, transfers, swaps and cards.',
          'Connect it to the blockchain to read data and sign transactions.',
        ],
      },
      {
        date: '2024 – 2026',
        title: 'Full Stack Developer',
        place: 'JNC Sistemas Informáticos · Murcia, Spain',
        items: [
          'Ran the internal technical support system, with a CRM connected to the A3ERP system.',
          'Built custom applications: stock and order picking, time tracking and multi-company accounting.',
          'Synchronised inventory, customers, orders and invoices between web portals and A3ERP.',
        ],
      },
      {
        date: '2021 – 2024',
        title: 'Web Developer, then Mid-level Developer',
        place: 'NTT Data · Murcia, Spain and remote',
        items: [
          'Developed React components for the commercial website of a multinational energy company, on a team of 15.',
          'Earned two promotions in just over a year.',
          'Built backend integrations in Node.js and Java, resolved incidents, and supported and trained other areas.',
        ],
      },
    ],
    projects: [
      ['Hodlienda', 'https://hodlienda.p3n4lv3r.es', 'Works out crypto taxes for the Spanish income tax return, with no data leaving the browser. React, TypeScript, Three.js.'],
      ['Relevo', 'https://relevo.p3n4lv3r.es', 'An encrypted plan that helps a family find a relative’s crypto after their death. React, TypeScript, cryptography.'],
      ['FindYourPilot', 'https://findyourpilot.es', 'Map of drone pilots in Spain, built as part of a team. TanStack Start, PocketBase, MapLibre.'],
      ['RAG assistant for websites', '', 'Chat that answers from each site’s own documentation and cites its sources. Claude API, Fastify, PostgreSQL and pgvector.'],
      ['Victoria Seguros', 'https://victoriaseguros.es', 'Lead generation website for an insurance broker. TanStack Start, SEO.'],
    ],
    skills: [
      ['Frontend', 'React, TypeScript, JavaScript, TanStack, Redux, Zustand, Tailwind CSS, Sass'],
      ['Backend and data', 'Node.js, Java, Spring Boot, SQL Server, PostgreSQL, MySQL, REST APIs, webhooks'],
      ['AI and automation', 'Claude API, Claude Code, MCP, RAG, OpenAI, fal.ai, Python, n8n'],
      ['Web3', 'Wallets, reading blockchain data and signing transactions'],
      ['Deployment and teamwork', 'Docker, nginx, Dokploy, Azure DevOps, Jenkins, Git, GitLab, Jira, Jest, Vitest'],
    ],
    education: [
      ['2019 – 2021', 'Higher Vocational Diploma in Web Application Development', 'IES Dos Mares, San Pedro del Pinatar, Spain'],
    ],
    courses: [
      'n8n and MCP: automation and AI agents (DevTalles, 2026)',
      'TanStack Query, Router and Store (JNC, 2024)',
      'Hexagonal architecture and AWS fundamentals (NTT Data)',
      'Interface design (Udemy, 2021)',
    ],
    languages: ['Spanish: native', 'English: intermediate'],
  },
]
