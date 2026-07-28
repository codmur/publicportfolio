<!-- intent-skills:start -->
## Skill Loading

Before substantial work:
- Skill check: run `pnpm dlx @tanstack/intent@latest list`, or use skills already listed in context.
- Skill guidance: if one local skill clearly matches the task, run `pnpm dlx @tanstack/intent@latest load <package>#<skill>` and follow the returned `SKILL.md`.
- Monorepos: when working across packages, run the skill check from the workspace root and prefer the local skill for the package being changed.
- Multiple matches: prefer the most specific local skill for the package or concern you are changing; load additional skills only when the task spans multiple packages or concerns.
<!-- intent-skills:end -->

## Project: victoria-seguros

TanStack Start + React 19 app. Scaffolded with the TanStack CLI; agent config wired by TanStack Intent.

### Scaffold command (canonical)

```bash
npx @tanstack/cli@latest create victoria-seguros --agent --tailwind --add-ons tanstack-query,biome
npx @tanstack/intent@latest install
```

Notes:
- The CLI default package manager was `npm`; this repo was converted to **pnpm** (lockfile is `pnpm-lock.yaml`). `.cta.json` still records `"packageManager": "npm"`; ignore that field — use pnpm for all install/script commands.
- `--tailwind` is deprecated; Tailwind is always on in TanStack Start.
- `--agent` triggers AGENTS.md + intent skill mappings.

### Stack

- **Framework:** TanStack Start `^1.168` (file-based routing via `@tanstack/router-plugin`)
- **UI:** React 19.2, Tailwind CSS v4 (`@tailwindcss/vite`), `lucide-react` icons, `@heroui/react`, `@heroui-pro/react`
- **Data:** TanStack Query 5 + `@tanstack/react-router-ssr-query` for SSR hydration
- **Build:** Vite 8
- **Lint/format:** Biome 2.4 (`pnpm check` / `lint` / `format`)
- **Test:** Vitest 4 + Testing Library + jsdom
- **TypeScript:** 6.x, path alias `#/* -> ./src/*`
- **Devtools:** `@tanstack/react-devtools` + router/query devtools, `@tanstack/devtools-vite` plugin

### Layout

```
src/
  router.tsx                  createRouter() + Query client wiring
  routes/
    __root.tsx                Root shell (HeadContent, Scripts, providers)
    index.tsx                 /
    about.tsx                 /about
    demo/tanstack-query.tsx   Query demo (safe to delete)
  components/                 Header, Footer, ThemeToggle
  integrations/
    tanstack-query/
      root-provider.tsx       QueryClient + SSR provider setup
      devtools.tsx
  styles.css                  Tailwind entry
vite.config.ts                tanstack-start + router-plugin + tailwind + devtools-vite (devtools-vite MUST be first)
biome.json
tsconfig.json
AGENTS.md / .cta.json
```

### Scripts

| Command | Purpose |
|---|---|
| `pnpm dev` | Vite dev server on port 3000 |
| `pnpm build` | Production build |
| `pnpm preview` | Serve build |
| `pnpm test` | Vitest run |
| `pnpm check` | Biome check (lint + format) |
| `pnpm lint` / `pnpm format` | Biome scoped |


### Architectural decisions

- **File-based routing** via `@tanstack/router-plugin` (autoCodeSplitting on). New routes = drop files into `src/routes/`.
- **SSR + Query hydration** via `@tanstack/react-router-ssr-query` — loaders prefetch Query data; client hydrates without refetch.
- **No UI component library** installed (no shadcn/Form/Table add-ons). Pure Tailwind + custom components.
- **Biome over ESLint/Prettier** — single tool, single config.
- **pnpm** over npm (manually converted post-scaffold).

### Known gotchas

- `@tanstack/devtools-vite` must be the **first** plugin in `vite.config.ts`.
- `.cta.json` lies about package manager (says npm, actual is pnpm).
- Demo files under `src/routes/demo/` and `src/components/Header.tsx` references can be deleted once you start real routes.
- TypeScript 6.x and Vite 8 are bleeding edge — check release notes if upgrading deps.
- Tailwind v4 uses CSS-first config via `@import` in `src/styles.css`, not `tailwind.config.js`.

### Working with TanStack Intent skills

Available skills (from `pnpm dlx @tanstack/intent@latest list`):
- `@tanstack/router-core` — routing (auth-and-guards, code-splitting, data-loading, navigation, not-found-and-errors, path-params, search-params, ssr, type-safety)
- `@tanstack/react-start` — Start framework (react-start, server-components, lifecycle/migrate-from-nextjs)
- `@tanstack/router-plugin` — bundler plugin config
- `@tanstack/devtools` + `@tanstack/devtools-vite` + `@tanstack/devtools-event-client` — devtools setup, plugins, instrumentation

**Always** load the matching skill before architectural changes to routing, data loading, SSR, server functions, or devtools. Do not freestyle on TanStack APIs.