import {
  Accessibility,
  ArrowUpRight,
  FileCode2,
  Gauge,
  Github,
  Layers,
  ShieldCheck,
  TestTubeDiagonal,
  type LucideIcon,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import PageHero from '@/components/shared/PageHero'
import Reveal from '@/components/shared/Reveal'
import { Button } from '@/components/ui/button'
import { raised } from '@/lib/surfaces'
import { useUiStore } from '@/stores/ui'
import { site } from '../data/site'

// The main tools named in the text below, as chips under the heading.
const tools = [
  'React 19',
  'TypeScript',
  'Vite',
  'React Router',
  'Tailwind CSS',
  'shadcn/ui',
  'Base UI',
  'Playwright',
  'axe-core',
]

const actionsUrl = `https://github.com/${site.siteRepo}/actions`
const repoUrl = `https://github.com/${site.siteRepo}`

// Each entry becomes one compact card on the page, with an icon so the cards can be told apart at a glance.
const sections: { title: string; icon: LucideIcon; body: string; link?: { href: string; label: string } }[] = [
  {
    title: 'Stack',
    icon: Layers,
    body: 'React 19, TypeScript and React Router, bundled with Vite. Tailwind CSS, shadcn/ui and Base UI share one set of light and dark colour tokens, and the fonts are self-hosted. Hand-written CSS covers only tokens, motion, print, the resume sheet and a few shared pieces such as the header and footer.',
  },
  {
    title: 'Every page is real HTML',
    icon: FileCode2,
    body: 'Every route is rendered to static HTML at build time, then React attaches to it in the browser. Pages arrive with content, a title, a description, a canonical URL and a share image before any JavaScript runs.',
    link: { href: repoUrl, label: 'Read the site source' },
  },
  {
    title: 'Tested like a product',
    icon: TestTubeDiagonal,
    body: 'Playwright drives the built site on desktop and phone sizes, and axe-core checks the main pages in both themes. ESLint, Prettier and a size budget for the main JavaScript file check the code itself; GitHub Actions runs them on every push, and CodeQL scans the TypeScript for security issues.',
    link: { href: actionsUrl, label: 'See the CI runs on GitHub Actions' },
  },
  {
    title: 'Accessibility',
    icon: Accessibility,
    body: 'Focus is always visible, touch targets clear 44 pixels, and reduced motion and increased contrast are respected. Colour pairs meet WCAG AA in both themes, and mouse-only features are left out on touch screens.',
  },
  {
    title: 'Performance',
    icon: Gauge,
    body: 'Pages are split into separate chunks, and the prerendered HTML preloads exactly the chunk it needs. Only the code for the current page loads up front; other pages load when you visit them, monitoring waits for idle, and the home-only harbour desk loads only there. Screenshots reserve their space, and phones get smaller copies. Checked 25 Dec 2026 on the production build: the entry chunk measured 130.1 KB gzip against the 135 KB budget in npm run check:bundle.',
  },
  {
    title: 'Honest content',
    icon: ShieldCheck,
    body: 'Every claim in a case study points to code you can open. Command-line projects show recorded sessions, code excerpts are copied from linked repositories, and no metric is invented.',
  },
]

/** The "How this site is built" page at /how-its-built. */
function BuiltPage() {
  const navigate = useNavigate()
  const setInspecting = useUiStore((state) => state.setInspecting)
  // Opens the home page with inspect mode already on.
  const inspectHome = () => {
    setInspecting(true)
    void navigate('/')
  }

  return (
    <article aria-labelledby="built-title">
      <PageHero
        id="built-title"
        command="cat colophon.md"
        title="How this site is built"
        lead="A portfolio is a project too, so I built and tested this one the way I would a product."
      >
        <p className="mt-4 mb-0 max-w-[560px] text-control leading-[1.55] text-muted-foreground">
          With a mouse, press{' '}
          <kbd className="rounded-[4px] border border-foreground/20 px-1.5 font-mono text-label text-foreground">I</kbd>{' '}
          on the{' '}
          <Link
            className="text-foreground underline underline-offset-[3px] transition-colors hover:text-primary active:text-primary"
            to="/"
          >
            home page
          </Link>{' '}
          to see how each part of it is built. Esc leaves inspect mode.
        </p>
        <button
          type="button"
          onClick={inspectHome}
          className="mt-5 hidden h-11 cursor-pointer items-center gap-2.5 rounded-full border-0 bg-primary-fill px-5 font-mono text-label font-medium text-primary-foreground transition-colors hover:bg-primary-fill-hover active:bg-primary-fill-active motion-safe:active:scale-[0.98] desktop:inline-flex"
        >
          <span aria-hidden="true" className="text-base">
            ⌖
          </span>
          Inspect the home page
        </button>
        <ul className="m-0 mt-6 flex list-none flex-wrap gap-2 p-0" aria-label="Main tools">
          {tools.map((tool) => (
            <li key={tool} className="rounded-full bg-surface-hover px-3 py-1.5 text-meta text-foreground">
              {tool}
            </li>
          ))}
        </ul>
      </PageHero>
      <div className="section-wrap pb-[clamp(88px,10vw,144px)]">
        <ul className="m-0 grid list-none gap-5 p-0 min-[900px]:grid-cols-2">
          {sections.map(({ title, icon: Icon, body, link }, index) => (
            <li key={title}>
              <Reveal delay={(index % 2) * 0.08}>
                <section
                  className={`h-full rounded-2xl border bg-card p-6 max-[620px]:p-5 ${raised}`}
                  aria-labelledby={`built-${index}`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className="grid size-11 flex-none place-items-center rounded-xl bg-primary/10 text-primary"
                      aria-hidden="true"
                    >
                      <Icon size={20} />
                    </span>
                    <h2 id={`built-${index}`} className="text-h3 font-semibold">
                      {title}
                    </h2>
                  </div>
                  <p className="mt-3 mb-0 max-w-[62ch] font-prose leading-[1.65] text-muted-foreground">{body}</p>
                  {link && (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-control text-foreground underline decoration-foreground/35 underline-offset-4 transition-colors hover:text-primary active:text-primary"
                    >
                      {link.label} <ArrowUpRight size={15} aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                </section>
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-foreground/15 bg-card px-8 py-6 shadow-[0_2px_4px_var(--color-shadow)] max-[620px]:px-5">
          <p className="font-semibold">My code is on GitHub, so you can check what is described here.</p>
          <Button asChild size="lg" className="h-11 px-5 text-control font-semibold">
            <a href={site.github} target="_blank" rel="noreferrer">
              <Github /> See my GitHub <ArrowUpRight />
            </a>
          </Button>
        </div>
      </div>
    </article>
  )
}

export default BuiltPage
