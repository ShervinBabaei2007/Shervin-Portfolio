import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  GitPullRequest,
  Github,
  Link2,
  NotebookPen,
  Users,
} from 'lucide-react'
import ArticleLayout from '@/components/shared/ArticleLayout'
import AsciiCanvas from '@/components/shared/AsciiCanvas'
import TableOfContents from '@/components/shared/TableOfContents'
import { useEffect, type CSSProperties, type ReactNode } from 'react'
import { data, Link, useParams, type LoaderFunctionArgs } from 'react-router'
import PageBreadcrumb from '@/components/shared/PageBreadcrumb'
import CodeBlock from '@/components/shared/CodeBlock'
import RateLimiterDemo from '@/components/shared/RateLimiterDemo'
import ResponsiveImage from '@/components/shared/ResponsiveImage'
import ScreenshotGallery from '@/components/shared/ScreenshotGallery'
import TerminalBlock from '@/components/shared/TerminalBlock'
import { useCopy } from '@/hooks/useCopy'
import { caseStudySections, type CaseStudySection, type SectionId } from '@/lib/caseStudySections'
import { screenshotShape } from '@/lib/images'
import { cn } from '@/lib/utils'
import { afterVisitsLoad, useVisitsStore } from '@/stores/visits'
import { notesForProject } from '../data/notes'
import { findProject, projects, type Contribution, type Project, type ProofLink } from '../data/projects'
import { site } from '../data/site'

const h2Class = 'm-0 text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.1] tracking-[-0.03em]'
// Sections are flat on the page, divided by a rule, like the sections of the home page.
const card = 'border-t border-foreground/15 pt-[clamp(28px,3vw,40px)]'
// The same look for the sections the article layout renders, which do not carry their own classes.
const articleCards =
  'grid grid-cols-[minmax(0,1fr)] gap-[clamp(40px,5vw,64px)] [&>section]:border-t [&>section]:border-foreground/15 [&>section]:pt-[clamp(28px,3vw,40px)]'

const bodyClass = 'mt-3 text-[1.0625rem] leading-[1.7] text-text-body max-[620px]:text-base'
const factDt = 'font-mono text-[13px] text-muted-foreground'
const factDd = 'mt-2 mb-0 text-[15px] leading-normal font-medium text-foreground'
// The one primary header action, full width beside the title on wide screens.
const inkPill =
  'inline-flex h-11 items-center justify-between gap-2.5 rounded-full bg-foreground px-5 text-[15px] text-background no-underline transition-colors hover:bg-primary-fill hover:text-primary-foreground min-[1024px]:w-full'
// Secondary header actions: underlined text, tall enough to tap.
const secondaryLink =
  'inline-flex min-h-11 items-center gap-1.5 text-[15px] text-foreground underline decoration-foreground/35 decoration-1 underline-offset-4 transition-colors hover:text-primary hover:decoration-current'
const pagerLink =
  'grid gap-1.5 rounded-md bg-surface-hover px-6 py-5 text-foreground no-underline transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:text-foreground hover:shadow-[0_18px_40px_-24px_var(--color-shadow)] [&:hover_b]:text-primary'
const pagerLabel = 'flex items-center gap-1.5 font-mono text-[13px] text-muted-foreground'

/** Links to the pull requests or commits behind a claim, in a row under it. */
function ProofLinks({ links }: { links: ProofLink[] }) {
  return (
    <ul className="m-0 mt-2 flex list-none flex-wrap gap-2 p-0">
      {links.map(({ label, href }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-foreground/25 px-3.5 font-mono text-[13px] text-foreground no-underline transition-colors hover:bg-foreground hover:text-background"
          >
            <GitPullRequest size={14} aria-hidden="true" />
            {label}
            <span className="sr-only"> (opens GitHub)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

/** A list of steps numbered 01, 02, and so on, each with the links that back it up when it has any. */
function StepList({ steps }: { steps: Contribution[] }) {
  return (
    <ol className="mt-2.5 grid list-none gap-3 p-0">
      {steps.map((step, i) => {
        const text = typeof step === 'string' ? step : step.text
        return (
          <li key={text} className="grid grid-cols-[30px_1fr] items-start gap-2.5">
            <span className="pt-1 font-mono text-[13px] text-primary">{String(i + 1).padStart(2, '0')}</span>
            <div className="min-w-0">
              <p className={cn(bodyClass, 'm-0')}>{text}</p>
              {typeof step !== 'string' && <ProofLinks links={step.links} />}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

/** For apps behind a sign-in: the main workflow in steps, with the screenshot of each step where there is one. */
function Walkthrough({ project, className }: { project: Project; className: string }) {
  return (
    <section id="walkthrough" className={cn('scroll-mt-24', card, className)} aria-labelledby="walkthrough-title">
      <h2 id="walkthrough-title" className={h2Class}>
        {project.walkthroughLabel ?? 'See it without an account'}
      </h2>
      <p className="mt-3 mb-0 max-w-[62ch] text-base leading-[1.6] text-text-body">
        {project.walkthroughIntro ??
          'The live app asks you to sign in first, so here is its main workflow, step by step.'}
      </p>
      <ol className="mt-6 mb-0 grid list-none gap-x-[clamp(20px,2.4vw,32px)] gap-y-8 p-0 min-[760px]:grid-cols-2 min-[1100px]:grid-cols-3">
        {project.walkthrough?.map(({ step, shot }, index) => {
          const image = shot === undefined ? undefined : project.screenshots?.[shot]
          return (
            <li key={step} className="flex min-w-0 flex-col gap-3">
              {image && (
                // The step says what the picture shows, and the full description is in the gallery below.
                <div
                  aria-hidden="true"
                  className="aspect-[16/10] overflow-hidden rounded-md bg-stage-1 [&_img]:block [&_img]:size-full [&_img]:object-cover [&_img]:object-top"
                >
                  <ResponsiveImage
                    src={image.src}
                    alt=""
                    sizes="(min-width: 1100px) 380px, (min-width: 760px) 46vw, 92vw"
                  />
                </div>
              )}
              <p className="m-0 flex gap-3 text-[15px] leading-normal text-text-body">
                <span className="font-mono text-[13px] text-primary">{String(index + 1).padStart(2, '0')}</span>
                {step}
              </p>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

/** One real example straight under the introduction: a readable crop of a real screen and what it shows. */
function Evidence({ evidence }: { evidence: NonNullable<Project['evidence']> }) {
  return (
    <figure className="m-0 mt-[clamp(40px,5vw,64px)] grid gap-x-[clamp(24px,4vw,56px)] gap-y-6 min-[1100px]:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] min-[1100px]:items-center">
      {/* The wide crop is unreadable on a phone, so phones get the narrower crop of the same screen instead. */}
      <div className="overflow-hidden rounded-md bg-[var(--ink-panel)] [&_img]:block [&_img]:h-auto [&_img]:w-full">
        <div className={cn(evidence.narrowSrc && 'max-[620px]:hidden')}>
          <ResponsiveImage src={evidence.src} alt={evidence.alt} sizes="(min-width: 1100px) 700px, 94vw" priority />
        </div>
        {evidence.narrowSrc && (
          <div className="min-[621px]:hidden">
            <ResponsiveImage src={evidence.narrowSrc} alt={evidence.alt} sizes="94vw" />
          </div>
        )}
      </div>
      <figcaption>
        <h2 className="m-0 text-[clamp(1.25rem,1.8vw,1.5rem)] leading-[1.2] tracking-[-0.025em]">{evidence.title}</h2>
        <dl className="mt-4 mb-0 grid gap-4">
          {evidence.points.map(({ label, text }) => (
            <div key={label} className="border-t border-foreground/15 pt-3">
              <dt className={factDt}>{label}</dt>
              <dd className="mt-1.5 mb-0 text-[15px] leading-[1.6] text-text-body">{text}</dd>
            </div>
          ))}
        </dl>
      </figcaption>
    </figure>
  )
}

/** A header action: an external link, an in-page anchor, or a route (`to`). */
type HeaderLink = { label: string; href?: string; to?: string; external?: boolean; note?: string; icon: ReactNode }

/** One project's case study page at /work/:slug. An unknown slug never gets here: its loader throws a 404. */
function CaseStudyPage() {
  const { slug } = useParams()
  // The loader has already turned an unknown slug into the 404 page.
  const project = findProject(slug)!
  const { copied, failed, copy } = useCopy()
  const viewProject = useVisitsStore((state) => state.viewProject)
  // Listed under "Recently viewed" in the search palette.
  useEffect(() => afterVisitsLoad(() => viewProject(project.slug)), [project.slug, viewProject])

  const index = projects.indexOf(project)
  // No wrap-around: the first project has no previous one and the last has no next one, so those slots go back to the work list.
  const previous = projects[index - 1]
  const next = projects[index + 1]
  const relatedNotes = notesForProject(project.slug)
  // One writeup opens directly; several open the writeups list filtered to this project.
  const writeupHref =
    relatedNotes.length === 1 ? `/writeups/${relatedNotes[0].slug}` : `/writeups?project=${project.slug}`
  // The short version for a skimming reader: who it was for, what I did, and the decision worth asking about. The
  // subtitle says what it does, the primary action shows where to see it, and results live in Outcome.
  const glance: [string, string][] = [
    ...(project.audience ? ([['BUILT FOR', project.audience]] as [string, string][]) : []),
    ['MY PART', project.signal?.ownership ?? project.role],
    ...(project.signal ? ([['KEY DECISION', project.signal.decision]] as [string, string][]) : []),
  ]
  // Behind a sign-in, the account-free walkthrough comes before the external link.
  const walkthroughFirst = Boolean(project.walkthrough && project.access?.kind === 'account')
  // One primary action: the account-free walkthrough when the app needs a sign-in, otherwise the live app, otherwise
  // the code. Everything else is a plain link under it.
  const liveLink: HeaderLink | undefined = project.live
    ? {
        label: project.access?.cta ?? 'Live project',
        href: project.live,
        external: true,
        note: project.access?.note,
        icon: <ArrowUpRight size={16} aria-hidden="true" />,
      }
    : undefined
  const codeLinks: HeaderLink[] = []
  if (project.github)
    codeLinks.push({
      label: project.teamRepo ? 'My fork' : 'Source code',
      href: project.github,
      external: true,
      icon: <Github size={15} aria-hidden="true" />,
    })
  if (project.teamRepo)
    codeLinks.push({
      label: 'Team repository',
      href: project.teamRepo,
      external: true,
      icon: <Github size={15} aria-hidden="true" />,
    })
  const walkthroughLink: HeaderLink | undefined = walkthroughFirst
    ? {
        label: project.walkthroughLabel ?? 'See it without an account',
        href: '#walkthrough',
        icon: <ArrowDown size={16} aria-hidden="true" />,
      }
    : undefined
  const primary = walkthroughLink ?? liveLink ?? codeLinks[0]
  const secondary = [liveLink, ...codeLinks].filter((link): link is HeaderLink => Boolean(link) && link !== primary)
  if (relatedNotes.length > 0)
    secondary.push({
      label: relatedNotes.length === 1 ? 'Read the writeup' : 'Read the writeups',
      to: writeupHref,
      icon: <NotebookPen size={15} aria-hidden="true" />,
    })
  // A wide screenshot makes a good opening picture; a phone shot does not.
  const heroShot = project.evidence
    ? undefined
    : project.screenshots?.find((shot) => screenshotShape(shot.src) === 'wide')
  const sections = caseStudySections(project)
  // A section only renders when `sections` lists it, so these empty defaults are never shown.
  const { overview = [], features = [], howItWorks = [] } = project
  // Renders the listed sections for one part of the page, in order.
  const render = (placement: CaseStudySection['placement']) =>
    sections.filter((section) => section.placement === placement).map((section) => views[section.id]())

  let copyLabel = 'Copy link'
  if (copied) copyLabel = 'Link copied'
  else if (failed) copyLabel = 'Copy it from the address bar'

  // One renderer per section id; `render` above picks which ones run.
  const views: Record<SectionId, () => ReactNode> = {
    what: () => (
      <section key="what" id="what" className={card}>
        <h2 className={h2Class}>{project.overviewTitle ?? 'What it is'}</h2>
        {/* Full width above the article, so the paragraphs are capped to a readable line length. */}
        {overview.map((paragraph) => (
          <p key={paragraph} className={cn(bodyClass, 'max-w-[75ch]')}>
            {paragraph}
          </p>
        ))}
      </section>
    ),
    does: () => (
      <section key="does" id="does" className={card}>
        <h2 className={h2Class}>What it can do</h2>
        <ul className="mt-3 grid list-none gap-3 p-0 min-[760px]:grid-cols-2">
          {features.map((feature) => (
            <li key={feature.title} className="rounded-md bg-surface-hover px-5 py-4">
              <h3 className="m-0 text-[1.0625rem] tracking-[-0.02em]">{feature.title}</h3>
              <p className="mt-1.5 mb-0 text-[15px] leading-[1.55] text-text-body">{feature.text}</p>
            </li>
          ))}
        </ul>
      </section>
    ),
    works: () => (
      <section key="works" id="works">
        <h2 className={h2Class}>How it works</h2>
        <StepList steps={howItWorks} />
      </section>
    ),
    media: () => (
      <section key="media" id="media">
        <h2 className={h2Class}>{project.video || project.screenshots ? 'Screenshots' : 'Illustration'}</h2>
        {project.video && (
          <figure className="mt-4">
            <video
              className="block h-auto w-full rounded-xl border bg-code"
              controls
              muted
              playsInline
              preload="none"
              poster={project.video.poster}
              width={1280}
              height={800}
            >
              <source src={project.video.src} type={project.video.type ?? 'video/mp4'} />
            </video>
            <figcaption className="mt-2 text-sm text-muted-foreground">{project.video.caption}</figcaption>
          </figure>
        )}
        {project.screenshots && (
          <div className="mt-4" aria-label={`${project.name} screenshots`} role="group">
            <ScreenshotGallery shots={project.screenshots} projectName={project.name} layout="strip" />
          </div>
        )}
        {project.illustration && !project.video && !project.screenshots && (
          <figure className="m-0 mt-4">
            <img
              className="block h-auto w-full rounded-xl border"
              src={project.illustration.src}
              alt={project.illustration.alt}
              width={960}
              height={540}
              loading="lazy"
              decoding="async"
            />
            <figcaption className="mt-2 text-sm text-muted-foreground">
              Illustration, not a real screenshot. {project.illustration.caption} It is a sketch, so the real app may
              look different.
            </figcaption>
          </figure>
        )}
      </section>
    ),
    why: () => (
      <section key="why" id="why">
        <h2 className={h2Class}>Why</h2>
        <p className={bodyClass}>{project.why}</p>
      </section>
    ),
    built: () => (
      <section key="built" id="built">
        <h2 className={h2Class}>What I built</h2>
        <StepList steps={project.mine} />
      </section>
    ),
    feedback: () =>
      project.feedback && (
        <section key="feedback" id="feedback">
          <h2 className={h2Class}>After testing</h2>
          <dl className="mt-3 mb-0 grid gap-4">
            {(
              [
                ['WHAT STAFF HIT', project.feedback.problem],
                ['WHY', project.feedback.cause],
                ['WHAT I CHANGED', project.feedback.change],
              ] as const
            ).map(([label, text]) => (
              <div key={label} className="border-t border-foreground/15 pt-3">
                <dt className={factDt}>{label}</dt>
                <dd className="mt-1.5 mb-0 text-[1.0625rem] leading-[1.7] text-text-body max-[620px]:text-base">
                  {text}
                </dd>
              </div>
            ))}
          </dl>
          <ProofLinks links={project.feedback.links} />
        </section>
      ),
    code: () =>
      project.snippet && (
        <section key="code" id="code">
          <h2 className={h2Class}>The code</h2>
          <CodeBlock snippet={project.snippet} />
        </section>
      ),
    run: () =>
      project.terminal && (
        <section key="run" id="run">
          <h2 className={h2Class}>See it run</h2>
          <TerminalBlock title={project.terminal.title} transcript={project.terminal.transcript} />
        </section>
      ),
    outcome: () => (
      <section key="outcome" id="outcome">
        <h2 className={h2Class}>Outcome</h2>
        <p className={bodyClass}>{project.outcome ?? project.result.replace(/\.?$/, '.')}</p>
      </section>
    ),
    tradeoff: () => (
      <section
        key="tradeoff"
        id="tradeoff"
        className="rounded-md !border-t-0 bg-surface-hover p-[clamp(20px,2.4vw,32px)]"
      >
        <h2 className={h2Class}>The trade-off</h2>
        <p className={bodyClass}>{project.tradeoff}</p>
      </section>
    ),
    learned: () => (
      <section key="learned" id="learned">
        <h2 className={h2Class}>What I learned</h2>
        <p className={bodyClass}>{project.learned}</p>
      </section>
    ),
    next: () => (
      <section key="next" id="next">
        <h2 className={h2Class}>What I&apos;d fix next</h2>
        <p className={bodyClass}>{project.next}</p>
      </section>
    ),
  }

  return (
    <article aria-labelledby="case-study-title">
      {/* The top of the page: the ASCII field behind the title and actions, the facts row, then a big look at the app. */}
      <div className="relative section-wrap pt-[clamp(20px,3vw,40px)] pb-[clamp(40px,5vw,64px)]">
        <AsciiCanvas />
        <div className="relative">
          {/* Copying the link is a utility, so it sits small beside the breadcrumb rather than among the actions. */}
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <PageBreadcrumb
              trail={[
                { label: 'Home', to: '/' },
                { label: 'Work', to: '/projects' },
              ]}
              current={project.name}
            />
            <button
              type="button"
              className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-foreground/20 bg-transparent px-3.5 font-mono text-[13px] text-muted-foreground transition-colors hover:border-foreground hover:text-foreground pointer-coarse:h-11"
              onClick={() => void copy(`${site.url}/work/${project.slug}`)}
            >
              {copied ? <Check size={14} aria-hidden="true" /> : <Link2 size={14} aria-hidden="true" />}
              {copyLabel}
            </button>
            <span className="sr-only" role="status">
              {copied ? 'Link copied to clipboard.' : ''}
            </span>
          </div>

          {/* Title block on the left, actions on the right (below the wide layout they wrap under the title). */}
          <header className="mt-[clamp(20px,3vw,36px)]">
            <div className="grid grid-cols-[minmax(0,1fr)] gap-7 min-[1024px]:grid-cols-[minmax(0,1fr)_19rem] min-[1024px]:items-end min-[1024px]:gap-16">
              <div data-calm>
                <p className="rise m-0 truncate font-mono text-[13px] text-muted-foreground">
                  <span className="text-primary">~</span> $ cat work/{project.slug}.md
                </p>
                <h1
                  id="case-study-title"
                  className="rise mt-3 mb-0 text-[clamp(2.75rem,5.6vw,5.25rem)] leading-[0.98] font-[650] tracking-[-0.045em]"
                  style={{ '--d': '80ms' } as CSSProperties}
                >
                  {project.name}
                </h1>
                <p
                  className="rise mt-4 mb-0 max-w-[60ch] text-[clamp(1.0625rem,1.4vw,1.1875rem)] leading-[1.55] text-text-body"
                  style={{ '--d': '160ms' } as CSSProperties}
                >
                  {project.subtitle}
                </p>
                <p className="mt-4 mb-0 flex max-w-[72ch] gap-2.5 text-[15px] leading-normal text-muted-foreground">
                  <Users className="mt-[3px] flex-none text-primary" size={15} aria-hidden="true" />
                  <span>
                    <span className="font-mono text-[13px]">
                      {project.category} · {project.date}
                    </span>
                    <br />
                    {project.team}
                  </span>
                </p>
              </div>

              {/* One filled action; the rest are plain links under it. */}
              <div data-calm className="flex flex-col items-start gap-3">
                {primary && (
                  <div className="flex w-full flex-col gap-2 max-[1023px]:w-auto">
                    <a
                      href={primary.href}
                      {...(primary.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                      className={inkPill}
                    >
                      {primary.label} {primary.icon}
                    </a>
                    {primary.note && <p className="m-0 font-mono text-[13px] text-muted-foreground">{primary.note}</p>}
                  </div>
                )}
                {secondary.length > 0 && (
                  <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-0 p-0 min-[1024px]:flex-col">
                    {secondary.map((item) => (
                      <li key={item.label} className="flex flex-wrap items-center gap-x-2">
                        {item.to ? (
                          <Link to={item.to} className={secondaryLink}>
                            {item.label} {item.icon}
                          </Link>
                        ) : (
                          <a href={item.href} target="_blank" rel="noreferrer" className={secondaryLink}>
                            {item.label} {item.icon}
                          </a>
                        )}
                        {item.note && <span className="font-mono text-[13px] text-muted-foreground">{item.note}</span>}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {project.evidence && <Evidence evidence={project.evidence} />}

            {/* The short answers for a skimming reader, in columns with a rule above each. With only "my part" to say,
                the team line above already says it, so the row is left out. */}
            {glance.length > 1 && (
              <dl
                className={cn(
                  'mt-[clamp(36px,4.5vw,56px)] mb-0 grid grid-cols-1 gap-x-[clamp(24px,4vw,56px)] min-[760px]:grid-cols-2',
                  glance.length === 3 && 'min-[1100px]:grid-cols-3',
                )}
                aria-label="At a glance"
              >
                {glance.map(([label, value]) => (
                  <div key={label} className="min-w-0 border-t border-foreground/15 py-[18px]">
                    <dt className={factDt}>{label}</dt>
                    <dd className={factDd}>{value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="m-0 font-mono text-[13px] font-normal tracking-normal text-muted-foreground">
                Built with
              </h2>
              <ul className="m-0 flex list-none flex-wrap p-0 text-[15px] text-foreground [&>li:not(:last-child)]:after:px-1.5 [&>li:not(:last-child)]:after:text-muted-foreground [&>li:not(:last-child)]:after:content-['·']">
                {project.mainStack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            {project.keyPr && (
              <p className="mt-6 mb-0 flex max-w-[80ch] gap-3 rounded-md bg-surface-hover px-5 py-4 text-[15px] leading-[1.6] text-text-body">
                <GitPullRequest className="mt-1 flex-none text-primary" size={16} aria-hidden="true" />
                <span>
                  <span className="font-mono text-[13px] text-muted-foreground">A pull request of mine · </span>
                  <a
                    href={project.keyPr.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-foreground underline underline-offset-4 hover:text-primary"
                  >
                    #{project.keyPr.number} {project.keyPr.title}
                  </a>
                  <br />
                  {project.keyPr.note}
                </span>
              </p>
            )}
          </header>
          {heroShot && (
            // The same screenshot is in the gallery below with its description, so this copy is decoration.
            <div
              className="relative mt-[clamp(40px,5vw,64px)] aspect-[16/8] overflow-hidden rounded-md bg-stage-1 max-[620px]:aspect-[16/10]"
              aria-hidden="true"
              data-case-hero
            >
              <div className="absolute top-[9%] left-[6%] w-[94%] overflow-hidden rounded-tl-md shadow-[0_30px_60px_-30px_rgb(27_26_24/0.45)] [&_img]:block [&_img]:h-auto [&_img]:w-full">
                <ResponsiveImage src={heroShot.src} alt="" sizes="(max-width: 1100px) 94vw, 1180px" priority />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="section-wrap pb-[clamp(56px,7vw,96px)]">
        {/* Behind a sign-in the walkthrough is the way in, so it leads; otherwise the introduction sets it up. */}
        {walkthroughFirst && <Walkthrough project={project} className="mb-[clamp(40px,5vw,64px)]" />}
        <div className="grid gap-[clamp(40px,5vw,64px)]">{render('intro')}</div>
        {project.walkthrough && !walkthroughFirst && (
          <Walkthrough project={project} className="mt-[clamp(40px,5vw,64px)]" />
        )}
        <section className={`mt-[clamp(40px,5vw,64px)] ${card}`} aria-labelledby="architecture-title">
          <h2 id="architecture-title" className={h2Class}>
            How a request flows
          </h2>
          <ol className="mt-[18px] grid list-none grid-cols-4 gap-7 p-0 max-[1100px]:grid-cols-2 max-[620px]:grid-cols-1 max-[620px]:gap-[22px]">
            {project.architecture.map((node) => (
              // An arrow after each step points to the next one: sideways in rows, turned downward on phones.
              <li
                key={node.label}
                className={cn(
                  'relative grid gap-1 rounded-md bg-surface-hover px-4 py-3.5',
                  'after:absolute after:top-1/2 after:-right-[22px] after:-translate-y-1/2 after:font-mono after:text-lg after:text-primary',
                  'not-last:after:content-["→"] max-[1100px]:nth-2:after:content-none',
                  'max-[620px]:after:top-auto max-[620px]:after:right-auto max-[620px]:after:-bottom-6 max-[620px]:after:left-[18px] max-[620px]:after:translate-y-0 max-[620px]:after:rotate-90 max-[620px]:nth-2:not-last:after:content-["→"]',
                )}
              >
                <b className="font-display text-base font-semibold">{node.label}</b>
                <span className="text-[14px] leading-[1.45] text-text-body">{node.detail}</span>
              </li>
            ))}
          </ol>
        </section>

        {project.demo === 'rate-limiter' && <RateLimiterDemo />}

        <ArticleLayout
          className="mt-[clamp(40px,5vw,64px)]"
          rail={<TableOfContents items={sections.map(({ id, label }) => ({ id, label }))} />}
        >
          <div className={articleCards}>{render('article')}</div>
        </ArticleLayout>
      </div>

      {/* The neighbouring projects; the footer band below is the call to action. */}
      <div className="section-wrap pb-[clamp(88px,10vw,144px)]">
        <div className="border-t border-foreground/15 pt-[clamp(28px,3vw,40px)]">
          {/* Previous and next case studies; at either end of the list the slot links back to the work section. */}
          <nav className="grid grid-cols-2 gap-4 max-[620px]:grid-cols-1" aria-label="More case studies">
            {previous ? (
              <Link className={pagerLink} to={`/work/${previous.slug}`}>
                <span className={pagerLabel}>
                  <ArrowLeft size={15} /> Previous
                </span>
                <b className="font-display text-[1.375rem] font-semibold tracking-[-0.025em]">{previous.name}</b>
              </Link>
            ) : (
              <Link className={pagerLink} to="/projects">
                <span className={pagerLabel}>
                  <ArrowLeft size={15} /> Back to work
                </span>
                <b className="font-display text-[1.375rem] font-semibold tracking-[-0.025em]">All projects</b>
              </Link>
            )}
            {next ? (
              <Link className={cn(pagerLink, 'text-right max-[620px]:text-left')} to={`/work/${next.slug}`}>
                <span className={cn(pagerLabel, 'justify-end max-[620px]:justify-start')}>
                  Next <ArrowRight size={15} />
                </span>
                <b className="font-display text-[1.375rem] font-semibold tracking-[-0.025em]">{next.name}</b>
              </Link>
            ) : (
              <Link className={cn(pagerLink, 'text-right max-[620px]:text-left')} to="/projects">
                <span className={cn(pagerLabel, 'justify-end max-[620px]:justify-start')}>
                  Back to work <ArrowUpRight size={15} />
                </span>
                <b className="font-display text-[1.375rem] font-semibold tracking-[-0.025em]">All projects</b>
              </Link>
            )}
          </nav>
        </div>
      </div>
    </article>
  )
}

/** An unknown slug is a 404, shown by the page error boundary in routes.ts. */
export function loader({ params }: LoaderFunctionArgs) {
  if (!findProject(params.slug)) throw data(null, { status: 404 })
  return null
}

export default CaseStudyPage
