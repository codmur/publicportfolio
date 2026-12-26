import { useRouterState } from '@tanstack/react-router'
import { en } from './en'
import { es } from './es'

export type Locale = 'es' | 'en'

const dictionaries = { es, en }

/** Cada página en sus dos idiomas. El idioma sale siempre de la URL. */
export const pagePairs = [
  { es: '/', en: '/en' },
  { es: '/about', en: '/en/about' },
  { es: '/privacidad', en: '/en/privacy' },
  { es: '/cookies', en: '/en/cookies' },
] as const

/** El servidor estático añade una barra final (`/en/`). */
export const cleanPath = (path: string) => path.replace(/\/+$/, '') || '/'

export const localeOf = (path: string): Locale => (/^\/en(\/|$)/.test(path) ? 'en' : 'es')

/** Traduce una ruta escrita en español, con o sin ancla: `/#contacto` → `/en#contacto`. */
export function localePath(locale: Locale, path: string) {
  const [page, hash] = path.split('#')
  const pair = pagePairs.find((p) => p.es === cleanPath(page) || p.en === cleanPath(page))
  return (pair ? pair[locale] : page) + (hash ? `#${hash}` : '')
}

export function useLocale(): Locale {
  return useRouterState({ select: (state) => localeOf(state.location.pathname) })
}

export function useT() {
  return dictionaries[useLocale()]
}

export const getDictionary = (locale: Locale) => dictionaries[locale]
