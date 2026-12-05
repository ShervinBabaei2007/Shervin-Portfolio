import { ArrowRight, Monitor, Moon, Sun, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { useUiStore } from '@/stores/ui'

/** A page link in the menu; `current` becomes its aria-current. */
export type MobileNavLink = {
  to: string
  label: string
  description: string
  Icon: LucideIcon
  current: 'page' | 'location' | undefined
}
/** A profile or file link; `external` ones open in a new tab, `download` ones save a file. */
export type MobileNavSocial = { label: string; href: string; Icon: LucideIcon; external?: boolean; download?: string }

// The three segments of the theme switch.
const themes = [
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
  { value: 'system', label: 'System', Icon: Monitor },
] as const

// Each block trails the panel in from the right, a beat after the one above, so the menu glides open.
const glide =
  'animate-in duration-[1000ms] ease-[cubic-bezier(.32,.72,0,1)] fade-in-0 [animation-fill-mode:both] slide-in-from-right-12'
const groupLabel = 'm-0 font-mono text-[13px] text-muted-foreground'

type MobileNavSheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  links: MobileNavLink[]
  socials: MobileNavSocial[]
  /** Called when the sheet has closed, so focus can go back to the button that opened it. */
  onClosed: () => void
}

/**
 * The phone menu. The tab bar along the bottom already reaches the main pages, so this holds the rest: the other
 * pages, the theme and the profiles. Loaded on the first tap of the menu button (see SiteHeader).
 */
function MobileNavSheet({ open, onOpenChange, links, socials, onClosed }: MobileNavSheetProps) {
  const preference = useUiStore((state) => state.preference)
  const setPreference = useUiStore((state) => state.setPreference)
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full gap-0 overflow-y-auto border-l-0 bg-canvas sm:max-w-full"
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          onClosed()
        }}
      >
        <SheetHeader className="h-[var(--header-height)] shrink-0 flex-row items-center gap-0 border-b border-nav-border px-[var(--gutter)] py-0 pr-16">
          <SheetTitle className="font-display text-[18px] font-bold tracking-[-0.02em]">
            Shervin Babaei<span className="text-[1.7em] leading-[0] text-highlight">.</span>
          </SheetTitle>
          <SheetDescription className="sr-only">More pages, theme and profiles</SheetDescription>
        </SheetHeader>

        <div className="grid gap-9 px-[var(--gutter)] pt-7 pb-[max(24px,env(safe-area-inset-bottom))]">
          <nav className="grid gap-2.5" aria-label="Mobile navigation">
            <p className={groupLabel}>More pages</p>
            <ul className="m-0 grid list-none gap-2 p-0">
              {links.map(({ to, label, description, Icon, current }, index) => (
                <li key={to} style={{ animationDelay: `${380 + index * 90}ms` }} className={glide}>
                  <SheetClose asChild>
                    <Link
                      to={to}
                      aria-current={current}
                      className="group grid min-h-[72px] grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-x-4 rounded-lg border border-foreground/10 px-3.5 py-3 text-foreground no-underline transition-colors active:bg-surface-hover aria-[current]:border-foreground/25 aria-[current]:bg-surface-hover"
                    >
                      <span
                        aria-hidden="true"
                        className="grid size-11 place-items-center rounded-full bg-surface-hover text-foreground group-aria-[current]:bg-background group-aria-[current]:text-primary"
                      >
                        <Icon className="size-5" />
                      </span>
                      <span className="grid gap-1">
                        <span className="font-display text-[1.25rem] leading-[1.1] font-semibold tracking-[-0.025em] group-aria-[current]:text-primary">
                          {label}
                        </span>
                        <span className="text-[14px] leading-snug text-muted-foreground">{description}</span>
                      </span>
                      <ArrowRight
                        className="size-[18px] text-muted-foreground group-aria-[current]:text-primary"
                        aria-hidden="true"
                      />
                    </Link>
                  </SheetClose>
                </li>
              ))}
            </ul>
          </nav>

          <div style={{ animationDelay: `${380 + links.length * 90}ms` }} className={cn('grid gap-2.5', glide)}>
            <p id="mobile-theme-label" className={groupLabel}>
              Theme
            </p>
            <div
              role="group"
              aria-labelledby="mobile-theme-label"
              className="grid grid-cols-3 gap-1 rounded-full bg-surface-hover p-1"
            >
              {themes.map(({ value, label, Icon }) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={preference === value}
                  className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-transparent bg-transparent text-[15px] text-text-body transition-colors aria-pressed:border-foreground aria-pressed:bg-background aria-pressed:font-semibold aria-pressed:text-foreground"
                  onClick={() => setPreference(value)}
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ animationDelay: `${470 + links.length * 90}ms` }} className={cn('grid gap-2.5', glide)}>
            <p className={groupLabel}>Elsewhere</p>
            <ul className="m-0 grid list-none grid-cols-3 gap-2 p-0">
              {socials.map(({ label, href, Icon, external, download }) => (
                <li key={label}>
                  <a
                    href={href}
                    download={download}
                    className="flex min-h-[76px] flex-col items-center justify-center gap-2 rounded-lg border border-foreground/15 px-2 text-center text-[14px] leading-tight text-foreground no-underline transition-colors active:bg-surface-hover"
                    {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                    {label}
                    {external && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}

export default MobileNavSheet
