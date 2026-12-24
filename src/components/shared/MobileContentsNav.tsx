import { useRef } from 'react'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useScrollActiveChip } from '@/hooks/useScrollActiveChip'
import { cn } from '@/lib/utils'

/**
 * A sticky row of section chips on narrow screens, for pages whose desktop contents list lives in a rail.
 * The chips scroll sideways when there are many; the section being read is highlighted and scrolled into view
 * automatically as the page moves, and the reader can also swipe the row.
 */
function MobileContentsNav({ items }: { items: { id: string; label: string }[] }) {
  const listRef = useRef<HTMLOListElement>(null)
  const active = useActiveSection(
    items.map((item) => item.id),
    true,
  )
  useScrollActiveChip(listRef, active)
  if (items.length < 3) return null
  return (
    <nav
      aria-label="On this page"
      className="sticky top-[var(--header-height)] z-10 mb-6 min-[1024px]:hidden print:hidden"
    >
      <div className="relative">
        <ol
          ref={listRef}
          className="m-0 scrollbar-none flex list-none gap-2 overflow-x-auto overscroll-x-contain border-y border-foreground/15 bg-background/95 py-2 backdrop-blur"
        >
          {items.map((item) => {
            const current = active === item.id
            return (
              <li key={item.id} className="shrink-0">
                <a
                  href={`#${item.id}`}
                  data-section={item.id}
                  aria-current={current ? 'location' : undefined}
                  className={cn(
                    'inline-flex min-h-11 items-center rounded-full px-3.5 text-label whitespace-nowrap no-underline transition-colors',
                    current
                      ? 'bg-foreground font-medium text-background'
                      : 'bg-surface-hover text-muted-foreground active:text-foreground',
                  )}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ol>
      </div>
    </nav>
  )
}

export default MobileContentsNav
