import { ArrowUpRight, Download } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { toast } from '@/lib/toast'
import { useCopy } from '@/hooks/useCopy'
import { useVancouverClock } from '@/hooks/useVancouverClock'
import { site } from '@/data/site'
import { cn } from '@/lib/utils'

// The site's pages, listed in the footer row. Phones reach them from the tab bar and menu instead.
const footerLinks = [
  { to: '/projects', label: 'Work' },
  { to: '/ai-workflow', label: 'AI Workflow' },
  { to: '/writeups', label: 'Writeups' },
  { to: '/lab', label: 'Lab' },
  { to: '/about', label: 'About' },
  { to: '/resume', label: 'Resume' },
  { to: '/contact', label: 'Contact' },
  { to: '/how-its-built', label: "How it's built" },
]

const profiles = [
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'GitHub', href: site.github },
  { label: 'Resume, PDF', href: site.resume.href, download: site.resume.filename },
]

const area = site.availability.area.replace(' and ', ' or ')
// "Open to full-time roles": the phone band's short status line.
const openTo = `Open to ${site.availability.roles.replace(' developer', '')}`

// A phone tile: what it is on the first line, what tapping it does on the second.
const tile =
  'flex min-h-[72px] w-full cursor-pointer flex-col items-start justify-center gap-1 rounded-xl border-0 bg-foreground/[0.07] px-4 py-3 text-left text-[16px] text-foreground no-underline transition-colors active:bg-foreground/[0.14]'
const tileHint = 'flex items-center gap-1 font-mono text-[13px] text-muted-foreground'

/** "Copy email", confirmed in place and with a toast (or explained, when the clipboard is blocked). */
function useCopyEmail() {
  const { copied, copy } = useCopy()
  const onClick = async () => {
    if (await copy(site.email)) toast.success('Email copied', { description: site.email })
    else toast.error('Could not copy', { description: `Email me at ${site.email}` })
  }
  return { copied, onClick: () => void onClick() }
}

function CopyEmail() {
  const { copied, onClick } = useCopyEmail()
  return (
    <button
      type="button"
      onClick={onClick}
      className="h-12 cursor-pointer rounded-full border border-foreground/25 bg-transparent px-5 font-mono text-[13px] text-foreground transition-colors hover:bg-foreground hover:text-background"
    >
      {copied ? 'Copied' : 'Copy email'}
    </button>
  )
}

/** The phone version of the ways to reach me: four tiles, two by two. */
function ContactTiles() {
  const { copied, onClick } = useCopyEmail()
  return (
    <ul className="m-0 grid list-none grid-cols-2 gap-2.5 p-0 min-[621px]:hidden" aria-label="Ways to reach me">
      <li>
        <button type="button" onClick={onClick} className={tile}>
          Email
          <span className={tileHint}>{copied ? 'Copied' : 'Tap to copy'}</span>
        </button>
      </li>
      <li>
        <a href={site.resume.href} download={site.resume.filename} className={tile}>
          Resume
          <span className={tileHint}>
            PDF <Download size={13} aria-hidden="true" />
          </span>
        </a>
      </li>
      {profiles
        .filter((profile) => !profile.download)
        .map(({ label, href }) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noreferrer" className={tile}>
              {label}
              <span className={tileHint}>
                Opens <ArrowUpRight size={13} aria-hidden="true" />
                <span className="sr-only">in a new tab</span>
              </span>
            </a>
          </li>
        ))}
    </ul>
  )
}

/**
 * The ink band at the end of every page: the question, availability and ways to reach me, then the footer row.
 * The Contact page already is that question, so there it shows only the footer row.
 */
function SiteFooter() {
  const { pathname } = useLocation()
  const clock = useVancouverClock(15_000)
  const full = pathname !== '/contact'

  return (
    <footer data-theme="dark" className="bg-[var(--ink-panel)] pb-[var(--tab-bar-height)] text-foreground print:hidden">
      <div
        className={cn(
          'section-wrap flex flex-col gap-[clamp(48px,6vw,88px)] max-[620px]:gap-8',
          full && 'pt-[clamp(88px,10vw,144px)] max-[620px]:pt-14',
        )}
      >
        {full && (
          <section
            id="contact"
            aria-labelledby="contact-title"
            className="flex flex-col gap-[clamp(48px,6vw,88px)] max-[620px]:gap-2.5"
          >
            <div className="flex flex-col gap-[clamp(24px,3vw,40px)] max-[620px]:gap-4">
              <p className="m-0 hidden items-center gap-2.5 font-mono text-[13px] text-muted-foreground max-[620px]:flex">
                <span aria-hidden="true" className="size-2 flex-none rounded-full bg-success" />
                {openTo}
              </p>
              <h2
                id="contact-title"
                className="m-0 text-[clamp(2.75rem,7vw,7rem)] leading-[0.95] font-[650] tracking-[-0.045em] max-[620px]:text-[2.375rem] max-[620px]:leading-[1.02]"
              >
                Have an interesting <span className="text-primary">problem?</span>
              </h2>
              <p className="m-0 max-w-[64ch] text-[clamp(1.0625rem,1.4vw,1.1875rem)] leading-[1.6] text-muted-foreground max-[620px]:hidden">
                Open to {site.availability.roles} in {area}. Graduating {site.school}, {site.graduation}. Tell me what
                you&apos;re building and I&apos;ll reply within two business days.
              </p>
              <p className="m-0 hidden text-[17px] leading-[1.6] text-muted-foreground max-[620px]:block">
                {area}. Graduating {site.school}, {site.graduation}. I reply within two business days.
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3 max-[620px]:mt-2">
                <Link
                  to="/contact"
                  className="inline-flex h-12 items-center gap-2.5 rounded-full bg-foreground px-[22px] text-[15px] text-background no-underline transition-colors hover:bg-primary-fill hover:text-primary-foreground max-[620px]:h-14 max-[620px]:w-full max-[620px]:justify-center max-[620px]:bg-primary-fill max-[620px]:text-[17px] max-[620px]:font-semibold max-[620px]:text-primary-foreground"
                >
                  Send a message <span aria-hidden="true">→</span>
                </Link>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex h-12 items-center rounded-full border border-foreground/25 px-5 font-mono text-[13px] text-foreground no-underline transition-colors hover:bg-foreground hover:text-background max-[620px]:hidden"
                >
                  Email me
                </a>
                <span className="contents max-[620px]:hidden">
                  <CopyEmail />
                </span>
              </div>
            </div>
            <ContactTiles />
            <ul
              className="m-0 flex list-none flex-wrap border-t border-foreground/15 p-0 max-[620px]:hidden"
              aria-label="Profiles and resume"
            >
              {profiles.map(({ label, href, download }) => (
                <li key={label} className="flex flex-[1_1_200px]">
                  <a
                    href={href}
                    {...(download ? { download } : { target: '_blank', rel: 'noreferrer' })}
                    className="flex w-full items-center justify-between py-6 pr-6 text-[17px] text-foreground no-underline transition-colors hover:text-primary"
                  >
                    {label}
                    {download ? (
                      <Download size={18} aria-hidden="true" />
                    ) : (
                      <>
                        <ArrowUpRight size={18} aria-hidden="true" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-foreground/15 pt-6 pb-10 font-mono text-[13px] text-muted-foreground max-[620px]:flex-nowrap max-[620px]:pt-4 max-[620px]:pb-6">
          <span className="max-[620px]:hidden">
            Made in Vancouver / {__BUILD_YEAR__}
            {clock && (
              <>
                {' '}
                · <time>{clock.short}</time>
              </>
            )}
          </span>
          {/* Phones keep it short: the city and its time. */}
          <span className="hidden whitespace-nowrap max-[620px]:inline">
            Vancouver
            {/* The city already says the time zone, so the label after the time is left off. */}
            {clock && (
              <>
                {' '}
                · <time>{clock.short.replace(/\s\S+$/, '')}</time>
              </>
            )}
          </span>
          <nav className="flex flex-wrap gap-x-5 max-[620px]:hidden" aria-label="Footer">
            {footerLinks.map(({ to, label }) => (
              <Link
                key={to}
                className="inline-flex min-h-11 items-center text-muted-foreground no-underline hover:text-foreground"
                to={to}
              >
                {label}
              </Link>
            ))}
          </nav>
          <a
            className="inline-flex min-h-11 flex-none items-center text-muted-foreground no-underline hover:text-foreground max-[620px]:text-foreground"
            href="#main"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
