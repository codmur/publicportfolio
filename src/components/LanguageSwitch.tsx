import { useRouterState } from '@tanstack/react-router'
import { cleanPath, localePath, useLocale } from '#/i18n'

/**
 * Lleva a la misma página en el otro idioma. Es un enlace normal para que los
 * buscadores lo sigan y el `lang` del documento llegue ya puesto.
 */
export function LanguageSwitch() {
  const locale = useLocale()
  const path = useRouterState({ select: (state) => cleanPath(state.location.pathname) })
  const other = locale === 'es' ? 'en' : 'es'

  return (
    <a
      href={localePath(other, path)}
      hrefLang={other}
      lang={other}
      aria-label={other === 'en' ? 'EN, English version' : 'ES, versión en español'}
      className="flex h-9 min-w-9 shrink-0 items-center justify-center rounded-full border border-border px-2 text-sm font-semibold text-foreground no-underline transition-colors hover:bg-surface-secondary focus-visible:outline-2 focus-visible:outline-primary"
    >
      {other.toUpperCase()}
    </a>
  )
}
