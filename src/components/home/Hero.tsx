import { lazy, Suspense, useEffect, type CSSProperties } from 'react'
import { ArrowUpRight, Download } from 'lucide-react'
import { Link } from 'react-router'
import { facts } from '@/data/facts'
import { site } from '@/data/site'
import { useUiStore } from '@/stores/ui'

const InspectOverlay = lazy(() => import('@/components/home/InspectOverlay'))

const availability = 'Seeking full-time roles · Graduating May 2027 · Open to relocation across Canada'

const profiles = [
  { label: 'GitHub', href: site.github },
  { label: 'LinkedIn', href: site.linkedin },
]

// Three linked achievements replace the dense metrics strip: each opens the work behind it.
const achievements: { label: string; value: string; detail: string; to?: string; href?: string }[] = [
  {
    label: 'Published extension',
    value: 'Traceback v1.2.0',
    detail: 'VS Code Marketplace',
    to: '/work/traceback',
  },
  {
    label: 'Client project',
    value: 'Tu-Do',
    detail: 'Resolved all 7 issues reported in client testing',
    href: 'https://github.com/Tinabcit/IDSP-3380-Group-6/pull/61',
  },
  {
    label: 'Hackathon',
    value: facts.hackathon.placement,
    detail: `GitScribe · ${facts.hackathon.name}`,
    to: '/work/gitscribe',
  },
]

const quietLink =
  'inline-flex min-h-11 items-center gap-1.5 text-foreground underline decoration-foreground/35 decoration-1 underline-offset-4 transition-colors hover:text-primary hover:decoration-current active:text-primary'

// Staggered entrance: the delay for the .rise rule in tailwind.css.
const rise = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

/** The top of the home page: name, role, location, availability, one main action, then three linked achievements. */
function Hero() {
  // In the UI store, so another page (How this site is built) can send a visitor here with inspect mode already on.
  const inspecting = useUiStore((state) => state.inspecting)
  const setInspecting = useUiStore((state) => state.setInspecting)

  // Press I to toggle inspect mode (not while typing, not with a modifier, and not inside a dialog), Esc to leave it.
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

  return (
    <section className="relative print:mb-0" id="home" aria-labelledby="hero-title">
      <div className="hero-screen section-wrap grid grid-cols-1 content-center gap-x-[clamp(32px,5vw,72px)] gap-y-[clamp(32px,4vw,56px)] pt-[clamp(28px,4.5vw,64px)] pb-[clamp(32px,4vw,56px)] min-[1060px]:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] min-[1060px]:items-center print:py-4">
        <div>
          <p
            data-calm
            style={rise(0)}
            className="rise m-0 mb-5 flex w-fit max-w-full items-center gap-2.5 rounded-full bg-surface-hover px-3.5 py-2 text-meta leading-snug text-foreground"
          >
            <span
              aria-hidden="true"
              className="size-2 flex-none rounded-full bg-success shadow-[0_0_0_3px_color-mix(in_srgb,var(--color-success)_20%,transparent)]"
            />
            {availability}
          </p>
          <div data-calm>
            <h1
              id="hero-title"
              style={rise(60)}
              className="rise m-0 text-[clamp(3rem,6.4vw,5.75rem)] leading-[1] font-[650] tracking-[-0.035em]"
            >
              {site.name}
              <span className="text-highlight" aria-hidden="true">
                .
              </span>
            </h1>
            {/* Role and intro share a shrink-to-fit width; the intro font scales with the role so its lines fill it. */}
            <div className="mt-4 w-fit max-w-full">
              <p
                style={rise(120)}
                className="rise m-0 font-display text-[clamp(1.5rem,2.4vw,2.375rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-foreground"
              >
                Full-stack developer <span className="text-primary">in Vancouver.</span>
              </p>
              <p
                style={rise(180)}
                className="rise m-0 mt-6 w-full text-[clamp(1.125rem,1.5vw,1.3125rem)] leading-[1.55] text-pretty text-text-body [contain:inline-size] min-[1280px]:text-justify min-[1280px]:text-[clamp(0.906rem,1.4496vw,1.4345rem)] min-[1280px]:[text-align-last:justify]"
              >
                I helped build Tu-Do, a sponsorship platform that keeps Tri-Cities Chamber payments and promises on one
                calendar. I also shipped Traceback, a VS Code extension that explains Python and JavaScript errors.
              </p>
            </div>
          </div>
          <div data-calm style={rise(180)} className="rise mt-7 max-w-[560px]">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 max-[620px]:flex-col max-[620px]:items-stretch">
              {/* A real fragment link: the browser scrolls, HashFocus moves focus to the section heading. */}
              <a
                href="#work"
                className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-primary-fill px-[26px] text-control font-medium text-primary-foreground no-underline transition-colors hover:bg-primary-fill-hover active:bg-primary-fill-active motion-safe:active:scale-[0.98] max-[620px]:h-14 max-[620px]:text-control max-[620px]:font-semibold"
              >
                View selected work <span aria-hidden="true">↓</span>
              </a>
              <ul className="m-0 flex list-none flex-wrap items-center gap-x-5 p-0 text-control max-[620px]:justify-center">
                <li>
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
            </div>
          </div>
        </div>

        {/* Three linked achievements instead of a metrics strip: each one opens the work behind it. */}
        <div
          data-theme="dark"
          className="overflow-hidden rounded-xl bg-[var(--ink-panel)] p-[clamp(20px,2.6vw,32px)] text-foreground print:hidden"
        >
          <p className="m-0 font-mono text-label tracking-[0.06em] text-muted-foreground uppercase">
            A few things I’ve built
          </p>
          <ul className="m-0 mt-3 grid list-none gap-0 p-0">
            {achievements.map(({ label, value, detail, to, href }) => {
              const body = (
                <>
                  <span className="min-w-0">
                    <span className="block font-mono text-label text-primary uppercase">{label}</span>
                    <span className="mt-1 block font-display text-[clamp(1.25rem,1.8vw,1.5rem)] leading-tight font-semibold tracking-[-0.02em] transition-colors group-hover:text-primary group-active:text-primary">
                      {value}
                    </span>
                    <span className="mt-0.5 block text-meta leading-snug text-muted-foreground">{detail}</span>
                  </span>
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="flex-none text-muted-foreground transition-[color,translate] group-hover:text-primary motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  />
                </>
              )
              return (
                <li key={label} className="border-t border-foreground/15 first:border-t-0">
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex min-h-[72px] items-center justify-between gap-4 py-4 text-foreground no-underline"
                    >
                      {body}
                      <span className="sr-only"> (opens GitHub in a new tab)</span>
                    </a>
                  ) : (
                    <Link
                      to={to ?? '/'}
                      className="group flex min-h-[72px] items-center justify-between gap-4 py-4 text-foreground no-underline"
                    >
                      {body}
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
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
