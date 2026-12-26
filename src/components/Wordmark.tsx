/**
 * La ñ de Peñalver con la virgulilla del color de marca: es la firma del
 * sitio. Sigue siendo una letra normal para buscadores y lectores.
 */
export function Enye() {
  return <span className="enye">ñ</span>
}

/** Nombre como logo. `compact` deja sólo la ñ, para la barra plegada. */
export function Wordmark({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <span className="font-display text-3xl font-extrabold leading-none text-foreground">
        <span className="sr-only">Juan Pe</span>
        <Enye />
        <span className="sr-only">alver</span>
      </span>
    )
  }
  return (
    <span className="whitespace-nowrap font-display text-2xl font-extrabold tracking-tight text-foreground">
      Juan Pe
      <Enye />
      alver
    </span>
  )
}
