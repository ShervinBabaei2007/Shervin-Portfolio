import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import {
  Bot,
  BriefcaseBusiness,
  ChevronDown,
  Download,
  FileText,
  FlaskConical,
  Github,
  Hammer,
  House,
  Linkedin,
  Mail,
  Menu,
  Moon,
  NotebookPen,
  Sun,
  UserRound,
} from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { Button } from '@/components/ui/button'
import CommandPalette from '@/components/shared/CommandPalette'
import LazyBoundary from '@/components/shared/LazyBoundary'
import PendingFlag from '@/components/shared/PendingFlag'
import { Spinner } from '@/components/ui/spinner'
import ScrollProgress from '@/components/shared/ScrollProgress'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useResumeDownload } from '@/hooks/useResumeDownload'
import { site } from '@/data/site'
import { hitArea } from '@/lib/hitArea'
import { cn } from '@/lib/utils'
import { useUiStore } from '@/stores/ui'

// Started early (focus, touch) so the menu is usually ready by the time it is opened.
const loadMobileNav = () => import('./MobileNavSheet')
const MobileNavSheet = lazy(loadMobileNav)
// Early downloads ignore failures; LazyBoundary handles them if the menu is actually opened.
const preloadMobileNav = () => void loadMobileNav().catch(() => {})

// The desktop navigation: Projects and About, an Engineering disclosure, and Contact. Resume sits beside them.
const primaryLinks = [
  { to: '/projects', label: 'Projects', section: 'work', pages: ['/projects', '/work/'] },
  { to: '/about', label: 'About', section: 'about', pages: ['/about'] },
] as const

// Grouped under Engineering so the main row stays short. Ordinary links inside a native disclosure button.
const engineeringLinks = [
  { to: '/writeups', label: 'Writing', pages: ['/writeups'] },
  { to: '/ai-workflow', label: 'AI workflow', pages: ['/ai-workflow'] },
  { to: '/lab', label: 'Lab', page: '/lab' },
  { to: '/how-its-built', label: "How it's built", page: '/how-its-built' },
] as const

const contactLink = { to: '/contact', label: 'Contact', page: '/contact' } as const

// The phone tab bar: home and the four main pages. Contact, Lab and the rest are in the phone menu.
const tabLinks = [
  { to: '/', label: 'Home', Icon: House },
  { to: '/projects', label: 'Projects', Icon: BriefcaseBusiness },
  { to: '/ai-workflow', label: 'AI', Icon: Bot },
  { to: '/writeups', label: 'Writing', Icon: NotebookPen },
  { to: '/about', label: 'About', Icon: UserRound },
] as const

// The phone menu holds only what the tab bar does not.
const menuLinks = [
  { to: '/contact', label: 'Contact', description: 'Send a message or find my email', Icon: Mail, page: '/contact' },
  { to: '/lab', label: 'Lab', description: 'Try the rate limiter in your browser', Icon: FlaskConical, page: '/lab' },
  { to: '/resume', label: 'Resume', description: 'Projects, skills and education', Icon: FileText, page: '/resume' },
  {
    to: '/how-its-built',
    label: "How it's built",
    description: 'The stack and tests behind this site',
    Icon: Hammer,
    page: '/how-its-built',
  },
] as const

/** Every home-page section, and which nav item it belongs to while you are reading it. */
const sectionOwner: Record<string, string> = {
  work: 'work',
  about: 'about',
}

// Profiles and the resume file at the bottom of the phone menu; email is on the Contact page.

const navLinkClass =
  'inline-flex h-9 items-center rounded-full px-3.5 text-nav-text no-underline transition-colors hover:bg-surface-hover active:bg-surface-hover aria-[current]:bg-surface-hover aria-[current]:font-medium aria-[current]:text-nav-active'
const menuLinkClass =
  'flex min-h-11 items-center rounded-md px-3 text-control text-foreground no-underline transition-colors hover:bg-surface-hover active:bg-surface-hover aria-[current]:bg-surface-hover aria-[current]:font-medium aria-[current]:text-primary'

/** The Engineering disclosure: a native button with expanded state, ordinary links, Escape and focus return. */
function EngineeringMenu({
  currentFor,
}: {
  currentFor: (link: (typeof engineeringLinks)[number]) => 'page' | 'location' | undefined
}) {
  const [open, setOpen] = useState(false)
  const container = useRef<HTMLLIElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()

  // Navigating to any page closes the menu.
  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!container.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <li
      ref={container}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false)
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="engineering-menu"
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowDown') return
          event.preventDefault()
          setOpen(true)
          window.requestAnimationFrame(() => {
            document.querySelector<HTMLElement>('#engineering-menu a')?.focus()
          })
        }}
        className={`${navLinkClass} cursor-pointer gap-1 border-0 bg-transparent font-[inherit]`}
      >
        Engineering
        <ChevronDown
          size={15}
          aria-hidden="true"
          className={`transition-transform motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <ul
        id="engineering-menu"
        hidden={!open}
        className="absolute top-full left-0 z-40 mt-2 min-w-[13rem] list-none rounded-lg border border-foreground/15 bg-surface p-1.5 shadow-[0_18px_40px_-24px_var(--color-shadow)]"
      >
        {engineeringLinks.map((link) => (
          <li key={link.to}>
            <Link to={link.to} aria-current={currentFor(link)} onClick={() => setOpen(false)} className={menuLinkClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  )
}

/** The sticky header: wordmark, links, search, the Settings menu, the resume and, on phones, the menu button. */
function SiteHeader() {
  const { pathname } = useLocation()
  const scheme = useUiStore((state) => state.scheme)
  const toggleScheme = useUiStore((state) => state.toggleScheme)
  const menuOpen = useUiStore((state) => state.menuOpen)
  const resumeDownload = useResumeDownload()
  const socials = [
    { label: 'GitHub', href: site.github, Icon: Github, external: true },
    { label: 'LinkedIn', href: site.linkedin, Icon: Linkedin, external: true },
    {
      label: 'Resume PDF',
      href: resumeDownload.href,
      Icon: Download,
      download: resumeDownload.filename,
      onClick: resumeDownload.onDownload,
    },
  ]
  const setMenuOpen = useUiStore((state) => state.setMenuOpen)
  const [menuEverOpened, setMenuEverOpened] = useState(false)
  const [menuLoading, setMenuLoading] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  // On phones the tab bar stays on Home while reading the home page, instead of hopping between sections on scroll.
  const [mobile, setMobile] = useState(false)
  useEffect(() => {
    const media = window.matchMedia('(max-width: 959px)')
    const update = () => setMobile(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  const activeSection = useActiveSection(Object.keys(sectionOwner), pathname === '/' && !mobile)
  const activeOwner = activeSection ? sectionOwner[activeSection] : null

  // On phone widths, fetch the menu once the browser is idle, so the first tap slides it open with no wait.
  useEffect(() => {
    if (!window.matchMedia('(max-width: 959px)').matches) return
    const idle = window.requestIdleCallback ?? ((callback: () => void) => window.setTimeout(callback, 1500))
    idle(preloadMobileNav)
  }, [])

  /** `location` while its section is in view on the home page, `page` while you are on its own page. */
  const currentFor = (
    link:
      | (typeof primaryLinks)[number]
      | (typeof engineeringLinks)[number]
      | typeof contactLink
      | (typeof menuLinks)[number],
  ) => {
    if ('page' in link && pathname.startsWith(link.page)) return 'page' as const
    if ('pages' in link && link.pages.some((page) => pathname.startsWith(page))) return 'page' as const
    if (pathname === '/' && 'section' in link && link.section === activeOwner) return 'location' as const
    return undefined
  }

  /** A tab is current on its own pages; on the home page Home is current until a section of it takes over. */
  const tabCurrent = (to: string) => {
    if (to === '/') return pathname === '/' && !activeOwner ? ('page' as const) : undefined
    const link = primaryLinks.find((item) => item.to === to)
    if (link) return currentFor(link)
    const engineering = engineeringLinks.find((item) => item.to === to)
    return engineering ? currentFor(engineering) : undefined
  }
  const activeTab = tabLinks.findIndex(({ to }) => Boolean(tabCurrent(to)))

  return (
    <>
      <header className="site-header sticky top-0 z-20 grid min-h-[var(--header-height)] w-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 border-b border-nav-border px-[max(var(--gutter),calc((100%-var(--content-max))/2))] max-[959px]:grid-cols-[minmax(0,1fr)_auto] min-[960px]:gap-6 print:hidden">
        <Link
          className="inline-flex min-h-11 items-center justify-self-start font-display text-control font-bold tracking-[-0.02em] text-foreground no-underline transition-opacity active:opacity-80 min-[360px]:text-body min-[960px]:text-lead"
          to="/"
          aria-label="Shervin Babaei, home"
        >
          <span className="whitespace-nowrap">
            {site.name}
            <span className="text-[1.7em] leading-[0] text-highlight" aria-hidden="true">
              .
            </span>
          </span>
        </Link>
        {/* The page links sit alone in the middle; the tools (search, theme, resume) are grouped quietly on the right. */}
        <nav className="justify-self-center text-control max-[959px]:hidden" aria-label="Main navigation">
          <ul className="m-0 flex list-none items-center gap-1 p-0">
            {primaryLinks.map((link) => (
              <li key={link.to}>
                <Link className={navLinkClass} to={link.to} aria-current={currentFor(link)}>
                  {link.label}
                </Link>
              </li>
            ))}
            <EngineeringMenu currentFor={currentFor} />
            <li>
              <Link className={navLinkClass} to={contactLink.to} aria-current={currentFor(contactLink)}>
                {contactLink.label}
              </Link>
            </li>
          </ul>
        </nav>
        <div className="flex items-center gap-1 justify-self-end max-[620px]:gap-0">
          <CommandPalette />
          {/* One click flips light and dark; the icon shows the theme you are in. The phone menu also offers System. */}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={scheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={scheme === 'dark' ? 'Dark theme (switch to light)' : 'Light theme (switch to dark)'}
            className={`${hitArea} cursor-pointer rounded-full text-muted-foreground hover:text-foreground max-[959px]:hidden`}
            onClick={toggleScheme}
          >
            {scheme === 'dark' ? <Moon /> : <Sun />}
          </Button>
          {/* On small screens the resume is the first utility beside the menu button. */}
          <a
            href={resumeDownload.href}
            download={resumeDownload.filename}
            onClick={resumeDownload.onDownload}
            aria-label="Download resume (PDF)"
            className="inline-flex h-11 items-center gap-1 rounded-full px-2 text-label text-foreground no-underline transition-colors hover:bg-surface-hover active:bg-surface-hover max-[359px]:w-11 max-[359px]:justify-center min-[380px]:gap-1.5 min-[380px]:px-3 min-[380px]:text-control min-[960px]:hidden"
          >
            <span className="max-[359px]:sr-only">Resume</span> <Download size={15} aria-hidden="true" />
          </a>
          <a
            href={resumeDownload.href}
            download={resumeDownload.filename}
            onClick={resumeDownload.onDownload}
            aria-label="Download resume (PDF)"
            className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-full border border-foreground/20 px-4 text-control text-foreground no-underline transition-colors hover:bg-foreground hover:text-background active:bg-foreground active:text-background max-[959px]:hidden"
          >
            Resume <Download size={15} aria-hidden="true" />
          </a>
          <Button
            ref={menuButton}
            variant="ghost"
            size="icon-sm"
            className="max-[959px]:size-11 min-[960px]:hidden"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-busy={menuLoading}
            onFocus={preloadMobileNav}
            onTouchStart={preloadMobileNav}
            onClick={() => {
              setMenuEverOpened(true)
              setMenuOpen(true)
            }}
          >
            {menuLoading ? <Spinner aria-hidden="true" role="presentation" /> : <Menu />}
          </Button>
          {menuEverOpened && (
            <LazyBoundary
              label="Menu"
              onFail={() => {
                setMenuOpen(false)
                setMenuEverOpened(false)
                setMenuLoading(false)
              }}
            >
              <Suspense fallback={<PendingFlag onChange={setMenuLoading} />}>
                <MobileNavSheet
                  open={menuOpen}
                  onOpenChange={setMenuOpen}
                  links={menuLinks.map((link) => ({
                    to: link.to,
                    label: link.label,
                    description: link.description,
                    Icon: link.Icon,
                    current: currentFor(link),
                  }))}
                  socials={socials}
                  onClosed={() => menuButton.current?.focus({ preventScroll: true })}
                />
              </Suspense>
            </LazyBoundary>
          )}
        </div>
        <ScrollProgress />
      </header>
      {/* Outside the header: its backdrop blur would otherwise make the header the box this bar is fixed to. */}
      <nav
        aria-label="Pages"
        className="site-tab-bar fixed inset-x-0 bottom-0 z-30 border-t border-primary/20 px-1.5 pt-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] min-[960px]:hidden print:hidden"
      >
        <div className="relative grid h-16 grid-cols-5">
          <span
            aria-hidden="true"
            className={cn(
              'site-tab-indicator pointer-events-none absolute inset-y-0 left-0 w-1/5 rounded-[20px] bg-primary-fill transition-[transform,opacity] duration-500 ease-[cubic-bezier(.32,.72,0,1)] motion-reduce:transition-none',
              activeTab < 0 && 'opacity-0',
            )}
            style={{ transform: `translateX(${Math.max(activeTab, 0) * 100}%)` }}
          />
          {tabLinks.map(({ to, label, Icon }) => (
            <Link
              key={to}
              to={to}
              aria-current={tabCurrent(to)}
              className="group relative z-10 flex flex-col items-center justify-center gap-1 rounded-[20px] text-label leading-none text-muted-foreground no-underline transition-[color,transform] duration-200 hover:text-foreground active:scale-[0.94] active:text-foreground aria-[current]:font-semibold aria-[current]:text-primary-foreground aria-[current]:hover:text-primary-foreground"
            >
              <Icon
                aria-hidden="true"
                className="size-[21px] stroke-[1.75] transition-[transform,stroke-width] duration-300 ease-[cubic-bezier(.32,.72,0,1)] group-aria-[current]:-translate-y-0.5 group-aria-[current]:scale-110 group-aria-[current]:stroke-[2] motion-reduce:transition-none"
              />
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  )
}

export default SiteHeader
