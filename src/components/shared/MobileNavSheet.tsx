import { ArrowRight, Monitor, Moon, Sun, X, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { useUiStore, type Preference } from '@/stores/ui'

/** A page link in the menu; `current` becomes its aria-current. */
export type MobileNavLink = {
  to: string
  label: string
  description: string
  Icon: LucideIcon
  current: 'page' | 'location' | undefined
}
/** A profile or file link; `external` ones open in a new tab, `download` ones save a file. */
export type MobileNavSocial = {
  label: string
  href: string
  Icon: LucideIcon
  external?: boolean
  download?: string
  onClick?: () => void
}

// The three segments of the theme switch.
const themes = [
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
  { value: 'system', label: 'System', Icon: Monitor },
] as const

// Each block rises into place a beat after the one above it, so the bottom sheet settles gently.
const glide =
  'animate-in duration-500 ease-[cubic-bezier(.32,.72,0,1)] fade-in-0 [animation-fill-mode:both] slide-in-from-bottom-4 motion-reduce:animate-none'
const groupLabel = 'm-0 font-mono text-label text-muted-foreground'

type MobileNavSheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  links: MobileNavLink[]
  socials: MobileNavSocial[]
  /** Called when the sheet has closed, so focus can go back to the button that opened it. */
  onClosed: () => void
}

/**
 * The phone menu, as a bottom sheet within thumb reach. The tab bar along the bottom already reaches the main
 * pages, so this holds the rest: the other pages, the theme and the profiles. Loaded on the first tap of the menu
 * button (see SiteHeader).
 */
function MobileNavSheet({ open, onOpenChange, links, socials, onClosed }: MobileNavSheetProps) {
  const preference = useUiStore((state) => state.preference)
  const setPreference = useUiStore((state) => state.setPreference)
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        showCloseButton={false}
        className="max-h-[92dvh] w-full gap-0 overflow-y-auto rounded-t-[28px] border-t border-foreground/15 bg-canvas sm:max-w-full"
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          onClosed()
        }}
      >
        <div aria-hidden="true" className="mx-auto mt-2.5 h-1.5 w-11 shrink-0 rounded-full bg-foreground/15" />
        <SheetHeader className="flex-row items-center gap-0 border-b border-nav-border px-[var(--gutter)] py-3">
          <SheetTitle className="font-display text-lead font-bold tracking-[-0.02em]">
            Shervin Babaei<span className="text-[1.7em] leading-[0] text-highlight">.</span>
          </SheetTitle>
          <SheetDescription className="sr-only">More pages, theme and profiles</SheetDescription>
          <SheetClose asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Close menu"
              className="ml-auto rounded-full text-muted-foreground hover:text-foreground"
            >
              <X aria-hidden="true" />
            </Button>
          </SheetClose>
        </SheetHeader>

        <div className="grid gap-4 px-[var(--gutter)] pt-4 pb-[max(20px,env(safe-area-inset-bottom))]">
          <nav className="grid gap-2.5" aria-label="Mobile navigation">
            <p className={groupLabel}>More pages</p>
            <ul className="m-0 grid list-none gap-2 p-0">
              {links.map(({ to, label, description, Icon, current }, index) => (
                <li key={to} style={{ animationDelay: `${160 + index * 55}ms` }} className={glide}>
                  <SheetClose asChild>
                    <Link
                      to={to}
                      aria-current={current}
                      className="group grid min-h-[72px] grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-x-4 rounded-2xl border border-foreground/10 bg-surface px-4 py-3 text-foreground no-underline transition-[background-color,border-color,transform] active:scale-[0.99] active:bg-surface-hover aria-[current]:border-foreground/25 aria-[current]:bg-surface-hover"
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
                        <span className="text-meta leading-snug text-muted-foreground">{description}</span>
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

          <Separator className="bg-foreground/10" />

          <div style={{ animationDelay: `${200 + links.length * 55}ms` }} className={cn('grid gap-2.5', glide)}>
            <p id="mobile-theme-label" className={groupLabel}>
              Theme
            </p>
            <div
              role="group"
              aria-labelledby="mobile-theme-label"
              className="grid grid-cols-3 gap-1 rounded-full bg-surface-hover p-1"
            >
              {themes.map(({ value, label, Icon }) => (
                <Button
                  key={value}
                  type="button"
                  variant="ghost"
                  aria-pressed={preference === value}
                  onClick={() => setPreference(value as Preference)}
                  className="h-11 cursor-pointer gap-2 rounded-full border border-transparent px-2 text-control font-normal text-text-body hover:bg-background/60 hover:text-foreground aria-pressed:border-foreground/20 aria-pressed:bg-background aria-pressed:font-semibold aria-pressed:text-foreground aria-pressed:shadow-sm"
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {label}
                </Button>
              ))}
            </div>
          </div>

          <Separator className="bg-foreground/10" />

          <div style={{ animationDelay: `${240 + links.length * 55}ms` }} className={cn('grid gap-2.5', glide)}>
            <p className={groupLabel}>Elsewhere</p>
            <ul className="m-0 grid list-none grid-cols-3 gap-2 p-0">
              {socials.map(({ label, href, Icon, external, download, onClick }) => (
                <li key={label}>
                  <Button
                    asChild
                    variant="outline"
                    className="h-auto min-h-[68px] w-full flex-col gap-1.5 rounded-2xl border-foreground/15 bg-surface px-2 py-2.5 text-meta leading-tight font-normal text-foreground shadow-none hover:bg-surface-hover"
                  >
                    <a
                      href={href}
                      download={download}
                      onClick={onClick}
                      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                      {label}
                      {external && <span className="sr-only"> (opens in a new tab)</span>}
                    </a>
                  </Button>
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
