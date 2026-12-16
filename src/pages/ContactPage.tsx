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
    detail: 'Full-Stack, Backend or Frontend versions',
    href: '/resume',
  },
]

const rowClass = 'flex flex-1 flex-col justify-center border-b border-foreground/15 py-5'
const labelClass = 'block font-mono text-meta text-muted-foreground'
const valueClass =
  'block font-display text-[clamp(1.0625rem,1.55vw,1.4rem)] leading-[1.2] font-semibold tracking-[-0.025em]'
const valueRowClass = 'flex items-center justify-between gap-3'

/** The Contact page: the form on the left, every other way to reach me in a card on the right. */
function ContactPage() {
  const { copied, copy } = useCopy()
  const clock = useVancouverClock(15_000)

  const copyEmail = async () => {
    if (await copy(site.email)) toast.success('Email copied', { description: site.email })
    else toast.error('Could not copy', { description: `Email me at ${site.email}` })
  }

  return (
    <>
      <div data-theme="dark" className="bg-[var(--ink-panel)] text-foreground">
        <PageHero
          id="contact-page-title"
          command="mail shervin"
          title={
            <>
              Have an interesting <span className="text-primary">problem?</span>
            </>
          }
          lead={
            <span className="min-[1280px]:block min-[1280px]:max-w-[900px] min-[1280px]:text-justify min-[1280px]:text-[1.5rem] min-[1280px]:[text-wrap:wrap] min-[1280px]:[text-align-last:justify]">
              {`${availabilityLine()} Graduating ${site.graduation}. Tell me about the role or what you're building next.`}
            </span>
          }
        />
      </div>
      <section
        className="section-wrap pt-[clamp(32px,4vw,48px)] pb-[clamp(88px,10vw,144px)]"
        aria-labelledby="contact-form-title"
      >
        <div className="grid items-start gap-x-[clamp(28px,3.2vw,44px)] gap-y-10 min-[900px]:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] min-[900px]:items-stretch">
          <Reveal>
            <div className="min-w-0">
              <div aria-hidden="true" className="flex h-px w-full bg-foreground/40">
                <span className="block w-[28%] bg-foreground" />
              </div>
              <h2 id="contact-form-title" className="mt-8 mb-0 text-h2-section tracking-[-0.03em]">
                Or send a message
              </h2>
              <div className="mt-3">
                <ContactForm />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <aside
              aria-label="Other ways to reach me"
              className="flex min-w-0 flex-col rounded-xl bg-surface-hover p-[clamp(20px,1.8vw,26px)] min-[900px]:mb-[calc(24px+48px+12px+1.6*var(--type-body))]"
            >
              <div className={rowClass}>
                <span className={labelClass}>Email</span>
                <div className={valueRowClass}>
                  <a
                    href={`mailto:${site.email}`}
                    className={`${valueClass} [overflow-wrap:anywhere] text-foreground no-underline transition-colors hover:text-primary active:text-primary`}
                  >
                    {site.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => void copyEmail()}
                    aria-label={copied ? 'Email copied' : 'Copy email'}
                    className="h-10 flex-none cursor-pointer rounded-full border border-foreground/25 bg-transparent px-4 font-mono text-meta text-foreground transition-colors hover:bg-foreground hover:text-background active:bg-foreground active:text-background motion-safe:active:scale-[0.98] pointer-coarse:h-11"
                  >
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
              {routes.map(({ label, detail, href }) =>
                href.startsWith('/') ? (
                  <Link
                    key={label}
                    to={href}
                    className={`${rowClass} block text-foreground no-underline transition-colors hover:text-primary active:text-primary`}
                  >
                    <span className={labelClass}>{label}</span>
                    <span className={valueRowClass}>
                      <span className={valueClass}>{detail}</span>
                      <ArrowUpRight size={18} className="flex-none" aria-hidden="true" />
                    </span>
                  </Link>
                ) : (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className={`${rowClass} block text-foreground no-underline transition-colors hover:text-primary active:text-primary`}
                  >
                    <span className={labelClass}>{label}</span>
                    <span className={valueRowClass}>
                      <span className={valueClass}>{detail}</span>
                      <ArrowUpRight size={18} className="flex-none" aria-hidden="true" />
                    </span>
                  </a>
                ),
              )}
              <p className="mt-5 mb-0 font-mono text-meta text-muted-foreground">
                {site.location}
                {clock && ` · local time ${clock.short.split(' ')[0]}`}
              </p>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  )
}

export default ContactPage
