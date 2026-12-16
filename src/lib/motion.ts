/**
 * Scroll motion: native browser scrolling, and GSAP for the scroll reveals.
 * GSAP is downloaded after the page is interactive, so it does not count against the first load.
 *
 * Native scrolling is used instead of Lenis so wheel and trackpad input follows the pointer on the first frame.
 */

let gsapModule: Promise<typeof import('gsap').gsap> | null = null

/**
 * Loads GSAP once, for the scroll reveals. ScrollTrigger is left out on purpose: it keeps a requestAnimationFrame loop
 * running for as long as it is enabled, while GSAP alone sleeps once nothing is animating. Reveals only need to know
 * when an element arrives, which an IntersectionObserver tells them (see Reveal.tsx).
 */
export function loadGsap() {
  gsapModule ??= import('gsap').then(({ gsap }) => {
    // GSAP checks whether it can sleep every 120 frames (2 s) by default; every 20 frames stops an idle page sooner.
    gsap.config({ autoSleep: 20 })
    return gsap
  })
  return gsapModule
}
