import { lazy, Suspense, useEffect, type CSSProperties } from 'react'
import { ArrowUpRight, Download } from 'lucide-react'
import { Link } from 'react-router'
import { facts, hackathonLine } from '@/data/facts'
import { site } from '@/data/site'
import { useUiStore } from '@/stores/ui'

const InspectOverlay = lazy(() => import('@/components/home/InspectOverlay'))

const program = `${site.school} ${site.program.replace('Diploma in ', '')}`

// The proof card along the bottom of the hero, from 621px up.
const bandFacts = [
  { label: 'Education', text: `BCIT Full-Stack Web · ${facts.gpa} average` },
  { label: 'Tech lead', text: 'Tu-Do · Tri-Cities Chamber of Commerce' },
  { label: 'Hackathon', text: `${facts.hackathon.placement} teams · ${facts.hackathon.name}` },
]

const proofMetrics = [
  { value: facts.traceback.tests, label: 'automated tests' },
  { value: facts.traceback.benchmarkCases, label: 'benchmark cases' },
  { value: facts.traceback.aiCases, label: 'AI evaluation cases' },
]

// On a phone the band gives way to this list under the buttons.
const phoneFacts = [
  { label: 'Tech lead', text: 'Tu-Do, a client project for the Tri-Cities Chamber of Commerce' },
  { label: 'Hackathon', text: hackathonLine },
  { label: 'Graduating', text: `${site.graduation} · ${program}` },
]

// "Open to full-time roles · Vancouver or Toronto": short enough for one line on a phone.
const roles = site.availability.roles.replace(' developer', '')
const area = site.availability.area.replace(' and ', ' or ')
const openTo = `Open to ${roles} · ${area}`
// Until a start date is set in site.ts, roles start after graduation.
const startDate = site.availability.from || site.graduation

const profiles = [
  { label: 'GitHub', href: site.github },
  { label: 'LinkedIn', href: site.linkedin },
]

const quietLink =
  'inline-flex min-h-11 items-center gap-1.5 text-foreground underline decoration-foreground/35 decoration-1 underline-offset-4 transition-colors hover:text-primary hover:decoration-current'

// Staggered entrance: the delay for the .rise rule in tailwind.css.
const rise = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

/** The top of the home page: who I am, what I do, the main action with the resume and profiles, and a dark panel of proof. */
function Hero() {
  // In the UI store, so another page (How this site is built) can send a visitor here with inspect mode already on.
  const inspecting = useUiStore((state) => state.inspecting)
  const setInspecting = useUiStore((state) => state.setInspecting)

  // Press I to toggle inspect mode (not while typing, not with a modifier, and not inside a dialog), Esc to leave it.
  // Inspect mode is a mouse feature (it reads what is under the pointer), so touch screens don't get the shortcut.
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement
      if (target.closest('input, textarea, select, [contenteditable="true"], [role="dialog"]')) return
      if (event.key === 'i' || event.key === 'I') setInspecting((on) => !on)
      else if (event.key === 'Escape') setInspecting(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setInspecting])

  // Leaving the home page ends inspect mode, so it is off when the visitor comes back.
  useEffect(() => () => setInspecting(false), [setInspecting])

  // On desktop the hero fills the first screen, so Selected work starts below the fold and "See my work" glides to it.
  // Its bottom margin plus the work section's top padding match the Writeups band's padding (56-96px); the margin is
  // here rather than on #work so the glide still stops right above the heading.
  return (
    <section
      className="relative mb-[clamp(32px,4vw,56px)] min-[1030px]:flex min-[1030px]:min-h-[calc(100svh-var(--header-height))] min-[1030px]:flex-col print:mb-0 print:min-h-0"
      id="home"
      aria-labelledby="hero-title"
    >
      <div className="section-wrap flex flex-1 flex-col justify-center pt-[clamp(24px,5vw,72px)] pb-[clamp(32px,5vw,72px)] print:py-4">
        {/* Phones lead with availability, the first thing a recruiter checks, in place of the band. */}
        <p
          data-calm
          style={rise(0)}
          className="rise mb-5 hidden w-fit max-w-full items-center gap-2.5 rounded-2xl bg-surface-hover px-3.5 py-2 text-[14px] leading-snug text-foreground max-[620px]:flex"
        >
          <span
            aria-hidden="true"
            className="size-2 flex-none rounded-full bg-success shadow-[0_0_0_3px_color-mix(in_srgb,var(--color-success)_20%,transparent)]"
          />
          {openTo}
        </p>
        {/* The name is the first and largest thing on the page; the tagline under it says what I do. */}
        <div data-calm className="flex flex-col gap-[clamp(16px,2.2vw,32px)]">
          <h1
            id="hero-title"
            style={rise(80)}
            className="rise m-0 text-[clamp(2.875rem,7.6vw,7.5rem)] leading-[0.95] font-[650] tracking-[-0.05em]"
          >
            {site.name}
            <span className="text-highlight" aria-hidden="true">
              .
            </span>
          </h1>
          <p
            style={rise(170)}
            className="rise m-0 font-display text-[clamp(1.75rem,3.2vw,3rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-foreground"
          >
            I build software. <span className="text-primary">I care how it works.</span>
          </p>
        </div>
        <div
          data-calm
          style={rise(260)}
          className="rise mt-[clamp(24px,3vw,40px)] flex max-w-[600px] flex-col gap-[clamp(28px,3vw,40px)] max-[620px]:gap-5"
        >
          <p className="m-0 text-[clamp(1rem,1.25vw,1.0625rem)] leading-[1.7] text-pretty text-text-body">
            I build full-stack apps in React, TypeScript, Python and Node.js. My latest is Traceback, a local-first
            debugging assistant published as a VS Code extension. Each case study links to the code and names what
            I&apos;d fix next.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 max-[620px]:flex-col max-[620px]:items-stretch">
            <Link
              to="/#work"
              className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-primary-fill px-[26px] text-[15px] font-medium text-primary-foreground no-underline transition-colors hover:bg-primary-fill-hover active:bg-primary-fill-active max-[620px]:h-14 max-[620px]:text-[16px] max-[620px]:font-semibold"
            >
              See my work <span aria-hidden="true">↓</span>
            </Link>
            {/* The resume and both profiles stay quiet beside the one button; a phone gets the resume as a button below. */}
            <ul className="m-0 flex list-none flex-wrap items-center gap-x-5 p-0 text-[15px] max-[620px]:order-last max-[620px]:justify-center">
              <li className="max-[620px]:hidden">
                <a href={site.resume.href} download={site.resume.filename} className={quietLink}>
                  Resume (PDF) <Download size={14} aria-hidden="true" />
                </a>
              </li>
              {profiles.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer" className={quietLink}>
                    {label} <ArrowUpRight size={14} aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={site.resume.href}
              download={site.resume.filename}
              aria-label="Download resume (PDF)"
              className="hidden h-14 items-center justify-center gap-2 rounded-full border border-foreground/25 text-[16px] text-foreground no-underline hover:text-primary max-[620px]:inline-flex"
            >
              Download resume (PDF)
              <Download size={16} aria-hidden="true" />
            </a>
          </div>
          <dl className="m-0 hidden border-b border-foreground/15 max-[620px]:block" aria-label="Highlights">
            {phoneFacts.map(({ label, text }) => (
              <div key={label} className="border-t border-foreground/15 py-3.5">
                <dt className="font-mono text-[13px] text-muted-foreground">{label}</dt>
                <dd className="m-0 mt-1 text-[16px] leading-snug text-foreground">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div data-calm style={rise(340)} className="rise w-full max-[620px]:hidden print:hidden">
        <div className="overflow-hidden bg-[var(--ink-panel)]">
          <div className="section-wrap grid min-[1030px]:grid-cols-[minmax(0,0.95fr)_minmax(0,2.05fr)]">
            <dl className="relative isolate m-0 flex flex-col justify-center gap-2 bg-primary-fill px-6 py-5 text-primary-foreground before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2 before:bg-primary-fill before:content-[''] min-[1030px]:px-7 min-[1030px]:before:right-0 min-[1030px]:before:left-[-100vw] min-[1030px]:before:w-auto min-[1030px]:before:translate-x-0">
              <dt
                data-theme="dark"
                className="flex w-fit items-center gap-2 rounded-full bg-[var(--ink-panel)] px-2.5 py-1 font-mono text-[12px] tracking-[0.08em] whitespace-nowrap text-success uppercase ring-1 ring-success/35"
              >
                <span aria-hidden="true" className="relative flex size-2 flex-none">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
                  <span className="relative inline-flex size-2 animate-[blink_1.8s_ease-in-out_infinite] rounded-full bg-success" />
                </span>
                Open to {roles}
              </dt>
              <dd className="m-0 font-display text-[clamp(1.4rem,2.1vw,1.8rem)] leading-none font-semibold tracking-[-0.03em] whitespace-nowrap">
                Vancouver or Toronto
              </dd>
              <dd className="m-0 font-mono text-[12px] tracking-[0.04em] whitespace-nowrap uppercase">
                From {startDate}
              </dd>
            </dl>
            <div
              data-theme="dark"
              className="flex min-w-0 flex-col justify-center gap-4 px-6 py-5 text-foreground min-[1030px]:px-7"
            >
              <div className="flex items-center justify-between gap-5">
                <p className="m-0 flex items-center gap-2 font-mono text-[12px] tracking-[0.08em] whitespace-nowrap text-muted-foreground uppercase">
                  <span aria-hidden="true" className="size-1.5 flex-none rotate-45 bg-primary" />
                  Latest release <span className="text-foreground">Traceback v1.2.0</span>
                </p>
                <Link
                  to="/work/traceback"
                  className="inline-flex h-8 flex-none items-center gap-1.5 rounded-full border border-foreground/25 px-3.5 text-[13px] font-medium whitespace-nowrap text-foreground no-underline transition-colors hover:bg-foreground hover:text-background"
                >
                  Case study <span aria-hidden="true">→</span>
                </Link>
              </div>
              <ul className="m-0 grid list-none grid-cols-3 p-0" aria-label="Traceback v1.2.0 results">
                {proofMetrics.map(({ value, label }, index) => (
                  <li
                    key={label}
                    className={index > 0 ? 'border-l border-foreground/15 pl-4 min-[1030px]:pl-7' : undefined}
                  >
                    <strong className="block font-display text-[clamp(2rem,3vw,2.75rem)] leading-none font-[650] tracking-[-0.04em] whitespace-nowrap text-primary tabular-nums">
                      {value}
                    </strong>
                    <span className="mt-1.5 block text-[13px] leading-snug whitespace-nowrap text-muted-foreground">
                      {label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div data-theme="dark" className="border-t border-foreground/15 bg-foreground/[0.025]">
            <dl className="m-0 section-wrap grid gap-x-6 gap-y-2 py-3.5 text-foreground min-[1200px]:grid-cols-3">
              {bandFacts.map(({ label, text }) => (
                <div key={label} className="flex items-baseline gap-2.5 whitespace-nowrap">
                  <dt className="flex-none font-mono text-[12px] tracking-[0.08em] text-primary uppercase">{label}</dt>
                  <dd className="m-0 text-[14px] leading-snug text-foreground">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {inspecting && (
        <Suspense fallback={null}>
          <InspectOverlay onExit={() => setInspecting(false)} />
        </Suspense>
      )}
    </section>
  )
}

export default Hero
