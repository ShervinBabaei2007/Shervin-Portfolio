/**
 * The animated ASCII noise behind the hero. It ripples around the pointer, sends one ring out from a click on empty
 * space, and thins out around every [data-calm] element in the canvas's parent, so text on top of it stays readable. Colours come from the canvas's own CSS
 * (`color` for the characters, --color-highlight for the ripple), so it follows the theme.
 * With reduced motion it draws one still frame, and again on resize.
 *
 * Wheel scrolling is eased on the main thread (lib/motion.ts), so every frame spent here is a frame the scroll can
 * stutter on. The field therefore pauses while the page scrolls, measures the layout only when it changes, and
 * draws in one batch per glyph instead of restyling the context for every cell.
 */
const RING_MS = 1100
// A click on any of these is for the page, not the background.
const NOT_BACKGROUND =
  'a, button, input, textarea, select, label, summary, [role], [tabindex], [data-calm], [data-cursor]'

export function startAsciiField(canvas: HTMLCanvasElement, { motion }: { motion: boolean }) {
  const context = canvas.getContext('2d')
  if (!context) return () => {}
  const chars = ' .·:-=+*#%'
  const pointer = { x: -1e4, y: -1e4 }
  const glow = { x: 0, y: 0, strength: 0 }
  // Rings sent out by clicks, in page coordinates, each fading out over RING_MS.
  let rings: { x: number; y: number; start: number }[] = []
  let visible = true
  let scrolling = false
  let scrollTimer = 0
  let frame = 0
  let last = 0

  // Everything below changes only when the layout or the theme does, so it is measured then, not every frame.
  let width = 0
  let height = 0
  let cols = 0
  let rows = 0
  let cellWidth = 13
  let cellHeight = cellWidth * 1.35
  // How far each cell is from the calm zones around text, 0 (on top of it) to 1 (clear of it), row by row.
  let quiet = new Float32Array(0)
  // Each cell's glyph index and ripple strength for the current frame, reused between frames.
  let glyphs = new Uint8Array(0)
  let ripples = new Float32Array(0)
  let inkStyles: string[] = []
  let accent = '#c6532c'

  const readColours = () => {
    const style = getComputedStyle(canvas)
    const ink =
      style.color
        .match(/[\d.]+/g)
        ?.slice(0, 3)
        .join(',') ?? '27,26,24'
    // One fill per glyph: denser glyphs are drawn darker, as the per-cell alpha used to do.
    inkStyles = [...chars].map(
      (_, index) => `rgba(${ink},${(0.06 + ((index + 0.5) / chars.length) * 0.24).toFixed(3)})`,
    )
    accent = style.getPropertyValue('--color-highlight').trim() || '#c6532c'
  }

  const measure = () => {
    width = canvas.clientWidth
    height = canvas.clientHeight
    if (!width || !height) return
    // The glyphs are small and faint, so they look the same at 1x; a 2x canvas would be four times the pixels to
    // fill and composite on every frame.
    const ratio = Math.min(window.devicePixelRatio || 1, 1)
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    context.setTransform(ratio, 0, 0, ratio, 0, 0)
    cellWidth = width < 640 ? 11 : 13
    cellHeight = cellWidth * 1.35
    context.font = `${cellWidth - 1}px "JetBrains Mono Variable", monospace`
    context.textBaseline = 'top'
    cols = Math.ceil(width / cellWidth)
    rows = Math.ceil(height / cellHeight)

    // The calm zones sit in the same parent as the canvas, so their offsets from it do not change as the page scrolls.
    const box = canvas.getBoundingClientRect()
    const pad = 28
    const fall = Math.max(90, width * 0.08)
    const calm = [...(canvas.parentElement?.querySelectorAll('[data-calm]') ?? [])].map((element) => {
      const rect = element.getBoundingClientRect()
      return {
        left: rect.left - box.left - pad,
        top: rect.top - box.top - pad,
        right: rect.right - box.left + pad,
        bottom: rect.bottom - box.top + pad,
      }
    })
    quiet = new Float32Array(cols * rows)
    glyphs = new Uint8Array(cols * rows)
    ripples = new Float32Array(cols * rows)
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const qx = x * cellWidth
        const qy = y * cellHeight
        let value = 1
        for (const zone of calm) {
          const dx = Math.max(zone.left - qx, 0, qx - zone.right)
          const dy = Math.max(zone.top - qy, 0, qy - zone.bottom)
          value = Math.min(value, Math.min(1, Math.hypot(dx, dy) / fall))
        }
        quiet[y * cols + x] = value
      }
    }
    readColours()
  }

  const onPointer = (event: PointerEvent) => {
    pointer.x = event.clientX
    pointer.y = event.clientY
  }

  const onPress = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    if (event.target instanceof Element && event.target.closest(NOT_BACKGROUND)) return
    const box = canvas.getBoundingClientRect()
    const x = event.clientX - box.left
    const y = event.clientY - box.top
    if (x < 0 || y < 0 || x > width || y > height) return
    rings = [...rings.slice(-2), { x, y, start: performance.now() }]
  }

  const draw = (time: number) => {
    if (!width || !height) return
    context.clearRect(0, 0, width, height)

    const box = canvas.getBoundingClientRect()
    const px = pointer.x - box.left
    const py = pointer.y - box.top
    const inside = motion && px >= 0 && py >= 0 && px <= width && py <= height
    glow.x = px
    glow.y = py
    glow.strength += ((inside ? 1 : 0) - glow.strength) * (inside ? 0.25 : 0.03)
    rings = rings.filter((ring) => time - ring.start < RING_MS)
    const rippling = glow.strength > 0.01 || rings.length > 0

    // First work out every cell's glyph, then draw each glyph's cells with one fill style.
    for (let y = 0; y < rows; y++) {
      const qy = y * cellHeight
      const ny = y * 0.11
      for (let x = 0; x < cols; x++) {
        const cell = y * cols + x
        const qx = x * cellWidth
        const nx = x * 0.07
        let value =
          (Math.sin(nx + time * 0.00035) +
            Math.sin(ny * 1.4 - time * 0.00027 + nx * 0.4) +
            Math.sin((nx - ny) * 0.6 + time * 0.0002)) /
            6 +
          0.5
        value = Math.pow(value, 2.2)
        const calm = quiet[cell]
        let ripple = 0
        if (rippling) {
          const distance = Math.hypot(qx - glow.x, qy - glow.y)
          if (distance < 260)
            ripple = (1 - distance / 260) * (0.55 + 0.45 * Math.sin(distance * 0.07 - time * 0.008)) * glow.strength
          // A ring is a narrow band that travels out about 440 px and fades as it goes.
          for (const ring of rings) {
            const age = (time - ring.start) / RING_MS
            const band = Math.exp(-(((Math.hypot(qx - ring.x, qy - ring.y) - age * 440) / 22) ** 2)) * (1 - age)
            ripple = Math.max(ripple, band)
          }
        }
        // Near text the ripple stays but turns faint; smoothstep keeps the falloff free of a visible edge.
        const soft = calm * calm * (3 - 2 * calm)
        const level = Math.min(0.999, value * 0.8 * (0.1 + 0.9 * calm) + ripple * 0.9 * (0.35 + 0.65 * soft))
        glyphs[cell] = Math.floor(level * chars.length)
        // The accent is laid over the same glyph with an alpha that grows with the ripple, so it tints in and out.
        ripples[cell] = ripple > 0 ? Math.min(1, ripple * 1.8) * 0.24 * (0.2 + 0.8 * soft) : 0
      }
    }

    context.globalAlpha = 1
    for (let index = 1; index < chars.length; index++) {
      context.fillStyle = inkStyles[index]
      const glyph = chars[index]
      for (let cell = 0; cell < glyphs.length; cell++) {
        if (glyphs[cell] === index)
          context.fillText(glyph, (cell % cols) * cellWidth, Math.floor(cell / cols) * cellHeight)
      }
    }
    if (rippling) {
      context.fillStyle = accent
      for (let cell = 0; cell < ripples.length; cell++) {
        const tint = ripples[cell]
        if (tint <= 0.01 || glyphs[cell] < 1) continue
        context.globalAlpha = tint
        context.fillText(chars[glyphs[cell]], (cell % cols) * cellWidth, Math.floor(cell / cols) * cellHeight)
      }
      context.globalAlpha = 1
    }
  }

  // Off screen the loop stops scheduling frames altogether, and starts again when the canvas comes back. While the
  // page scrolls it keeps the last frame and skips drawing, so the scroll has the main thread to itself.
  const loop = (time: number) => {
    frame = 0
    if (!visible) return
    if (!scrolling && time - last > 33) {
      draw(time)
      last = time
    }
    frame = requestAnimationFrame(loop)
  }

  const onScroll = () => {
    scrolling = true
    window.clearTimeout(scrollTimer)
    scrollTimer = window.setTimeout(() => (scrolling = false), 150)
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible && motion && !frame) frame = requestAnimationFrame(loop)
  })
  observer.observe(canvas)

  measure()
  // The canvas spans the window and the text it avoids can move (a wrapped title, a late font), so either one
  // resizing measures again.
  const resizeWatch = new ResizeObserver(() => {
    measure()
    if (!motion) draw(4000)
  })
  resizeWatch.observe(canvas)
  if (canvas.parentElement) resizeWatch.observe(canvas.parentElement)
  void document.fonts?.ready.then(() => {
    measure()
    if (!motion) draw(4000)
  })
  // A theme change recolours the glyphs; the still frame is also redrawn, since nothing else would repaint it.
  const themeWatch = new MutationObserver(() => {
    readColours()
    if (!motion) draw(4000)
  })
  themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

  if (motion) {
    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('pointerdown', onPress, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    frame = requestAnimationFrame(loop)
  } else {
    draw(4000)
  }

  return () => {
    cancelAnimationFrame(frame)
    window.clearTimeout(scrollTimer)
    observer.disconnect()
    resizeWatch.disconnect()
    themeWatch.disconnect()
    window.removeEventListener('pointermove', onPointer)
    window.removeEventListener('pointerdown', onPress)
    window.removeEventListener('scroll', onScroll)
  }
}
