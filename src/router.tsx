import { createRouter as createTanStackRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

import { setupRouterSsrQueryIntegration } from '@tanstack/react-router-ssr-query'
import {
  getContext,
} from './integrations/tanstack-query/root-provider'

export function getRouter() {
  const context = getContext()
  let navigated = false

  const router = createTanStackRouter({
    routeTree,
    context,
    // La posición inicial la pone ya un script del HTML. Repetirla al hidratar
    // devolvía arriba a quien ya hubiera bajado. Con ancla sí se ajusta.
    scrollRestoration: ({ location }) =>
      typeof document === 'undefined' || navigated || Boolean(location.hash),
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 0,
  })

  router.subscribe('onBeforeLoad', ({ fromLocation, toLocation }) => {
    if (fromLocation && fromLocation.href !== toLocation.href) navigated = true
  })

  setupRouterSsrQueryIntegration({ router, queryClient: context.queryClient })

  return router
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
