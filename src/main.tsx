import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import RootErrorBoundary from './components/shared/RootErrorBoundary'
import { reloadOnceAfterChunkFailure } from './lib/reloadOnce'
import { startMonitoring } from './lib/monitoring'
import { resolveLazyRoutes, routes } from './routes'
import './fonts.css'
import './tailwind.css'

// The element index.html (and every prerendered page) renders the app into.
const container = document.getElementById('root')!

// Start optional monitoring after the page is interactive. Each page loads only
// its own route chunk up front; other pages load when the visitor navigates to them.
function startAfterInteractive() {
  const idle = window.requestIdleCallback ?? ((callback: () => void) => window.setTimeout(callback, 1500))
  idle(() => void startMonitoring().catch(() => {}))
}

// Load this route's chunk before hydrating, so React renders the same markup
// the prerenderer produced. (prerender.mjs also adds <link rel="modulepreload">
// for that chunk, so this usually resolves instantly.) If the chunk cannot
// load, the prerendered HTML stays as it is: readable, and its links still
// work as normal page loads. (Retrying in the same page load does not help:
// browsers cache a failed dynamic import.)
resolveLazyRoutes(window.location.pathname).then(
  () => {
    // Picks up the loader results the prerenderer embedded (window.__staticRouterHydrationData), so no loader runs
    // again on the first load.
    const router = createBrowserRouter(routes)
    const app = (
      <React.StrictMode>
        <RootErrorBoundary>
          <RouterProvider router={router} />
        </RootErrorBoundary>
      </React.StrictMode>
    )
    // In dev, Vite serves index.html as-is: the root only holds the "<!--app-->"
    // comment, which is a child node but not an element, so render fresh.
    if (container.firstElementChild) ReactDOM.hydrateRoot(container, app)
    else ReactDOM.createRoot(container).render(app)
    startAfterInteractive()
  },
  (error) => {
    // A reload usually fixes a deploy mismatch; if it cannot, the static HTML stays readable.
    if (reloadOnceAfterChunkFailure()) return
    console.error('Could not load this page’s code, so it was left as static HTML.', error)
  },
)
