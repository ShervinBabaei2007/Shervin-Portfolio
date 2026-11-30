import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router'
import { site } from './data/site'
import type { PageHandle } from './routes'
import { routes } from './routes'
import { getPageMeta, renderHeadTags, staticRoutes } from './seo'

// Re-exported so scripts/prerender.mjs gets the route list and site facts from the same SSR bundle.
export { staticRoutes, site }

const handler = createStaticHandler(routes)

/** Used by scripts/prerender.mjs at build time; never shipped to the browser. */
export async function render(url: string) {
  // Runs the matching routes' lazy imports and loaders, as the browser router would.
  const context = await handler.query(new Request(new URL(url, site.url)))
  if (context instanceof Response) throw new Error(`${url} answered with a redirect, which a static page can't do`)
  const router = createStaticRouter(handler.dataRoutes, context)
  const html = renderToString(
    <StrictMode>
      {/* Also writes the loader results into the page, so the browser hydrates without running them again. */}
      <StaticRouterProvider router={router} context={context} />
    </StrictMode>,
  )
  const page = context.matches[context.matches.length - 1]?.route.handle as PageHandle | undefined
  return { html, head: renderHeadTags(getPageMeta(url)), pageSource: page?.source ?? 'src/pages/NotFoundPage.tsx' }
}
