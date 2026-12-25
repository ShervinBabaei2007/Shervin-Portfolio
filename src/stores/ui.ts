import { flushSync } from 'react-dom'
import { create } from 'zustand'
import type { ResumeVariantId } from '@/data/resumeOptions'

export type Scheme = 'light' | 'dark'
export type Preference = Scheme | 'system'

// index.html reads the same key before the first paint, so it stays a plain string rather than a persisted JSON blob.
const STORAGE_KEY = 'color-scheme'
const query = '(prefers-color-scheme: dark)'

// The operating system's light or dark setting.
const systemScheme = (): Scheme => (window.matchMedia(query).matches ? 'dark' : 'light')

/** Light is the default; only an explicit dark or system choice changes that. */
const storedPreference = (): Preference => {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'dark' || value === 'system' ? value : 'light'
  } catch {
    return 'light'
  }
}

// Turns a preference into the scheme to show, looking up the system setting for 'system'.
const resolve = (preference: Preference): Scheme => (preference === 'system' ? systemScheme() : preference)

/** Pins the resolved scheme on <html> as `data-theme`, which every colour token keys off. Mirrors index.html. */
function applyScheme(scheme: Scheme) {
  const root = document.documentElement
  root.dataset.theme = scheme
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')
  if (meta) meta.content = scheme
  const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  // The page background in the new theme, read from the token so the address bar always matches it.
  const background = getComputedStyle(root).getPropertyValue('--color-canvas').trim()
  if (themeColor && background) themeColor.content = background
}

/**
 * Runs a theme change as one cross-fade of the whole page. Without it, each element's own colour transition runs at
 * its own pace and the page flashes through the wrong background. Browsers without view transitions (and visitors
 * who prefer reduced motion) get an instant switch.
 */
function withSmoothSwitch(change: () => void) {
  const doc = document as Document & { startViewTransition?: (callback: () => void) => unknown }
  if (!doc.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    change()
    return
  }
  // Element transitions are paused so the live "new" page is already in its final colours while it fades in.
  const root = document.documentElement
  root.classList.add('theme-switching')
  const transition = doc.startViewTransition(() => flushSync(change)) as { finished: Promise<unknown> }
  void transition.finished.finally(() => root.classList.remove('theme-switching'))
}

type UiState = {
  /** The theme the visitor chose, and the scheme on screen (they differ while 'system' is chosen). */
  preference: Preference
  scheme: Scheme
  /** Whether the search palette is open. */
  paletteOpen: boolean
  /** Whether the home page's inspect mode is on. */
  inspecting: boolean
  /** Whether the phone navigation sheet is open. */
  menuOpen: boolean
  /** The resume version selected on the /resume page; the header and footer downloads follow it there. */
  resumeVariant: ResumeVariantId
  setPreference: (preference: Preference) => void
  toggleScheme: () => void
  setPaletteOpen: (open: boolean | ((open: boolean) => boolean)) => void
  setInspecting: (on: boolean | ((on: boolean) => boolean)) => void
  setMenuOpen: (open: boolean) => void
  setResumeVariant: (variant: ResumeVariantId) => void
}

// Accepts either a value or an updater, like a useState setter.
const next = <T>(value: T | ((current: T) => T), current: T) =>
  typeof value === 'function' ? (value as (current: T) => T)(current) : value

/**
 * Site-wide UI state that more than one component reads or changes. Every value starts at its server-rendered
 * default (light theme, everything closed), so the first client render matches the prerendered HTML; the saved theme
 * is applied after mount by `startTheme`.
 */
export const useUiStore = create<UiState>()((set, get) => ({
  preference: 'light',
  scheme: 'light',
  paletteOpen: false,
  inspecting: false,
  menuOpen: false,
  resumeVariant: 'fullstack',
  setPreference: (preference) => {
    const scheme = resolve(preference)
    withSmoothSwitch(() => {
      set({ preference, scheme })
      applyScheme(scheme)
    })
    try {
      localStorage.setItem(STORAGE_KEY, preference)
    } catch {
      /* storage unavailable: the choice lasts for this visit only */
    }
  },
  toggleScheme: () => get().setPreference(get().scheme === 'dark' ? 'light' : 'dark'),
  setPaletteOpen: (open) => set((state) => ({ paletteOpen: next(open, state.paletteOpen) })),
  setInspecting: (on) => set((state) => ({ inspecting: next(on, state.inspecting) })),
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  setResumeVariant: (resumeVariant) => set({ resumeVariant }),
}))

/**
 * Applies the saved theme, then follows the system setting while 'system' is chosen. Call once after mount; the
 * returned function stops following the system setting.
 */
export function startTheme() {
  const preference = storedPreference()
  const scheme = resolve(preference)
  useUiStore.setState({ preference, scheme })
  applyScheme(scheme)
  const media = window.matchMedia(query)
  const onChange = () => {
    if (useUiStore.getState().preference !== 'system') return
    const scheme = systemScheme()
    useUiStore.setState({ scheme })
    applyScheme(scheme)
  }
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}
