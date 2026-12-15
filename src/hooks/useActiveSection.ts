import { useEffect, useState } from 'react'

/**
 * Returns the id of the section currently near the middle of the screen, or null while none of
 * them is (for example on the hero or in the footer). Only observes while `enabled`, so other pages do no work.
 */
export function useActiveSection(ids: readonly string[], enabled: boolean): string | null {
  const [active, setActive] = useState<string | null>(null)
  // A string stands in for the array, so a new array with the same ids does not restart the effect.
  const key = ids.join(',')

  useEffect(() => {
    if (!enabled) {
      setActive(null)
      return
    }
    const elements = key
      .split(',')
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element))

    // A band across the upper-middle of the screen: of the sections that cross it, the one closest to its
    // top wins. Reading every tracked section keeps the state right when one section leaves as another arrives,
    // and clears it in the footer, which has no nav item.
    const update = () => {
      const bandTop = window.innerHeight * 0.28
      const bandBottom = window.innerHeight * 0.42
      let best: HTMLElement | null = null
      let bestDistance = Infinity
      for (const element of elements) {
        const rect = element.getBoundingClientRect()
        if (rect.bottom <= bandTop || rect.top >= bandBottom) continue
        const distance = Math.abs(rect.top - bandTop)
        if (distance < bestDistance) {
          best = element
          bestDistance = distance
        }
      }
      setActive(best?.id ?? null)
    }

    const observer = new IntersectionObserver(update, { rootMargin: '-28% 0px -58% 0px', threshold: 0 })
    elements.forEach((element) => observer.observe(element))
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
    }
  }, [key, enabled])

  return active
}
