/** The long soft shadow of a raised card (the cards on the How this site is built page). */
export const raisedShadow = 'shadow-[0_2px_4px_var(--color-shadow),0_30px_60px_-26px_var(--color-shadow)]'

/** The full raised look: the shadow plus a border a step stronger than the default. Pair it with `border`. */
export const raised = `border-foreground/15 ${raisedShadow}`

/** The outlined pill link under a section ("All 13 projects"); it fills with ink on hover. */
export const outlinePill =
  'inline-flex h-11 items-center gap-2.5 rounded-full border border-foreground/25 px-5 text-[15px] text-foreground no-underline transition-colors hover:bg-foreground hover:text-background active:bg-foreground active:text-background motion-safe:active:scale-[0.98]'

/**
 * A screenshot frame: every frame has the same 16:10 shape and the picture sits whole in its middle, so a row of them
 * lines up whatever the screenshots' own sizes are. The frame needs `relative` (or another positioned box).
 */
export const shotFrame =
  'aspect-[16/10] overflow-hidden rounded-md bg-stage-1 [&_img]:absolute [&_img]:inset-0 [&_img]:m-auto [&_img]:h-auto [&_img]:max-h-[86%] [&_img]:w-auto [&_img]:max-w-[90%] [&_img]:rounded-sm [&_img]:shadow-[0_18px_40px_-24px_rgb(27_26_24/0.45)]'
