import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Search } from 'lucide-react'
import LazyBoundary from '@/components/shared/LazyBoundary'
import { Button } from '@/components/ui/button'
import { Kbd } from '@/components/ui/kbd'
import { hitArea } from '@/lib/hitArea'
import { useUiStore } from '@/stores/ui'

// The dialog and its search list are a separate chunk, downloaded on first open.
const CommandPaletteDialog = lazy(() => import('./CommandPaletteDialog'))

/**
 * The search palette: the header trigger, Ctrl/⌘ + K from anywhere, and any component that sets `paletteOpen` in the
 * UI store. The dialog loads on first open.
 */
function CommandPalette() {
  const open = useUiStore((state) => state.paletteOpen)
  const setOpen = useUiStore((state) => state.setPaletteOpen)
  const [everOpened, setEverOpened] = useState(false)
  // Server render and first paint say Ctrl; Mac and iOS get ⌘ after mount.
  const [isMac, setIsMac] = useState(false)
  // The dialog has no trigger element, and Radix only returns focus to a trigger. So remember what had focus when
  // the palette opened and put focus back there when it closes, or keyboard users land on the page body.
  const opener = useRef<HTMLElement | null>(null)

  // The store notifies synchronously, before React renders the dialog, so the focused element is still the opener.
  useEffect(
    () =>
      useUiStore.subscribe((state, previous) => {
        if (state.paletteOpen && !previous.paletteOpen) {
          opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
        } else if (!state.paletteOpen && previous.paletteOpen) {
          // On close, focus returns to the opener on the next tick, once the dialog has let go of it.
          const target = opener.current
          window.setTimeout(() => target?.focus(), 0)
        }
      }),
    [],
  )
  // The dialog's code is only downloaded once the palette has been opened.
  useEffect(() => {
    if (open) setEverOpened(true)
  }, [open])

  // After mount: pick the right shortcut label and listen for Ctrl/⌘ + K, which toggles the palette.
  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/i.test(navigator.platform))
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setOpen((current) => !current)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [setOpen])

  return (
    <>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className={`${hitArea} gap-2 text-muted-foreground max-[620px]:size-11`}
        onClick={() => setOpen(true)}
        aria-label="Search portfolio"
      >
        <Search />
        {/* The label and shortcut hint need room: below 1180px the header would run the nav into them. */}
        <span className="hidden min-[1180px]:inline">Search</span>
        <span className="hidden items-center gap-1 desktop:min-[1180px]:inline-flex" aria-hidden="true">
          <Kbd>{isMac ? '⌘' : 'Ctrl'}</Kbd>
          <Kbd>K</Kbd>
        </span>
      </Button>
      {everOpened && (
        <LazyBoundary
          label="Search"
          onFail={() => {
            setOpen(false)
            setEverOpened(false)
          }}
        >
          <Suspense fallback={null}>
            <CommandPaletteDialog open={open} onOpenChange={setOpen} />
          </Suspense>
        </LazyBoundary>
      )}
    </>
  )
}

export default CommandPalette
