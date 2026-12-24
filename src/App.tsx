import { lazy, Suspense, useEffect, useLayoutEffect, useState } from 'react'
import {
  isRouteErrorResponse,
  Outlet,
  ScrollRestoration,
  useLocation,
  useNavigationType,
  useRouteError,
} from 'react-router'
import { Skeleton } from '@/components/ui/skeleton'
import NavigationProgress from '@/components/shared/NavigationProgress'
import SiteFooter from '@/components/shared/SiteFooter'
import SiteHeader from '@/components/shared/SiteHeader'
import BackToTop from '@/components/shared/BackToTop'
import PageTransition from '@/components/shared/PageTransition'
import { reportError } from './lib/monitoring'
import { usePageMeta } from './hooks/usePageMeta'
import { startTheme, useUiStore, type Scheme } from './stores/ui'
import { useVisitsStore } from './stores/visits'

// The toast container from shadcn's sonner wrapper, split into its own chunk.
const Toaster = lazy(() => import('@/components/ui/sonner').then((module) => ({ default: module.Toaster })))
const CustomCursor = lazy(() => import('@/components/shared/CustomCursor'))
// Only shown after a client-side navigation to an unknown slug (prerendered pages never hit the error boundary).
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

/**
 * The toast container is only needed after something happens (a copied email, a resume download, a sent message),
 * so it loads once the browser is idle instead of with the first page. It renders nothing on the server, so hydration
 * matches.
 */
function LazyToaster({ scheme }: { scheme: Scheme }) {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    // Safari has no requestIdleCallback, so it waits a fixed 1.5 s instead.
    const idle = window.requestIdleCallback ?? ((callback: () => void) => window.setTimeout(callback, 1500))
    idle(() => setReady(true))
  }, [])
  return ready ? (
    <Suspense fallback={null}>
      <Toaster
        theme={scheme}
        offset={{ bottom: 'calc(24px + var(--tab-bar-height))' }}
        mobileOffset={{ bottom: 'calc(16px + var(--tab-bar-height))' }}
      />
    </Suspense>
  ) : null
}

/** The custom cursor is decoration for mouse users, so it loads once the browser is idle and never on touch screens. */
function LazyCursor() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const idle = window.requestIdleCallback ?? ((callback: () => void) => window.setTimeout(callback, 1500))
    idle(() => setReady(true))
  }, [])
  return ready ? (
    <Suspense fallback={null}>
      <CustomCursor />
    </Suspense>
  ) : null
}

/**
 * Route changes reset or restore scroll with a jump, not a glide: the browser's scroll-behavior is paused for the
 * commit (the sibling ScrollRestoration layout effect runs just after this one) and restored on the next frame.
 * Anchor links keep their smooth scroll. Must render before ScrollRestoration.
 */
function InstantScrollOnNavigate() {
  const { key } = useLocation()
  useLayoutEffect(() => {
    const root = document.documentElement
    root.style.scrollBehavior = 'auto'
    const frame = window.requestAnimationFrame(() => root.style.removeProperty('scroll-behavior'))
    return () => {
      window.cancelAnimationFrame(frame)
      root.style.removeProperty('scroll-behavior')
    }
  }, [key])
  return null
}

/** Moves focus to the heading of a #fragment target, so the next Tab continues from that section. */
function focusHashTarget(hash: string) {
  if (!hash || hash === '#') return
  const target = document.getElementById(decodeURIComponent(hash.slice(1)))
  if (!target) return
  // Targets that are already focusable (#main, or a heading linked directly) take focus themselves; a plain section
  // hands focus to its heading so the next Tab starts at its first link.
  const destination = target.hasAttribute('tabindex')
    ? target
    : (target.querySelector<HTMLElement>('h1, h2, h3, h4, [role="heading"]') ?? target)
  if (!destination.hasAttribute('tabindex')) destination.setAttribute('tabindex', '-1')
  destination.focus({ preventScroll: true })
}

/**
 * Fragment links (the home call to action, contents lists, skip links) keep their native href and smooth scroll, and
 * move keyboard focus to the destination heading with tabindex="-1". Sticky-header offset comes from
 * scroll-padding-top in tailwind.css, and reduced motion from the browser's scroll-behavior override. Back, Forward
 * and a direct #hash load all take the same path.
 */
function HashFocus() {
  const { pathname, hash } = useLocation()
  const navigationType = useNavigationType()
  useEffect(() => {
    if (!hash) return
    const timer = window.setTimeout(() => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (!target) return
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({ behavior: reduced || navigationType === 'POP' ? 'auto' : 'smooth', block: 'start' })
      focusHashTarget(hash)
    }, 0)
    return () => window.clearTimeout(timer)
  }, [pathname, hash, navigationType])
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return
      const anchor = (event.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!anchor) return
      const url = new URL(anchor.href, window.location.href)
      if (url.pathname !== window.location.pathname || !url.hash) return
      window.setTimeout(() => focusHashTarget(url.hash), 0)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
  return null
}

/**
 * What a page shows when it can't render: the 404 page for an unknown case study or writeup (their loaders throw a
 * 404), or a way out when a page's code failed to download (a network drop, or a tab left open across a deploy that
 * removed the old files). The router clears it when the visitor navigates somewhere else.
 */
export function PageError() {
  const error = useRouteError()
  const notFound = isRouteErrorResponse(error) && error.status === 404
  useEffect(() => {
    if (!notFound) void reportError(error).catch(() => {})
  }, [error, notFound])

  if (notFound)
    return (
      <Suspense fallback={null}>
        <NotFoundPage />
      </Suspense>
    )
  return (
    <section
      className="section-wrap pt-[clamp(48px,7vw,104px)] pb-[clamp(88px,10vw,144px)]"
      aria-labelledby="page-error-title"
    >
      <p className="m-0 font-mono text-label text-muted-foreground">
        <span className="text-primary">~</span> $ reload
      </p>
      <h1
        id="page-error-title"
        className="mt-5 mb-0 max-w-[18ch] text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.02] font-[650] tracking-[-0.035em]"
      >
        This page didn&apos;t load.
      </h1>
      <p className="mt-6 mb-8 max-w-[560px] text-[clamp(1.0625rem,1.4vw,1.1875rem)] leading-[1.55] text-text-body">
        The connection may have dropped, or the site was updated while this tab was open.
      </p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="inline-flex h-12 cursor-pointer items-center rounded-full border-0 bg-foreground px-[22px] text-control text-background transition-colors hover:bg-primary-fill hover:text-primary-foreground"
      >
        Reload the page
      </button>
    </section>
  )
}

/** The site shell: skip link, header, the current page, footer and the floating corner widgets. */
function App() {
  const { pathname } = useLocation()
  const scheme = useUiStore((state) => state.scheme)
  usePageMeta()

  // After mount, so the first render matches the prerendered HTML: apply the saved theme and load what this browser
  // remembers about its visits.
  useEffect(() => startTheme(), [])
  useEffect(() => void useVisitsStore.persist.rehydrate(), [])

  return (
    <div className="min-h-dvh overflow-clip bg-background text-foreground transition-[background-color,color] duration-[250ms] ease-[ease] print:min-h-0">
      <a
        className="fixed top-3 left-3 z-[100] -translate-y-[160%] bg-foreground px-3.5 py-2.5 text-background focus:translate-y-0 print:hidden"
        href="#main"
      >
        Skip to content
      </a>
      {/* Back and Forward return to where the visitor was; a new page starts at the top, or at its #hash. */}
      <InstantScrollOnNavigate />
      <ScrollRestoration />
      <HashFocus />
      <NavigationProgress />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Suspense
          fallback={
            <div
              className="section-wrap grid min-h-[70vh] content-start gap-4 pt-12"
              aria-busy="true"
              aria-label="Loading page"
            >
              <Skeleton className="h-10 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-64 w-full" />
            </div>
          }
        >
          <PageTransition pathname={pathname}>
            <Outlet />
          </PageTransition>
        </Suspense>
      </main>
      <SiteFooter />
      <BackToTop />
      <LazyToaster scheme={scheme} />
      <LazyCursor />
    </div>
  )
}

export default App
