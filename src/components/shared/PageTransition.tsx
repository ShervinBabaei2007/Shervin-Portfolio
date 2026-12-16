import { useEffect, useRef, type ReactNode } from 'react'
import { useNavigationType } from 'react-router'

/**
 * Fades the new page in (a 6px rise over 0.2 s) on a fresh navigation. The first page and Back/Forward restores
 * are never animated, so restored content and scroll are immediate and match the page that left. Nothing waits on
 * the transition: the old page stays until the new one is ready, and the new one is readable from the first frame.
 */
function PageTransition({ pathname, children }: { pathname: string; children: ReactNode }) {
  const firstPage = useRef(true)
  const navigationType = useNavigationType()
  useEffect(() => {
    firstPage.current = false
  }, [])
  const state = firstPage.current ? 'initial' : navigationType === 'POP' ? 'instant' : 'enter'

  return (
    <div key={pathname} data-page-transition={state} className={state === 'enter' ? 'animate-page-in' : undefined}>
      {children}
    </div>
  )
}

export default PageTransition
