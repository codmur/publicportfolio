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
    q: '¿Trabajas en remoto?',
    a: 'Sí. He trabajado en remoto con equipos repartidos por toda España. Si prefieres vernos en persona, estoy en San Javier, Murcia.',
  },
  {
    q: '¿Puedes conectar la web con mi ERP?',
    a: 'Sí. He sincronizado inventario, clientes, pedidos y facturas entre portales web y A3ERP, para que los datos estén al día en los dos sitios.',
  },
  {
    q: '¿Cómo se publica y se actualiza el proyecto?',
    a: 'Uso Git para controlar los cambios y Docker para publicarlos. Las entregas se pueden automatizar con Azure DevOps o Jenkins.',
  },
]
