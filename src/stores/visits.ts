import { create } from 'zustand'
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware'

// How many case studies the search palette lists under "Recently viewed".
const RECENT_LIMIT = 4

type VisitsState = {
  /** The category last chosen on the projects page. */
  projectFilter: string
  /** Case-study slugs, most recent first. */
  recentProjects: string[]
  /** Writeup slugs the visitor has opened. */
  readWriteups: string[]
  setProjectFilter: (filter: string) => void
  viewProject: (slug: string) => void
  readWriteup: (slug: string) => void
}

// localStorage can be missing or throw (private windows, blocked site data); then the state lasts for this visit only.
const safeStorage: StateStorage = {
  getItem: (name) => {
    try {
      return localStorage.getItem(name)
    } catch {
      return null
    }
  },
  setItem: (name, value) => {
    try {
      localStorage.setItem(name, value)
    } catch {
      /* not saved */
    }
  },
  removeItem: (name) => {
    try {
      localStorage.removeItem(name)
    } catch {
      /* nothing to remove */
    }
  },
}

/**
 * What this browser remembers about its own visits: the projects filter, recently viewed case studies and writeups
 * already read. It never leaves the browser. `skipHydration` keeps the first render on the defaults so it matches
 * the prerendered HTML; App calls `rehydrate()` after mount.
 */
export const useVisitsStore = create<VisitsState>()(
  persist(
    (set) => ({
      projectFilter: 'All',
      recentProjects: [],
      readWriteups: [],
      setProjectFilter: (projectFilter) => set({ projectFilter }),
      viewProject: (slug) =>
        set((state) => ({
          recentProjects: [slug, ...state.recentProjects.filter((item) => item !== slug)].slice(0, RECENT_LIMIT),
        })),
      readWriteup: (slug) =>
        set((state) => (state.readWriteups.includes(slug) ? state : { readWriteups: [...state.readWriteups, slug] })),
    }),
    {
      name: 'visits',
      version: 1,
      storage: createJSONStorage(() => safeStorage),
      skipHydration: true,
      partialize: ({ projectFilter, recentProjects, readWriteups }) => ({
        projectFilter,
        recentProjects,
        readWriteups,
      }),
    },
  ),
)

/**
 * Runs `record` once the saved visits have loaded. A page's effects run before App's (children first), so a write
 * made straight away would land before `rehydrate()` and be overwritten, or overwrite the saved history.
 */
export function afterVisitsLoad(record: () => void) {
  if (useVisitsStore.persist.hasHydrated()) {
    record()
    return () => {}
  }
  return useVisitsStore.persist.onFinishHydration(() => record())
}
