import { lazy, Suspense, useEffect, type CSSProperties } from 'react'
import { Download } from 'lucide-react'
import { Link } from 'react-router'
import AsciiCanvas from '@/components/shared/AsciiCanvas'
import StatusCard from '@/components/home/StatusCard'
import { hackathonLine } from '@/data/facts'
import { site } from '@/data/site'
import { useUiStore } from '@/stores/ui'

const InspectOverlay = lazy(() => import('@/components/home/InspectOverlay'))

// Each letter of "down" drops and tilts by its own amount on hover.
const drops = [
  { y: '0.24em', r: '-10deg' },
  { y: '0.32em', r: '8deg' },
  { y: '0.18em', r: '-4deg' },
  { y: '0.36em', r: '12deg' },
]

const highlights = [
  { label: 'tech lead', text: 'Tu-Do, a client project for the Tri-Cities Chamber of Commerce' },
  { label: 'hackathon', text: hackathonLine },
]

// Staggered entrance: the delay for the .rise rule in tailwind.css.
const rise = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

/** The top of the home page: who I am, one line on what I do, the two main actions, and a short status card. */
function Hero() {
  // In the UI store, so another page (How this site is built) can send a visitor here with inspect mode already on.
  const inspecting = useUiStore((state) => state.inspecting)
  const setInspecting = useUiStore((state) => state.setInspecting)

  // Press I to toggle inspect mode (not while typing, not with a modifier, and not inside a dialog), Esc to leave it.
  // Inspect mode is a mouse feature (it reads what is under the pointer), so touch screens get neither the shortcut
  // nor the button.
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
    <section
      className="relative section-wrap pt-[clamp(24px,4vw,56px)] pb-[clamp(16px,2.5vw,32px)] print:py-4"
      id="home"
      aria-labelledby="hero-title"
    >
      <AsciiCanvas />
      <p
        data-calm
        style={rise(0)}
        className="rise relative mb-[clamp(24px,3vw,40px)] font-mono text-[13px] text-muted-foreground max-[620px]:mb-4"
      >
        <span className="text-primary">~</span> $ whoami
      </p>
      <div className="relative flex flex-wrap items-start gap-[clamp(36px,5vw,80px)] max-[620px]:gap-6">
        <div className="flex min-w-0 flex-[7_1_480px] flex-col gap-[clamp(32px,4vw,48px)] max-[620px]:gap-6">
          {/* The name is the first and largest thing on the page; the tagline under it says what I do. */}
          <div data-calm className="flex flex-col gap-[clamp(16px,2vw,24px)]">
            <h1
              id="hero-title"
              style={rise(80)}
              className="rise m-0 text-[clamp(2.875rem,6vw,5.875rem)] leading-[0.95] font-[650] tracking-[-0.045em]"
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
              Full-stack developer who goes <span className="sr-only">down</span>
              <span aria-hidden="true" className="inline-flex cursor-s-resize text-primary">
                {'down'.split('').map((letter, index) => (
                  <span
                    key={index}
                    className="inline-block transition-transform duration-700 ease-[cubic-bezier(.3,1.8,.45,1)] hover:[transform:translateY(var(--y))_rotate(var(--r))]"
                    style={{ '--y': drops[index].y, '--r': drops[index].r } as CSSProperties}
                  >
                    {letter}
                  </span>
                ))}
              </span>{' '}
              the stack.
            </p>
          </div>
          <div data-calm className="flex max-w-[680px] flex-col gap-7 max-[620px]:gap-5">
            <p className="m-0 text-[clamp(1rem,1.25vw,1.0625rem)] leading-[1.6] text-pretty text-text-body">
              I&apos;m a {site.school} student working in React, TypeScript, Python and Node.js. Each case study says
              what I built, links to the code, and names what I&apos;d fix next.
            </p>
            <dl className="m-0 grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-[clamp(20px,3vw,48px)] gap-y-2.5 border-l-2 border-foreground pl-5 text-[15px] leading-snug">
              {highlights.map(({ label, text }) => (
                <div key={label} className="contents">
                  <dt className="font-mono text-[13px] text-muted-foreground">{label}</dt>
                  <dd className="m-0 text-foreground">{text}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                to="/#work"
                className="inline-flex h-12 items-center gap-2.5 rounded-full bg-foreground px-[22px] text-[15px] text-background no-underline transition-colors hover:bg-primary-fill hover:text-primary-foreground"
              >
                Selected work <span aria-hidden="true">↓</span>
              </Link>
              <a
                href="/Shervin-Babaei-Resume.pdf"
                download="Shervin-Babaei-Resume.pdf"
                aria-label="Download resume (PDF)"
                className="inline-flex min-h-11 items-center gap-2 text-[15px] text-foreground underline decoration-1 underline-offset-4 hover:text-primary max-[620px]:h-12 max-[620px]:rounded-full max-[620px]:border max-[620px]:border-foreground/25 max-[620px]:px-5 max-[620px]:no-underline"
              >
                Resume <Download size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <div data-calm style={rise(200)} className="rise mt-[0.12em] min-w-0 flex-[5_1_340px] self-start">
          <StatusCard />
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
