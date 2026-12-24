import { useEffect, useRef, type RefObject } from 'react'

/** Eases in and out, so the nav glides rather than stops dead at either end. */
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

/**
 * Keeps the active chip of a horizontally scrolling section nav in view as the reader scrolls down the page.
 * Scrolls the nav itself (never the page), glides to centre the chip over a short eased animation, cancels the
 * animation if the reader touches, wheels or drags the row, and jumps straight there when motion is reduced.
 */
export function useScrollActiveChip(containerRef: RefObject<HTMLElement | null>, active: string | null) {
  const frameRef = useRef<number | null>(null)

  useEffect(() => {
    if (!active) return
    const container = containerRef.current
    const chip = container?.querySelector<HTMLElement>(`[data-section="${CSS.escape(active)}"]`)
    if (!container || !chip) return

    const stop = () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current)
        frameRef.current = null
      }
    }
    // Any direct input takes over from the scroll animation.
    container.addEventListener('pointerdown', stop)
    container.addEventListener('touchstart', stop, { passive: true })
    container.addEventListener('wheel', stop, { passive: true })

    const box = container.getBoundingClientRect()
    const chipBox = chip.getBoundingClientRect()
    const maxLeft = container.scrollWidth - container.clientWidth
    const target = Math.max(
      0,
      Math.min(maxLeft, container.scrollLeft + chipBox.left - box.left - (box.width - chipBox.width) / 2),
    )
    const start = container.scrollLeft
    const distance = target - start
    if (Math.abs(distance) < 1) {
      return () => {
        container.removeEventListener('pointerdown', stop)
        container.removeEventListener('touchstart', stop)
        container.removeEventListener('wheel', stop)
      }
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      container.scrollLeft = target
    } else {
      stop()
      // Longer journeys take a little longer, within a calm range.
      const duration = Math.min(720, 380 + Math.abs(distance) * 0.45)
      const startedAt = performance.now()
      const step = (now: number) => {
        const progress = Math.min(1, (now - startedAt) / duration)
        container.scrollLeft = start + distance * easeInOutCubic(progress)
        frameRef.current = progress < 1 ? requestAnimationFrame(step) : null
      }
      frameRef.current = requestAnimationFrame(step)
    }

    return () => {
      stop()
      container.removeEventListener('pointerdown', stop)
      container.removeEventListener('touchstart', stop)
      container.removeEventListener('wheel', stop)
    }
  }, [containerRef, active])
}
