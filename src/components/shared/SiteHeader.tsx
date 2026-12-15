import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import {
  Bot,
  BriefcaseBusiness,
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
import { site } from '@/data/site'
import { hitArea } from '@/lib/hitArea'
import { useUiStore } from '@/stores/ui'

// Started early (focus, touch) so the menu is usually ready by the time it is opened.
const loadMobileNav = () => import('./MobileNavSheet')
const MobileNavSheet = lazy(loadMobileNav)
// Early downloads ignore failures; LazyBoundary handles them if the menu is actually opened.
const preloadMobileNav = () => void loadMobileNav().catch(() => {})

// The header links, one per page.
const navLinks = [
  { to: '/projects', label: 'Work', section: 'work', pages: ['/projects', '/work/'] },
  { to: '/ai-workflow', label: 'AI Workflow', section: 'ai', pages: ['/ai-workflow'] },
  { to: '/writeups', label: 'Writeups', section: 'writeups', pages: ['/writeups'] },
  { to: '/about', label: 'About', section: 'about', pages: ['/about'] },
  { to: '/contact', label: 'Contact', section: 'contact', pages: ['/contact'] },
] as const

// The phone tab bar: home and the four main pages. Contact, Lab and the rest are in the phone menu.
const tabLinks = [
  { to: '/', label: 'Home', Icon: House },
  { to: '/projects', label: 'Work', Icon: BriefcaseBusiness },
  { to: '/ai-workflow', label: 'AI', Icon: Bot },
  { to: '/writeups', label: 'Writeups', Icon: NotebookPen },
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
  writeups: 'writeups',
  about: 'about',
  contact: 'contact',
}

// Profiles and the resume file at the bottom of the phone menu; email is on the Contact page.
const socials = [
  { label: 'GitHub', href: site.github, Icon: Github, external: true },
  { label: 'LinkedIn', href: site.linkedin, Icon: Linkedin, external: true },
  { label: 'Resume PDF', href: site.resume.href, Icon: Download, download: site.resume.filename },
]

/** The sticky header: wordmark, links, search, the Settings menu, the resume and, on phones, the menu button. */
function SiteHeader() {
  const { pathname } = useLocation()
  const scheme = useUiStore((state) => state.scheme)
  const toggleScheme = useUiStore((state) => state.toggleScheme)
  const menuOpen = useUiStore((state) => state.menuOpen)
  const setMenuOpen = useUiStore((state) => state.setMenuOpen)
  const [menuEverOpened, setMenuEverOpened] = useState(false)
  const [menuLoading, setMenuLoading] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const activeSection = useActiveSection(Object.keys(sectionOwner), pathname === '/')
  const activeOwner = activeSection ? sectionOwner[activeSection] : null

  // On phone widths, fetch the menu once the browser is idle, so the first tap slides it open with no wait.
  useEffect(() => {
    if (!window.matchMedia('(max-width: 959px)').matches) return
    const idle = window.requestIdleCallback ?? ((callback: () => void) => window.setTimeout(callback, 1500))
    idle(preloadMobileNav)
  }, [])

  /** `location` while its section is in view on the home page, `page` while you are on its own page. */
  const currentFor = (link: (typeof navLinks)[number] | (typeof menuLinks)[number]) => {
    if ('page' in link && pathname.startsWith(link.page)) return 'page' as const
    if ('pages' in link && link.pages.some((page) => pathname.startsWith(page))) return 'page' as const
    if (pathname === '/' && 'section' in link && link.section === activeOwner) return 'location' as const
    return undefined
  }

  /** A tab is current on its own pages; on the home page Home is current until a section of it takes over. */
  const tabCurrent = (to: string) => {
    if (to === '/') return pathname === '/' && !activeOwner ? ('page' as const) : undefined
    const link = navLinks.find((item) => item.to === to)
    return link && currentFor(link)
  }

  return (
    <>
      <header className="site-header sticky top-0 z-20 grid min-h-[var(--header-height)] w-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-6 border-b border-nav-border px-[max(var(--gutter),calc((100%-var(--content-max))/2))] max-[959px]:grid-cols-[minmax(0,1fr)_auto] print:hidden">
        <Link
          className="inline-flex min-h-11 items-center justify-self-start font-display text-[18px] font-bold tracking-[-0.02em] text-foreground no-underline"
          to="/"
          aria-label="Shervin Babaei, home"
        >
          <span>
            {site.name}
            <span className="text-[1.7em] leading-[0] text-highlight" aria-hidden="true">
              .
            </span>
          </span>
        </Link>
        {/* The page links sit alone in the middle; the tools (search, theme, resume) are grouped quietly on the right. */}
        <nav className="flex items-center gap-1 text-[15px] max-[959px]:hidden" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              className="inline-flex h-9 items-center rounded-full px-3.5 text-nav-text no-underline transition-colors hover:bg-surface-hover aria-[current]:bg-surface-hover aria-[current]:font-medium aria-[current]:text-nav-active"
              to={link.to}
              aria-current={currentFor(link)}
            >
              {link.label}
            </Link>
          ))}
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
          <a
            href={site.resume.href}
            download={site.resume.filename}
            aria-label="Download resume (PDF)"
            className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-full border border-foreground/20 px-4 text-[15px] text-foreground no-underline transition-colors hover:bg-foreground hover:text-background max-[959px]:hidden"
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
                  onClosed={() => menuButton.current?.focus()}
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
        className="site-tab-bar fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-nav-border px-[max(4px,calc((100%-36rem)/2))] pb-[env(safe-area-inset-bottom)] min-[960px]:hidden print:hidden"
      >
        {tabLinks.map(({ to, label, Icon }) => (
          <Link
            key={to}
            to={to}
            aria-current={tabCurrent(to)}
            className="group relative flex h-16 flex-col items-center justify-center gap-1 text-[13px] leading-none text-nav-text no-underline transition-colors active:text-foreground aria-[current]:font-medium aria-[current]:text-primary"
          >
            <span
              aria-hidden="true"
              className="absolute top-1.5 size-1 rounded-full bg-primary opacity-0 transition-opacity group-aria-[current]:opacity-100"
            />
            <Icon className="size-[22px] stroke-[1.75] group-aria-[current]:stroke-2" aria-hidden="true" />
            {label}
          </Link>
        ))}
      </nav>
    </>
  )
}

export default SiteHeader
