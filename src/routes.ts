import type { ComponentType } from 'react'
import { matchRoutes, type LoaderFunction, type RouteObject } from 'react-router'
import App, { PageError } from './App'

// A dynamic import() of a page module: its component, and a loader when the page has one.
type PageModule = { default: ComponentType; loader?: LoaderFunction }

/** What each page route carries in `handle`. */
export type PageHandle = { source: string }

/*
 * Each page is its own JavaScript chunk, so the resume page does not download the case-study code and vice versa.
 * `source` is the module path Vite uses in its build manifest; scripts/prerender.mjs uses it to add
 * <link rel="modulepreload"> for exactly the chunks each prerendered page needs.
 */
const pageLoaders: Record<string, () => Promise<PageModule>> = {
  'src/pages/HomePage.tsx': () => import('./pages/HomePage'),
  'src/pages/CaseStudyPage.tsx': () => import('./pages/CaseStudyPage'),
  'src/pages/WriteupsIndexPage.tsx': () => import('./pages/WriteupsIndexPage'),
  'src/pages/WriteupPage.tsx': () => import('./pages/WriteupPage'),
  'src/pages/ProjectsPage.tsx': () => import('./pages/ProjectsPage'),
  'src/pages/AboutPage.tsx': () => import('./pages/AboutPage'),
  'src/pages/ContactPage.tsx': () => import('./pages/ContactPage'),
  'src/pages/AIWorkflow.tsx': () => import('./pages/AIWorkflow'),
  'src/pages/LabPage.tsx': () => import('./pages/LabPage'),
  'src/pages/ResumePage.tsx': () => import('./pages/ResumePage'),
  'src/pages/BuiltPage.tsx': () => import('./pages/BuiltPage'),
  'src/pages/NotFoundPage.tsx': () => import('./pages/NotFoundPage'),
}

/** A code-split page route: the router downloads the page's module (component and loader) when it first matches. */
function page(source: keyof typeof pageLoaders, route: { path?: string; index?: true }): RouteObject {
  const handle: PageHandle = { source }
  return {
    ...route,
    handle,
    lazy: async () => {
      const module = await pageLoaders[source]()
      return module.loader ? { Component: module.default, loader: module.loader } : { Component: module.default }
    },
  } as RouteObject
}

/**
 * The single route table, shared by the browser router (main.tsx), the static handler (entry-server.tsx) and the
 * prerenderer. App is the shell; the pathless route under it catches page errors (a 404 thrown by a loader, or a
 * page chunk that failed to download) so the header and footer stay on screen.
 */
export const routes: RouteObject[] = [
  {
    id: 'root',
    Component: App,
    children: [
      {
        ErrorBoundary: PageError,
        children: [
          page('src/pages/HomePage.tsx', { index: true }),
          page('src/pages/CaseStudyPage.tsx', { path: 'work/:slug' }),
          page('src/pages/WriteupsIndexPage.tsx', { path: 'writeups' }),
          page('src/pages/WriteupPage.tsx', { path: 'writeups/:slug' }),
          page('src/pages/ProjectsPage.tsx', { path: 'projects' }),
          page('src/pages/AIWorkflow.tsx', { path: 'ai-workflow' }),
          page('src/pages/AboutPage.tsx', { path: 'about' }),
          page('src/pages/ContactPage.tsx', { path: 'contact' }),
          page('src/pages/LabPage.tsx', { path: 'lab' }),
          page('src/pages/ResumePage.tsx', { path: 'resume' }),
          page('src/pages/BuiltPage.tsx', { path: 'how-its-built' }),
          page('src/pages/NotFoundPage.tsx', { path: '*' }),
        ],
      },
    ],
  },
]

/**
 * Downloads the lazy routes that match a URL and merges them into the route objects, so the router can hydrate the
 * prerendered page straight away instead of rendering nothing while it fetches the page's code.
 */
export async function resolveLazyRoutes(pathname: string) {
  const matches = matchRoutes(routes, pathname) ?? []
  await Promise.all(
    matches.map(async ({ route }) => {
      if (typeof route.lazy !== 'function') return
      const resolved = await route.lazy()
      Object.assign(route, { ...resolved, lazy: undefined })
    }),
  )
}

/** Downloads every page chunk. Used in the browser when idle, so later navigations never wait on the network. */
export const preloadAllPages = () => Promise.all(Object.values(pageLoaders).map((load) => load()))
