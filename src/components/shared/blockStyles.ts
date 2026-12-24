/*
 * Shared look for CodeBlock and TerminalBlock: the dark ink panel used across the site, in both themes (the figures
 * carry data-theme="dark", so the code-* tokens inside resolve dark).
 * Small text uses the tokens in tailwind.css; code scales from 13 to 15px.
 */
/** The outer panel. */
export const blockFrame = 'mt-3.5 min-w-0 overflow-hidden rounded-md bg-[var(--ink-panel)] text-code-foreground'

/** The title bar across the top. */
export const blockBar =
  'flex min-h-9 items-center justify-between gap-3 border-b border-code-border px-3.5 font-mono text-label leading-[normal] text-code-muted'

const blockPreBase =
  'm-0 px-3 pt-3.5 pb-4 font-mono text-[clamp(0.8125rem,0.78rem+0.18vw,0.9375rem)] leading-[1.6] [tab-size:2] sm:px-4'

/** The scrollable terminal area. */
export const blockPre = `${blockPreBase} overflow-x-auto focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring`

/** The code area: wraps long lines so every line is visible without sideways scrolling. */
export const blockPreWrap = `${blockPreBase} break-words whitespace-pre-wrap`

/** The caption line along the bottom. */
export const blockCaption = 'border-t border-code-border px-4 pt-2.5 pb-3 text-meta leading-[1.5] text-code-muted'
