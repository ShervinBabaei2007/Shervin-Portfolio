import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import ContactForm from '@/components/shared/ContactForm'
import PageHero from '@/components/shared/PageHero'
import Reveal from '@/components/shared/Reveal'
import { useCopy } from '@/hooks/useCopy'
import { useVancouverClock } from '@/hooks/useVancouverClock'
import { availabilityLine, site } from '@/data/site'
import { toast } from 'sonner'

const routes = [
  { label: 'LinkedIn', detail: 'Connect professionally', href: site.linkedin },
  { label: 'GitHub', detail: "See what I'm building", href: site.github },
  {
    label: 'Resume',
    detail: 'Full-Stack, Backend or Frontend PDF',
    href: '/resume',
  },
]

const rowClass = 'flex items-center justify-between gap-4 border-b border-foreground/15 py-[22px]'
const labelClass = 'block font-mono text-label text-muted-foreground'
const valueClass = 'block font-display text-[clamp(1.25rem,1.8vw,1.5rem)] font-semibold tracking-[-0.025em]'

/** The Contact page: every way to reach me on the left, the form on the right. */
function ContactPage() {
  const { copied, copy } = useCopy()
  const clock = useVancouverClock(15_000)

  const copyEmail = async () => {
    if (await copy(site.email)) toast.success('Email copied', { description: site.email })
    else toast.error('Could not copy', { description: `Email me at ${site.email}` })
  }

  return (
    <>
      <PageHero
        id="contact-page-title"
        command="mail shervin"

        title={
          <>
            Have an interesting <span className="text-primary">problem?</span>
          </>
        }
        lead={`${availabilityLine()} Graduating ${site.graduation}. Tell me about the role or what you're building.`}
      />
      <section className="section-wrap pb-[clamp(88px,10vw,144px)]" aria-label="Ways to reach me">
        <div className="flex flex-wrap items-start gap-[clamp(40px,5vw,72px)]">
          <Reveal>
            <div className="min-w-0 flex-[4_1_300px] border-t border-foreground/15">
              <div className={rowClass}>
                <span className="min-w-0">
                  <span className={labelClass}>Email</span>
                  <a
                    href={`mailto:${site.email}`}
                    className={`${valueClass} flex min-h-11 items-center [overflow-wrap:anywhere] text-foreground no-underline transition-colors hover:text-primary active:text-primary`}
                  >
                    {site.email}
                  </a>
                </span>
                <button
                  type="button"
                  onClick={() => void copyEmail()}
                  aria-label={copied ? 'Email copied' : 'Copy email'}
                  className="h-11 flex-none cursor-pointer rounded-full border border-foreground/25 bg-transparent px-4 font-mono text-label text-foreground transition-colors hover:bg-foreground hover:text-background active:bg-foreground active:text-background motion-safe:active:scale-[0.98]"
                >
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              {routes.map(({ label, detail, href }) =>
                href.startsWith('/') ? (
                  <Link
                    key={label}
                    to={href}
                    className={`${rowClass} text-foreground no-underline transition-colors hover:text-primary active:text-primary`}
                  >
                    <span>
                      <span className={labelClass}>{label}</span>
                      <span className={valueClass}>{detail}</span>
                    </span>
                    <ArrowUpRight size={18} className="flex-none" aria-hidden="true" />
                  </Link>
                ) : (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className={`${rowClass} text-foreground no-underline transition-colors hover:text-primary active:text-primary`}
                  >
                    <span>
                      <span className={labelClass}>{label}</span>
                      <span className={valueClass}>{detail}</span>
                    </span>
                    <ArrowUpRight size={18} className="flex-none" aria-hidden="true" />
                  </a>
                ),
              )}
              <p className="mt-6 mb-0 font-mono text-label text-muted-foreground">
                {site.location}
                {clock && ` · local time ${clock.short.split(' ')[0]}`}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex w-full max-w-[620px] min-w-0 flex-[5_1_460px] flex-col gap-7 rounded-lg border border-foreground/15 bg-surface p-[clamp(24px,3vw,36px)] shadow-[0_24px_48px_-36px_var(--color-shadow)]">
              <h2 className="m-0 text-[clamp(1.5rem,2.2vw,1.875rem)] leading-[1.12] tracking-[-0.03em]">
                Or send a message
              </h2>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

export default ContactPage
