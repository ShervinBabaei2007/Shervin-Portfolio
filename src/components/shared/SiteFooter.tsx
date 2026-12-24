import { ArrowUpRight, Check, Copy, Download, FileText, Github, Linkedin } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { toast } from '@/lib/toast'
import { useCopy } from '@/hooks/useCopy'
import { useResumeDownload } from '@/hooks/useResumeDownload'
import { site } from '@/data/site'
import { cn } from '@/lib/utils'

// The site's pages, listed in the footer row. Phones reach them from the tab bar and menu instead.
const footerLinks = [
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/resume', label: 'Resume' },
  { to: '/ai-workflow', label: 'AI workflow' },
  { to: '/writeups', label: 'Writing' },
  { to: '/lab', label: 'Lab' },
  { to: '/how-its-built', label: "How it's built" },
]

const available = `Graduating ${site.graduation} · Open to ${site.availability.area}`

const profileRow =
  'group flex min-h-[60px] items-center justify-between gap-4 border-b border-foreground/15 py-4 text-control text-foreground no-underline transition-colors hover:text-primary active:text-primary'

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
      aria-label={copied ? 'Email copied' : 'Copy email'}
      className="grid size-11 flex-none cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground active:bg-foreground/10 active:text-foreground"
    >
      {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
    </button>
  )
}

/**
 * The ink band at the end of every page: the question and ways to reach me beside the profile links, then the footer row.
 * The Contact page already is that question, so there it shows only the footer row.
 */
function SiteFooter() {
  const { pathname } = useLocation()
  const resumeDownload = useResumeDownload()
  const full = pathname !== '/contact'
  const profiles = [
    {
      label: 'Resume (PDF)',
      href: resumeDownload.href,
      download: resumeDownload.filename,
      onClick: resumeDownload.onDownload,
      Icon: FileText,
    },
    { label: 'LinkedIn', href: site.linkedin, Icon: Linkedin },
    { label: 'GitHub', href: site.github, Icon: Github },
  ]

  return (
    <footer data-theme="dark" className="site-footer pb-[var(--tab-bar-height)] text-foreground print:hidden">
      <div className={cn('section-wrap flex flex-col', full && 'pt-[clamp(72px,8vw,112px)] max-[620px]:pt-16')}>
        {full && (
          <section
            id="contact"
            aria-labelledby="contact-title"
            className="flex flex-col gap-[clamp(24px,3vw,42px)] pb-[clamp(40px,5vw,64px)] max-[620px]:pb-9"
          >
            <h2
              id="contact-title"
              className="m-0 text-[clamp(1.5rem,7vw,6.75rem)] leading-[1.02] font-[650] tracking-[-0.045em] text-balance min-[900px]:text-[clamp(3.5rem,7.5vw,6.75rem)] min-[900px]:leading-[1] min-[900px]:text-nowrap"
            >
              Have an interesting <span className="text-primary">problem?</span>
            </h2>
            <div className="grid grid-cols-1 gap-x-[clamp(40px,6vw,96px)] gap-y-10 min-[900px]:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] min-[900px]:items-start">
              <div className="flex min-w-0 flex-col items-start gap-[clamp(20px,2.4vw,28px)] min-[900px]:pt-4">
                <p className="m-0 flex items-center gap-2.5 text-control text-foreground">
                  <span
                    aria-hidden="true"
                    className="size-2 flex-none rounded-full bg-success shadow-[0_0_0_3px_color-mix(in_srgb,var(--color-success)_20%,transparent)]"
                  />
                  {available}
                </p>
                <div className="flex flex-wrap items-center gap-x-[clamp(16px,2.2vw,28px)] gap-y-3 max-[620px]:w-full max-[620px]:flex-col max-[620px]:items-stretch">
                  <Link
                    to="/contact"
                    className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-foreground px-6 text-control font-medium text-background no-underline transition-colors hover:bg-primary-fill hover:text-primary-foreground active:bg-primary-fill-active active:text-primary-foreground motion-safe:active:scale-[0.98] max-[620px]:h-14 max-[620px]:w-full max-[620px]:font-semibold"
                  >
                    Send a message{' '}
                    <span aria-hidden="true" className="transition-transform motion-safe:group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                  <div className="flex items-center gap-1 max-[620px]:justify-between">
                    <a
                      href={`mailto:${site.email}`}
                      className="inline-flex min-h-11 items-center text-control [overflow-wrap:anywhere] text-foreground no-underline transition-colors hover:text-primary active:text-primary"
                    >
                      {site.email}
                    </a>
                    <CopyEmail />
                  </div>
                </div>
              </div>
              <ul className="m-0 w-full list-none p-0" aria-label="Profiles and resume">
                {profiles.map(({ label, href, download, onClick, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      onClick={onClick}
                      {...(download ? { download } : { target: '_blank', rel: 'noreferrer' })}
                      className={profileRow}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <Icon
                          size={18}
                          aria-hidden="true"
                          className="flex-none transition-colors group-hover:text-primary"
                        />
                        {label}
                      </span>
                      {download ? (
                        <Download
                          size={18}
                          aria-hidden="true"
                          className="flex-none transition-transform motion-safe:group-hover:translate-y-0.5"
                        />
                      ) : (
                        <>
                          <ArrowUpRight
                            size={18}
                            aria-hidden="true"
                            className="flex-none transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                          />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-foreground/15 pt-6 pb-10 text-meta max-[620px]:pt-4 max-[620px]:pb-6">
          <span>
            © {__BUILD_YEAR__} {site.name}
          </span>
          <nav className="hidden flex-wrap gap-x-7 gap-y-1 max-[620px]:hidden min-[621px]:flex" aria-label="Footer">
            {footerLinks.map(({ to, label }) => (
              <Link
                key={to}
                className="inline-flex min-h-11 items-center no-underline transition-colors hover:text-primary active:text-primary"
                to={to}
              >
                {label}
              </Link>
            ))}
          </nav>
          <a
            className="group inline-flex min-h-11 flex-none items-center gap-1.5 no-underline transition-colors hover:text-primary active:text-primary"
            href="#main"
          >
            Back to top{' '}
            <span aria-hidden="true" className="transition-transform motion-safe:group-hover:-translate-y-0.5">
              ↑
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
