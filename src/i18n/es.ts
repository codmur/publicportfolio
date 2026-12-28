/** Textos en español. `en.ts` debe tener la misma forma: lo comprueba el typecheck. */
export const es = {
  nav: {
    label: 'Navegación principal',
    home: 'Inicio',
    projects: 'Proyectos',
    services: 'Servicios',
    about: 'Sobre mí',
    technologies: 'Tecnologías',
    contact: 'Contacto',
    resources: 'Recursos',
    actions: 'Acciones',
    cv: 'Descargar CV',
    cvFile: 'CV-JuanPS.pdf',
    write: 'Escríbeme',
    themeAuto: 'Tema automático. Pulsa para usar el claro.',
    themeLight: 'Tema claro. Pulsa para usar el oscuro.',
    themeDark: 'Tema oscuro. Pulsa para usar el automático.',
  },
  hero: {
    badge: 'Programador web',
    before: 'Soy Juan Pe',
    after: 'alver. Desarrollo',
    phrases: ['webs y aplicaciones', 'productos con IA', 'interfaces Web3', 'automatizaciones'],
    text: 'Diseño, programo y publico el producto entero, de la primera pantalla al servidor.',
    seeProjects: 'Ver proyectos',
    write: 'Escríbeme',
    facts: [
      { value: '5 años', label: 'programando' },
      { value: '{projects} proyectos', label: 'en esta web' },
      { value: 'Remoto', label: 'o en Murcia' },
    ],
    photoAlt: 'Juan Peñalver, desarrollador web full stack en Murcia',
    pause: 'Pausar la animación',
    resume: 'Reanudar la animación',
  },
  projects: {
    title: 'Proyectos',
    text: 'Productos propios y webs para clientes. Varios están en línea: ábrelos y pruébalos.',
    more: 'Más proyectos',
    filter: 'Filtrar proyectos',
    filters: { Todos: 'Todos', Webs: 'Webs', IA: 'IA', 'Para empresas': 'Para empresas' },
    showAll: 'Ver todos los proyectos',
    gallery: 'Galería del proyecto',
    close: 'Cerrar',
    shots: 'capturas',
    seeShots: 'Ver capturas de',
    enlarge: 'Ampliar',
    open: 'Abrir',
    openSite: 'Abrir la web',
    code: 'Ver código',
  },
  about: {
    title: 'Me gusta construir cosas que se usan',
    sceneAlt: 'Animación: el código se escribe, la pantalla se monta y se publica en un servidor',
    paragraphs: [
      'Empecé en 2021 en un equipo de 15 personas que mantenía la web de una multinacional de la energía. Después hice las herramientas que una empresa usaba cada día. Ahora programo en Web3.',
      'Fuera del trabajo también construyo: una calculadora para declarar criptos, un mapa de pilotos de dron o un chat que responde con tus documentos. Casi todos empezaron con un «¿y si hago…?».',
    ],
    traitsTitle: 'Cómo soy',
    more: 'Más sobre mí',
  },
  /** Los cuatro primeros salen también en la portada. */
  traits: [
    {
      title: 'Voy al grano',
      text: 'Prefiero enseñarte algo que funcione a contártelo en una reunión.',
    },
    {
      title: 'Si no me convence, lo rehago',
      text: 'Soy pesado con los detalles: el fondo, un texto o cómo entra un logo.',
    },
    {
      title: 'Me puede la curiosidad',
      text: 'IA, Web3, 3D, drones. Aprendo una cosa nueva haciendo algo con ella.',
    },
    {
      title: 'Lo llevo hasta el final',
      text: 'Del primer boceto al servidor. Un proyecto en un cajón no le sirve a nadie.',
    },
    {
      title: 'Ordenado con el código',
      text: 'Cada cambio va por su lado y se revisa antes de publicarse, también en mis proyectos.',
    },
    {
      title: 'Tus datos, los justos',
      text: 'En Hodlienda, por ejemplo, el cálculo se hace en tu navegador y no me llega nada.',
    },
  ],
  next: {
    title: 'Lo próximo',
    text: 'Lo que tengo ahora en el taller. Todavía no está publicado.',
    items: [
      {
        title: 'Tienda de QR artísticos',
        status: 'En construcción',
        text: 'Cada código será una ilustración única. Quien lo compre tendrá un panel para cambiar a qué web lleva cuando quiera, sin volver a imprimirlo.',
      },
      {
        title: 'FindYourPilot en el móvil',
        status: 'En pruebas',
        text: 'El mapa de pilotos de dron, como aplicación para iPhone y Android.',
      },
      {
        title: 'PharmaNotes',
        status: 'Prototipo',
        text: 'Te recuerda cuándo tomar cada medicamento y apunta cuándo lo has tomado de verdad.',
      },
    ],
    cta: '¿Te interesa alguno? Escríbeme',
  },
  services: {
    title: 'Qué puedo hacer por ti',
    text: 'Puedo encargarme del proyecto entero o de la parte que te falta.',
    example: 'Ejemplo',
    items: [
      {
        title: 'Webs y aplicaciones',
        text: 'Desde la web de tu negocio hasta un producto con usuarios y mapas. Rápidas y cómodas en el móvil.',
        example: 'FindYourPilot',
      },
      {
        title: 'IA que resuelve algo concreto',
        text: 'Asistentes que contestan con tu documentación, resúmenes de reuniones o edición de imágenes.',
        example: 'Asistente para webs',
      },
      {
        title: 'Automatización e integraciones',
        text: 'Conecto tu web con el ERP, el CRM o el correo para que nadie tenga que copiar datos a mano.',
        example: 'Automatizaciones con n8n',
      },
      {
        title: 'Publicación y servidores',
        text: 'Dejo el proyecto en línea con Docker y Dokploy, y preparo las actualizaciones para que no den guerra.',
        example: 'Hodlienda',
      },
    ],
  },
  method: {
    title: 'Cómo trabajo',
    text: 'Cuatro pasos, para que sepas en todo momento en qué punto estamos.',
    steps: [
      {
        title: 'Entender',
        text: 'Hablamos de qué necesitas, quién lo va a usar y qué sistemas hay que conectar.',
      },
      {
        title: 'Construir',
        text: 'Avanzo por partes que puedes ir viendo, con código ordenado y fácil de mantener.',
      },
      {
        title: 'Conectar',
        text: 'Lo enlazo con las herramientas que ya usas y automatizo las tareas repetitivas.',
      },
      {
        title: 'Publicar',
        text: 'Lo pongo en línea y dejo preparado el camino para sacar nuevas versiones sin sustos.',
      },
    ],
  },
  timeline: {
    title: 'Mi trayectoria',
    text: 'Dónde he trabajado y qué he hecho en cada sitio.',
    experienceTitle: 'Experiencia',
    educationTitle: 'Formación',
    experience: [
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
    ],
    education: [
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
    ],
  },
  technologies: {
    title: 'Tecnologías que uso',
    text: 'Las que tengo entre manos y para qué uso cada una.',
  },
  faq: {
    title: 'Antes de escribirme',
    text: 'Lo que suele preguntarse antes de empezar.',
    items: [
      {
        q: '¿Trabajas en remoto?',
        a: 'Sí. He trabajado en remoto con equipos repartidos por toda España. Si prefieres vernos en persona, estoy en Murcia.',
      },
      {
        q: '¿Puedes conectar la web con mi ERP?',
        a: 'Sí. He sincronizado inventario, clientes, pedidos y facturas entre portales web y A3ERP, para que los datos estén al día en los dos sitios.',
      },
      {
        q: '¿Cómo se publica y se actualiza el proyecto?',
        a: 'Uso Git para controlar los cambios y Docker para publicarlos. Las entregas se pueden automatizar con Azure DevOps o Jenkins.',
      },
    ],
  },
  contact: {
    title: 'Cuéntame qué necesitas',
    text: 'Con tres líneas basta: qué quieres hacer, para quién y para cuándo. Lo leo y te contesto yo.',
    button: 'Escríbeme un correo',
    subject: 'Hola, Juan: tengo un proyecto',
  },
  footer: {
    text: 'Webs, productos con IA y automatizaciones. En remoto o en Murcia.',
    here: 'En esta web',
    contact: 'Contacto',
    rights: 'Todos los derechos reservados.',
    privacy: 'Política de Privacidad',
    cookies: 'Política de Cookies',
    made: 'Diseñado en React + TypeScript + Tailwind v4',
  },
  cookies: {
    title: 'Control de Cookies y Privacidad',
    before: 'Utilizamos ',
    after:
      ' y herramientas de analítica interna para comprender cómo interactúas con nuestra web y mejorar tu experiencia. Al aceptar, permites que recopilemos datos anónimos sobre tu navegación. Puedes elegir rechazar las cookies de analítica y continuar con la navegación básica sin pérdidas de funcionalidad.',
    reject: 'Rechazar analíticas',
    accept: 'Aceptar todo',
    note: 'Cumplimos con el RGPD. Puedes cambiar de opinión borrando las cookies de tu navegador en cualquier momento.',
  },
  aboutPage: {
    title: 'Hola, soy ',
    paragraphs: [
      'Programo para ganarme la vida y también cuando cierro el trabajo. Lo que más me gusta es ver a alguien usar algo que hace un mes era una idea.',
      'Estudié Desarrollo de Aplicaciones Web y en 2021 entré en NTT Data, donde ascendí dos veces y acabé formando a otras áreas. Después, en JNC, aprendí lo que de verdad necesita una empresa pequeña: que la web, el almacén y las facturas se entiendan entre sí.',
      'Ahora trabajo en Trustyfy, en la interfaz de una wallet y su conexión con blockchain. Y en mi propio servidor viven los productos que hago por mi cuenta.',
    ],
    contact: 'Contactar',
    github: 'Ver GitHub',
    role: 'Desarrollador web',
    place: 'Murcia, España',
    birth: '18 de noviembre de 1998',
    focus: 'Integraciones con A3ERP y SQL Server',
    traitsText: 'Lo que vas a notar si trabajamos juntos.',
    ctaTitle: '¿Hablamos de tu próximo proyecto?',
    ctaText: 'Escríbeme si tienes un encargo, una oferta de trabajo o una duda sobre algo de lo que has visto aquí.',
    ctaButton: 'Escribir mensaje',
    ctaGithub: 'Visitar GitHub',
  },
}

export type Dictionary = typeof es
