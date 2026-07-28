/**
 * Fuente única de las FAQ.
 *
 * Se consume dos veces: para renderizar la sección y para generar el
 * JSON-LD `FAQPage` en `/`. Mantenerlas juntas evita que el schema y lo que
 * ve el usuario se desincronicen — Google penaliza el structured data que no
 * coincide con el contenido visible.
 */
export const faqs = [
  {
    q: '¿Tienes disponibilidad para trabajar en remoto?',
    a: 'Sí, tengo experiencia trabajando de forma 100% remota y cuento con habilidades de comunicación síncrona y asíncrona para integrarme rápidamente en equipos.',
  },
  {
    q: '¿Cómo manejas el control de versiones y el despliegue?',
    a: 'Trabajo principalmente con Git, GitLab y Gitea para gestionar ramas y repositorios. Para desplegar y automatizar, utilizo contenedores Docker y configuraciones en Azure DevOps y Jenkins.',
  },
  {
    q: '¿Qué experiencia tienes integrando ERPs?',
    a: 'He desarrollado soluciones para la sincronización de inventario, clientes, pedidos y facturación entre portales web y A3ERP, optimizando los flujos de gestión empresarial.',
  },
]
