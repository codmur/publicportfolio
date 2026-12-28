# Portfolio — Juan Peñalver

Portfolio personal de **Juan Peñalver**, desarrollador web full stack y DevOps
(Murcia / San Javier). Sitio estático prerenderizado, con SEO local, tema
claro/oscuro y contenido en español.

🔗 Producción: **https://juanpenalver.es**

---

## Índice

- [Stack](#stack)
- [Puesta en marcha](#puesta-en-marcha)
- [Scripts](#scripts)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Cómo funciona el SEO](#cómo-funciona-el-seo)
- [Contenido: dónde se edita cada cosa](#contenido-dónde-se-edita-cada-cosa)
- [Temas claro/oscuro](#temas-clarooscuro)
- [Build y despliegue](#build-y-despliegue)
- [Convenciones y avisos](#convenciones-y-avisos)

---

## Stack

| Capa | Tecnología |
|---|---|
| Framework | [TanStack Start](https://tanstack.com/start) 1.168 (SSR + prerender) |
| Routing | TanStack Router, file-based (`@tanstack/router-plugin`) |
| UI | React 19.2, [HeroUI](https://heroui.com) v3 + HeroUI Pro |
| Estilos | Tailwind CSS v4 (config CSS-first en `src/styles.css`) |
| Iconos | `lucide-react` |
| Datos | TanStack Query 5 + `@tanstack/react-router-ssr-query` |
| Animaciones | [Motion](https://motion.dev) (`src/components/motion/`) + keyframes propios en `styles.css` |
| Build | Vite 8 + Nitro 3 |
| Tests | Vitest 4 + Testing Library + jsdom |
| Lenguaje | TypeScript 6, alias `#/*` → `./src/*` |
| Analítica | Umami (self-hosted, sin cookies) |

## Puesta en marcha

Requiere **Node ≥ 22.10** y **pnpm**.

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

## Scripts

| Comando | Qué hace |
|---|---|
| `pnpm dev` | Servidor de desarrollo (puerto 3000) |
| `pnpm build` | Build de producción + prerender + sitemap → `.output/` |
| `pnpm preview` | Sirve el build de producción en local |
| `pnpm typecheck` | `tsc --noEmit` — debe pasar limpio antes de commitear |
| `pnpm test` | Vitest |
| `pnpm cv` | Genera los CV en PDF en `public/` (necesita Chrome o Edge) |

## Estructura del proyecto

```
src/
├── router.tsx                  createRouter() + integración con TanStack Query
├── routeTree.gen.ts            AUTOGENERADO — no editar a mano
├── styles.css                  Tailwind v4, tokens de tema y keyframes
│
├── routes/                     Rutas por fichero (el nombre = la URL)
│   ├── __root.tsx              Shell HTML, layout, JSON-LD global, script de tema
│   ├── index.tsx               /            (landing: compone las secciones)
│   ├── about.tsx               /about
│   ├── privacidad.tsx          /privacidad
│   ├── cookies.tsx             /cookies
│   └── robots[.]txt.ts         /robots.txt  (route handler, no componente)
│
├── components/
│   ├── AppSidebar.tsx          Navegación lateral (HeroUI Pro Sidebar)
│   ├── TopBar.tsx              Barra superior con el trigger móvil
│   ├── Footer.tsx              Pie con mapa del sitio y enlaces legales
│   ├── ThemeToggle.tsx         Conmutador claro / oscuro / auto
│   ├── CookieBanner.tsx        Aviso de cookies (persiste en localStorage)
│   ├── Timeline.tsx            Trayectoria profesional
│   ├── hero/                   Foto y escena 3D de la portada (Three.js)
│   ├── motion/                 Animaciones reutilizables (Reveal, RotatingText…)
│   └── sections/               Bloques de la landing, en orden de aparición
│       ├── HeroSection.tsx
│       ├── TechnologiesSection.tsx
│       ├── ProjectsSection.tsx
│       ├── ProjectCard.tsx
│       ├── MethodologySection.tsx
│       ├── FAQSection.tsx
│       ├── ContactSection.tsx
│       └── ContactForm.tsx     Desactivado: aún sin backend (ver abajo)
│
├── data/                       Contenido separado de la presentación
│   ├── projects.ts             Proyectos + capturas (`public/projects` y Cloudinary)
│   ├── technologies.ts         Stack mostrado en la grid de competencias
│   └── faqs.ts                 FAQ — alimenta la sección Y el JSON-LD
│
├── lib/
│   └── seo.ts                  ⭐ Fuente única del SEO (ver siguiente sección)
│
└── integrations/tanstack-query/  QueryClient + provider SSR + devtools
```

### Añadir una ruta

Crea un fichero en `src/routes/`. El plugin regenera `routeTree.gen.ts` solo.
Un fichero `nombre.tsx` → `/nombre`. Para rutas con puntos en la URL se usa la
notación de corchetes: `robots[.]txt.ts` → `/robots.txt`.

## Cómo funciona el SEO

Todo el SEO sale de **`src/lib/seo.ts`**. Es el único sitio donde se define el
dominio (`SITE_URL`), y cada ruta genera su cabecera llamando a `seo()`:

```tsx
export const Route = createFileRoute('/about')({
  head: () =>
    seo({
      title: 'Sobre Mí · Trayectoria y Experiencia de Juan Peñalver',
      description: '…140-160 caracteres…',
      canonicalPath: '/about',
      jsonLd: breadcrumbJsonLd([...]),
    }),
})
```

`seo()` devuelve el objeto `head()` **completo** de TanStack Start:

| Clave | Contiene |
|---|---|
| `meta` | title, description, keywords, robots, Open Graph, Twitter Card, geo |
| `links` | `<link rel="canonical">` |
| `scripts` | JSON-LD (`application/ld+json`) |

> ⚠️ El canónico es un `<link>`, no un `<meta>`, y el JSON-LD es un `<script>`.
> Meterlos en el array `meta` genera etiquetas inválidas que Google ignora
> silenciosamente. Por eso `seo()` devuelve las tres claves y **no** sólo `meta`.

### Datos estructurados (JSON-LD)

| Schema | Dónde se inyecta | Por qué |
|---|---|---|
| `Person` | `__root.tsx` | Entidad principal del sitio; una sola vez, en todas las páginas |
| `WebSite` | `__root.tsx` | Identidad del sitio, enlazada al `Person` por `@id` |
| `FAQPage` | `index.tsx` | Genera resultados enriquecidos con las preguntas de la home |
| `BreadcrumbList` | `about.tsx` | Migas de pan en el resultado de búsqueda |

El `FAQPage` se construye desde `src/i18n/es.ts` y `en.ts`, **la misma fuente** que
renderiza `FAQSection`. Es intencionado: Google penaliza el structured data que
no coincide con lo que ve el usuario, así que no pueden desincronizarse.

### robots.txt y sitemap.xml

- **`/robots.txt`** → `src/routes/robots[.]txt.ts` (route handler). No debe
  existir un `public/robots.txt`: los ficheros de `public/` sombrean las rutas.
- **`/sitemap.xml`** → lo genera TanStack Start en el build, a partir de las
  páginas prerenderizadas. Se configura en `vite.config.ts` (`sitemap` +
  `pages`), no hay ninguna ruta que lo sirva.

Las prioridades y frecuencias por página, y las exclusiones (anclas `/#…` y el
PDF del CV, que no son URLs indexables), están en el array `pages` de
`vite.config.ts`.

> Al cambiar de dominio hay que tocar **dos** sitios: `SITE_URL` en
> `src/lib/seo.ts` y `SITE_URL` en `vite.config.ts`.

## Contenido: dónde se edita cada cosa

| Quiero cambiar… | Fichero |
|---|---|
| Un proyecto o sus capturas | `src/data/projects.ts` |
| Las tecnologías de la grid | `src/data/technologies.ts` |
| Las preguntas frecuentes | `src/i18n/es.ts` y `en.ts` (actualiza sección **y** JSON-LD) |
| El texto del hero | `src/components/sections/HeroSection.tsx` |
| La trayectoria / timeline | `src/components/Timeline.tsx` |
| Título o descripción de una página | El `seo({...})` de esa ruta |
| Datos de contacto o el schema `Person` | `src/lib/seo.ts` |
| El CV en PDF (español e inglés) | `cv/content.mjs`, y después `pnpm cv` |
| Colores del tema | `src/styles.css` (bloques `:root` y `.dark`) |

Las capturas nuevas van en `public/projects` (WebP de 1280×800) y se declaran con
`shot()`; las antiguas siguen en **Cloudinary**. Los CV
(`public/CV-JuanPS.pdf` y `CV-JuanPS-EN.pdf`) y los logos son locales. Un proyecto sin `liveUrl` no muestra enlace a la web.

### Animaciones

Para que algo aparezca al hacer scroll, envuélvelo en `<Reveal>`. Todas respetan
«reducir movimiento»: las de Motion por el `MotionConfig` de la home y las de CSS
por la regla `prefers-reduced-motion` de `styles.css`. Si animas la opacidad
desde cero con Motion, añade `data-reveal` para que se vea sin JavaScript.

## Temas claro/oscuro

Tres modos: `light`, `dark` y `auto` (sigue a `prefers-color-scheme`). La
preferencia se guarda en `localStorage` bajo la clave `theme`.

Para evitar el *flash* de tema claro al cargar, `__root.tsx` inyecta
`THEME_INIT_SCRIPT`: un script **síncrono y sin `defer`** dentro del `<head>`
que aplica la clase al `<html>` antes del primer pintado. No lo conviertas en
módulo ni lo difieras, o vuelve el parpadeo.

Los colores son tokens CSS en `oklch` definidos en `src/styles.css`. Tailwind v4
los consume vía `@theme`; no hay `tailwind.config.js`.

## Build y despliegue

```bash
pnpm build     # → .output/
pnpm preview
```

El build hace tres cosas:

1. Compila cliente y servidor (Vite + Nitro, preset `node-server`).
2. **Prerenderiza** las rutas siguiendo los enlaces (`crawlLinks: true`), y
   escribe HTML estático en `.output/public/`.
3. **Genera el sitemap** en `.output/public/sitemap.xml`.

Todas las páginas se sirven como HTML estático con el contenido ya renderizado,
que es lo que necesitan los rastreadores.

## Convenciones y avisos

- **`pnpm`, no `npm`.** El lockfile es `pnpm-lock.yaml`.
- **`pnpm typecheck` debe pasar limpio.** No hay linter configurado todavía
  (ver `MEJORAS.md`), así que el compilador es la única red de seguridad.
- **No envolver `<TanStackDevtools>` en condicionales.** El plugin
  `@tanstack/devtools-vite` elimina ese bloque del bundle de producción
  analizando el AST; una guarda tipo `{isDev && (…)}` deja sintaxis rota y el
  build falla. Ya está fuera del bundle de producción sin hacer nada.
- **`@tanstack/devtools-vite` va primero** en el array de plugins de
  `vite.config.ts`.
- **HeroUI v3 cambió los nombres de las variantes.** `variant="solid"` y
  `variant="flat"` ya no existen: usa `primary`, `secondary`, `tertiary`,
  `outline`, `ghost`. En `Chip`, `variant="soft"` y `color="accent"`.
  `Card` no admite `isPressable` / `onPress`.
- **El formulario de contacto está desactivado** (`SHOW_CONTACT_FORM = false` en
  `ContactSection.tsx`). `ContactForm.tsx` compila y valida, pero su `onSubmit`
  **no envía nada**: sólo muestra el mensaje de éxito. No lo actives hasta
  conectarle un destino real. Mientras tanto se muestran teléfono, email y
  LinkedIn.
- `routeTree.gen.ts` es autogenerado — no editarlo ni resolver sus conflictos a
  mano; se regenera con `pnpm dev` o `pnpm build`.

---

Las mejoras pendientes (rendimiento, accesibilidad, tests, linter) están
priorizadas en **[`MEJORAS.md`](./MEJORAS.md)**.
