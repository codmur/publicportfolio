/**
 * La ñ de Peñalver con la virgulilla del color de marca: es la firma del
 * sitio. Sigue siendo una letra normal para buscadores y lectores.
 */
export function Enye() {
  return <span className="enye">ñ</span>
}

/** Nombre como logo. `compact` deja sólo la ñ, para la barra plegada. */
export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span
      className={`whitespace-nowrap font-display font-extrabold tracking-tight text-foreground ${compact ? 'text-3xl leading-none' : 'text-2xl'}`}
    >
      {/* Partido en trozos, un lector podría deletrear el nombre. */}
      <span className="sr-only">Juan Peñalver</span>
      <span aria-hidden>
        {!compact && 'Juan Pe'}
        <Enye />
        {!compact && 'alver'}
      </span>
    </span>
  )
}
