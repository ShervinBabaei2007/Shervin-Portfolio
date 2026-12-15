import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  GitPullRequest,
  Github,
  Link2,
  Plus,
} from 'lucide-react'
import ArticleLayout from '@/components/shared/ArticleLayout'
import TableOfContents from '@/components/shared/TableOfContents'
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { data, Link, useParams, type LoaderFunctionArgs } from 'react-router'
import PageBreadcrumb from '@/components/shared/PageBreadcrumb'
import CodeBlock from '@/components/shared/CodeBlock'
import RateLimiterDemo from '@/components/shared/RateLimiterDemo'
import ResponsiveImage from '@/components/shared/ResponsiveImage'
import ScreenshotGallery from '@/components/shared/ScreenshotGallery'
import TerminalBlock from '@/components/shared/TerminalBlock'
import { useCopy } from '@/hooks/useCopy'
import { caseStudySections, type SectionId } from '@/lib/caseStudySections'
import { screenshotShape } from '@/lib/images'
import { cn } from '@/lib/utils'
import { afterVisitsLoad, useVisitsStore } from '@/stores/visits'
import { notesForProject } from '../data/notes'
import { findProject, projects, type Contribution, type Project, type ProofLink } from '../data/projects'
import { site } from '../data/site'

const h2Class = 'm-0 text-[clamp(1.75rem,2.8vw,2.25rem)] leading-[1.1] tracking-[-0.035em]'
// Below 720px each section folds behind its own button, which carries the heading instead.
const sectionH2 = cn(h2Class, 'max-[719px]:hidden')
const h3Class = 'm-0 text-[1.25rem] leading-[1.2] tracking-[-0.025em]'
const bodyClass = 'mt-4 mb-0 text-[1.0625rem] leading-[1.7] text-text-body max-[620px]:text-base'
const factDt = 'font-mono text-[13px] text-muted-foreground'
const factDd = 'mt-2 mb-0 text-[15px] leading-normal text-foreground'
// The one primary header action.
const inkPill =
  'inline-flex h-11 items-center gap-2.5 rounded-full bg-foreground px-5 text-[15px] text-background no-underline transition-colors hover:bg-primary-fill hover:text-primary-foreground'
// Secondary header actions: underlined text, tall enough to tap.
const secondaryLink =
  'inline-flex min-h-11 items-center gap-1.5 text-[15px] text-foreground underline decoration-foreground/35 decoration-1 underline-offset-4 transition-colors hover:text-primary hover:decoration-current'
const pagerLink =
  'grid gap-1.5 rounded-md bg-surface-hover px-6 py-5 text-foreground no-underline transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:text-foreground hover:shadow-[0_18px_40px_-24px_var(--color-shadow)] [&:hover_b]:text-primary'
const pagerLabel = 'flex items-center gap-1.5 font-mono text-[13px] text-muted-foreground'
const number = (i: number) => String(i + 1).padStart(2, '0')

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

/** Numbered rows divided by rules, each with the links that back it up when it has any. */
function NumberedRows({ rows }: { rows: Contribution[] }) {
  return (
    <ol className="mt-5 mb-0 list-none border-b border-foreground/15 p-0">
      {rows.map((row, i) => {
        const text = typeof row === 'string' ? row : row.text
        return (
          <li key={text} className="grid grid-cols-[36px_1fr] items-start gap-3 border-t border-foreground/15 py-4">
            <span className="pt-[3px] font-mono text-[13px] text-primary">{number(i)}</span>
            <div className="min-w-0">
              <p className="m-0 text-base leading-[1.65] text-text-body">{text}</p>
              {typeof row !== 'string' && <ProofLinks links={row.links} />}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

/** The main workflow in steps, with the screenshot of each step where there is one. */
function WalkthroughSteps({ project, wide }: { project: Project; wide: boolean }) {
  return (
    <ol
      className={cn(
        'mt-6 mb-0 grid list-none gap-x-[clamp(20px,2.4vw,32px)] gap-y-8 p-0 min-[620px]:grid-cols-2',
        wide && 'min-[1100px]:grid-cols-3',
      )}
    >
      {project.walkthrough?.map(({ step, shot }, index) => {
        const image = shot === undefined ? undefined : project.screenshots?.[shot]
        return (
          <li key={step} className="flex min-w-0 flex-col gap-3">
            {image && (
              // The step says what the picture shows, and the full description is in the screens below. A step shows
              // the top of its screen, so the frames line up and phone shots stay readable.
              <div
                aria-hidden="true"
                className="aspect-[16/10] overflow-hidden rounded-md bg-stage-1 [&_img]:block [&_img]:size-full [&_img]:object-cover [&_img]:object-top"
              >
                <ResponsiveImage
                  src={image.src}
                  alt=""
                  sizes="(min-width: 1100px) 380px, (min-width: 620px) 46vw, 92vw"
                />
              </div>
            )}
            <p className="m-0 flex gap-3 text-[15px] leading-normal text-text-body">
              <span className="font-mono text-[13px] text-primary">{number(index)}</span>
              {step}
            </p>
          </li>
        )
      })}
    </ol>
  )
}

const walkthroughIntro = (project: Project) =>
  project.walkthroughIntro ?? 'The live app asks you to sign in first, so here is its main workflow, step by step.'

/** A header action: an external link, an in-page anchor, or a route (`to`). */
type HeaderLink = { label: string; href?: string; external?: boolean; icon: ReactNode }

// "Built solo", "Course project" or "Team project", when the project does not say it more exactly.
const defaultKicker = (role: string) =>
  /^solo/i.test(role) ? 'Built solo' : /^course/i.test(role) ? 'Course project' : 'Team project'

/** One project's case study page at /work/:slug. An unknown slug never gets here: its loader throws a 404. */
function CaseStudyPage() {
  const { slug } = useParams()
  // The loader has already turned an unknown slug into the 404 page.
  const project = findProject(slug)!
  const { copied, failed, copy } = useCopy()
  const viewProject = useVisitsStore((state) => state.viewProject)
  // Listed under "Recently viewed" in the search palette.
  useEffect(() => afterVisitsLoad(() => viewProject(project.slug)), [project.slug, viewProject])
  // The sections open on a phone. All start folded; a link to one section opens it.
  const [open, setOpen] = useState<string[]>([])
  useEffect(() => {
    const openLinked = () => {
      const id = window.location.hash.slice(1)
      setOpen((ids) => (id && !ids.includes(id) ? [...ids, id] : ids))
    }
    setOpen([])
    openLinked()
    window.addEventListener('hashchange', openLinked)
    return () => window.removeEventListener('hashchange', openLinked)
  }, [project.slug])
  const toggle = (id: string) => setOpen((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))

  const index = projects.indexOf(project)
  // No wrap-around: the first project has no previous one and the last has no next one, so those slots go back to the work list.
  const previous = projects[index - 1]
  const next = projects[index + 1]
  const relatedNotes = notesForProject(project.slug)
  // The short version for a skimming reader: who it was for, what I did, and the decision worth asking about.
  const glance: [string, string][] = [
    ...(project.signal?.problem
      ? ([['Problem', project.signal.problem]] as [string, string][])
      : project.audience
        ? ([['Built for', project.audience]] as [string, string][])
        : []),
    ['My part', project.signal?.ownership ?? project.role],
    ...(project.signal
      ? ([
          ['Key decision', project.signal.decision],
          ['Evidence', project.signal.evidence],
        ] as [string, string][])
      : []),
  ]
  // Behind a sign-in, the account-free walkthrough comes before the external link.
  const walkthroughFirst = Boolean(project.walkthrough && project.access?.kind === 'account')
  // One primary action: the account-free walkthrough when the app needs a sign-in, otherwise the live app, otherwise
  // the code. Everything else is a plain link beside it.
  const liveLink: HeaderLink | undefined = project.live
    ? {
        label: project.access?.cta ?? 'Live project',
        href: project.live,
        external: true,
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
  const extraLinks: HeaderLink[] = (project.links ?? []).map((link) => ({
    label: link.label,
    href: link.href,
    external: true,
    icon: <ArrowUpRight size={15} aria-hidden="true" />,
  }))
  const secondary = [liveLink, ...codeLinks, ...extraLinks].filter(
    (link): link is HeaderLink => Boolean(link) && link !== primary,
  )
  // A wide screenshot makes a good opening picture; a phone shot does not.
  const heroShot = project.screenshots?.find((shot) => screenshotShape(shot.src) === 'wide')
  const sections = caseStudySections(project)
  // Short jumps for a reader who wants to check one thing, without reading the whole case study.
  const jumpIds = ['works', 'built', 'tests', 'benchmarks', 'media', 'outcome']
  const jumpLinks = sections.filter(({ id }) => jumpIds.includes(id))
  // A section only renders when `sections` lists it, so these empty defaults are never shown.
  const { overview = [] } = project
  const [intro, ...boxes] = project.evidence?.points ?? []

  let copyLabel = 'Copy link'
  if (copied) copyLabel = 'Link copied'
  else if (failed) copyLabel = 'Copy it from the address bar'

  // One renderer per section id; only the ids `sections` lists run.
  const views: Record<SectionId, () => ReactNode> = {
    what: () => (
      <>
        <h2 className={sectionH2}>{project.overviewTitle ?? 'What it is'}</h2>
        {overview.map((paragraph) => (
          <p key={paragraph} className={bodyClass}>
            {paragraph}
          </p>
        ))}
      </>
    ),
    why: () => (
      <>
        <h2 className={sectionH2}>Why</h2>
        <p className={bodyClass}>{project.why}</p>
      </>
    ),
    example: () =>
      project.evidence && (
        <>
          <h2 className={sectionH2}>{project.evidence.title}</h2>
          {intro && <p className={bodyClass}>{intro.text}</p>}
          {/* Drawn no wider than the file itself, so the text in the crop stays sharp; phones get the narrower crop. */}
          <figure className="m-0 mt-6 rounded-md bg-stage-1 px-[clamp(16px,5%,48px)] py-[clamp(20px,4vw,40px)]">
            <div className="mx-auto w-fit max-w-full overflow-hidden rounded-md shadow-[0_30px_60px_-30px_rgb(27_26_24/0.45)] [&_img]:block">
              <div className={cn(project.evidence.narrowSrc && 'max-[620px]:hidden')}>
                <ResponsiveImage
                  src={project.evidence.src}
                  alt={project.evidence.alt}
                  sizes="(min-width: 1024px) 720px, 90vw"
                />
              </div>
              {project.evidence.narrowSrc && (
                <div className="min-[621px]:hidden">
                  <ResponsiveImage src={project.evidence.narrowSrc} alt={project.evidence.alt} sizes="90vw" />
                </div>
              )}
            </div>
            {project.evidence.caption && (
              <figcaption className="mt-4 text-center font-mono text-[13px] text-muted-foreground">
                {project.evidence.caption}
              </figcaption>
            )}
          </figure>
          {boxes.map(({ label, text }) => (
            <div key={label} className="mt-4 rounded-md border border-foreground/15 bg-surface px-5 py-4">
              <h3 className="m-0 text-[15px] font-semibold tracking-normal">{label}</h3>
              <p className="mt-1.5 mb-0 text-[15px] leading-[1.6] text-text-body">{text}</p>
            </div>
          ))}
        </>
      ),
    walkthrough: () => (
      <>
        <h2 className={sectionH2}>{project.walkthroughLabel ?? 'See it without an account'}</h2>
        <p className={bodyClass}>{walkthroughIntro(project)}</p>
        <WalkthroughSteps project={project} wide={false} />
      </>
    ),
    works: () => (
      <>
        <h2 className={sectionH2}>How it works</h2>
        <div
          data-theme="dark"
          className="mt-5 rounded-lg bg-[var(--ink-panel)] p-[clamp(18px,2.4vw,28px)] text-foreground"
        >
          <p className="m-0 font-mono text-[13px] text-muted-foreground">How a request flows</p>
          <ol className="mt-4 mb-0 grid list-none grid-cols-1 gap-3 p-0 min-[520px]:grid-cols-2 min-[1200px]:grid-cols-4">
            {project.architecture.map((node, i) => (
              <li
                key={node.label}
                className="grid content-start gap-1 rounded-md border border-foreground/20 px-4 py-3.5"
              >
                <span className="font-mono text-[13px] text-primary">{number(i)}</span>
                <b className="font-display text-base font-semibold">{node.label}</b>
                <span className="text-[14px] leading-[1.45] text-muted-foreground">{node.detail}</span>
              </li>
            ))}
          </ol>
        </div>
      </>
    ),
    built: () => (
      <>
        <h2 className={sectionH2}>What I built</h2>
        {/* Who else worked on it, unless the kicker's "Built solo" already says all there is. */}
        {!/^built (solo|on my own)\.$/i.test(project.team) && <p className={bodyClass}>{project.team}</p>}
        <NumberedRows rows={project.mine} />
        {project.keyPr && (
          <p className="mt-6 mb-0 flex gap-3 rounded-md bg-surface-hover px-5 py-4 text-[15px] leading-[1.6] text-text-body">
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
        <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="m-0 font-mono text-[13px] font-normal tracking-normal text-muted-foreground">Built with</h3>
          <ul className="m-0 flex list-none flex-wrap p-0 text-[15px] text-foreground [&>li:not(:last-child)]:after:px-1.5 [&>li:not(:last-child)]:after:text-muted-foreground [&>li:not(:last-child)]:after:content-['·']">
            {project.mainStack.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </>
    ),
    feedback: () =>
      project.feedback && (
        <>
          <h2 className={sectionH2}>After testing</h2>
          <dl className="mt-4 mb-0 grid gap-4">
            {(
              [
                ['What staff hit', project.feedback.problem],
                ['Why', project.feedback.cause],
                ['What I changed', project.feedback.change],
              ] as const
            ).map(([label, text]) => (
              <div key={label} className="border-t border-foreground/15 pt-3">
                <dt className={factDt}>{label}</dt>
                <dd className="mt-1.5 mb-0 text-base leading-[1.65] text-text-body">{text}</dd>
              </div>
            ))}
          </dl>
          <ProofLinks links={project.feedback.links} />
        </>
      ),
    code: () =>
      project.snippet && (
        <>
          <h2 className={sectionH2}>The code</h2>
          <p className={bodyClass}>{project.snippet.caption}</p>
          <CodeBlock snippet={project.snippet} showCaption={false} showLink className="mt-5" />
        </>
      ),
    run: () =>
      project.terminal && (
        <>
          <h2 className={sectionH2}>See it run</h2>
          <TerminalBlock title={project.terminal.title} transcript={project.terminal.transcript} />
        </>
      ),
    tests: () =>
      project.testsProve && (
        <>
          <h2 className={sectionH2}>What the tests prove</h2>
          <ul className="mt-4 mb-0 grid list-none gap-2.5 p-0">
            {project.testsProve.points.map((point) => (
              <li key={point} className="flex gap-3 text-base leading-normal text-foreground">
                <Check className="mt-1 flex-none text-success" size={16} aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          {project.testsProve.note && (
            <p className="mt-4 mb-0 text-[15px] leading-[1.6] text-muted-foreground">{project.testsProve.note}</p>
          )}
        </>
      ),
    benchmarks: () =>
      project.benchmarks && (
        <>
          <h2 className={sectionH2}>{project.benchmarks.title}</h2>
          <p className={bodyClass}>{project.benchmarks.intro}</p>
          <div className="mt-6 grid grid-cols-1 gap-4 min-[820px]:grid-cols-2">
            {project.benchmarks.groups.map((group) => (
              <div
                key={group.title}
                className="flex min-w-0 flex-col rounded-lg border border-foreground/15 bg-surface p-[clamp(18px,2.2vw,26px)]"
              >
                <p className="m-0 font-mono text-[13px] text-primary">{group.kicker}</p>
                <h3 className="mt-1.5 mb-0 text-[1.25rem] leading-[1.2] tracking-[-0.025em]">{group.title}</h3>
                <dl className="mt-5 mb-0 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-foreground/15 pt-4">
                  {group.metrics.map((metric) => (
                    <div key={metric.label} className="min-w-0">
                      <dt className="m-0 font-mono text-[13px] text-muted-foreground">{metric.label}</dt>
                      <dd className="mt-1 mb-0">
                        <span className="block font-display text-[clamp(1.5rem,2.2vw,2rem)] leading-none font-semibold tracking-[-0.03em] tabular-nums">
                          {metric.value}
                        </span>
                        {metric.detail && (
                          <span className="mt-1.5 block text-[13px] leading-snug text-muted-foreground">
                            {metric.detail}
                          </span>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
                <ul className="mt-6 mb-0 grid list-none gap-3 border-t border-foreground/15 p-0 pt-4">
                  {group.bars.map((bar) => (
                    <li key={bar.label}>
                      <div className="flex items-baseline justify-between gap-3 text-[14px]">
                        <span className="text-foreground">{bar.label}</span>
                        <span className="font-mono text-[13px] text-muted-foreground tabular-nums">
                          {bar.passed} / {bar.total}
                        </span>
                      </div>
                      <div aria-hidden="true" className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-foreground/10">
                        <div
                          className="h-full rounded-full bg-primary-fill"
                          style={{ width: `${bar.total ? Math.round((bar.passed / bar.total) * 100) : 0}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
                {group.note && (
                  <p className="mt-5 mb-0 text-[14px] leading-[1.6] text-muted-foreground">{group.note}</p>
                )}
              </div>
            ))}
          </div>
          <p className="mt-5 mb-0 rounded-md border border-foreground/15 bg-surface px-5 py-4 text-[14px] leading-[1.65] text-text-body">
            {project.benchmarks.caveat}
          </p>
        </>
      ),
    media: () => (
      <>
        <h2 className={sectionH2}>{project.video || project.screenshots ? 'Screens' : 'Illustration'}</h2>
        {project.video && (
          <figure className="m-0 mt-5">
            <video
              className="block h-auto w-full rounded-md border bg-code"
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
          <div className="mt-5" aria-label={`${project.name} screenshots`} role="group">
            <ScreenshotGallery shots={project.screenshots} projectName={project.name} layout="grid" />
          </div>
        )}
        {project.illustration && !project.video && !project.screenshots && (
          <figure className="m-0 mt-5">
            <img
              className="block h-auto w-full rounded-md border"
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
      </>
    ),
    outcome: () => (
      <div className="grid grid-cols-1 gap-x-[clamp(24px,4vw,48px)] gap-y-8 min-[760px]:grid-cols-2">
        <h2 className="sr-only max-[719px]:hidden">Outcome and trade-off</h2>
        {(
          [
            ['Outcome', project.outcome ?? project.result.replace(/\.?$/, '.')],
            ['The trade-off', project.tradeoff],
            ['What I learned', project.learned],
            ['What I’d fix next', project.next],
          ] as const
        ).map(([title, text]) => (
          <div key={title} className="border-t border-foreground/25 pt-5">
            <h3 className={h3Class}>{title}</h3>
            <p className="mt-3 mb-0 text-base leading-[1.65] text-text-body">{text}</p>
          </div>
        ))}
      </div>
    ),
  }

  return (
    <article aria-labelledby="case-study-title">
      {/* The top of the page: the title, the actions, a big look at the app, then the short answers. */}
      <div className="relative section-wrap pt-[clamp(20px,3vw,40px)] pb-[clamp(40px,5vw,64px)]">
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

          <header className="mt-[clamp(28px,4vw,48px)]">
            <div data-calm>
              <p className="rise m-0 font-mono text-[13px] text-primary">
                {project.kicker ?? defaultKicker(project.role)} · {project.date}
              </p>
              <h1
                id="case-study-title"
                className="rise mt-3 mb-0 text-[clamp(2.75rem,5.6vw,5rem)] leading-[0.98] font-[650] tracking-[-0.045em]"
                style={{ '--d': '80ms' } as CSSProperties}
              >
                {project.name}
              </h1>
              <p
                className="rise mt-5 mb-0 text-[clamp(1.1875rem,1.8vw,1.5rem)] leading-[1.45] tracking-[-0.012em] text-pretty text-text-body"
                style={{ '--d': '160ms' } as CSSProperties}
              >
                {project.subtitle}
              </p>
            </div>

            {/* Limits and prerequisites are stated before any external link. */}
            {project.limits && project.limits.length > 0 && (
              <div className="mt-6 rounded-md border border-foreground/15 bg-surface px-4 py-3.5">
                <p className="m-0 font-mono text-[13px] text-muted-foreground">Before you open it</p>
                <ul className="mt-1.5 mb-0 grid list-none gap-1.5 p-0 text-[15px] leading-snug text-text-body">
                  {project.limits.map((limit) => (
                    <li key={limit} className="flex gap-2.5">
                      <span aria-hidden="true" className="text-primary">
                        ·
                      </span>
                      {limit}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* One filled action, then the plain links. */}
            <div data-calm className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
              {primary && (
                <a
                  href={primary.href}
                  {...(primary.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className={inkPill}
                >
                  {primary.label} {primary.icon}
                </a>
              )}
              {secondary.length > 0 && (
                <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-0 p-0">
                  {secondary.map((item) => (
                    <li key={item.label} className="flex flex-wrap items-center gap-x-2">
                      <a href={item.href} target="_blank" rel="noreferrer" className={secondaryLink}>
                        {item.label} {item.icon}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </header>

          {heroShot && (
            // The same screenshot is in the gallery below with its description, so this copy is decoration.
            // Centred and drawn whole: no edge of the screen is cut off, and a tall screen is capped to the window.
            <div
              className="mt-[clamp(36px,4.5vw,56px)] grid place-items-center rounded-md bg-stage-1 p-[clamp(16px,5%,64px)]"
              aria-hidden="true"
              data-case-hero
            >
              <div className="overflow-hidden rounded-md shadow-[0_30px_60px_-30px_rgb(27_26_24/0.45)] [&_img]:block [&_img]:h-auto [&_img]:max-h-[min(70vh,640px)] [&_img]:w-auto [&_img]:max-w-full">
                <ResponsiveImage src={heroShot.src} alt="" sizes="(max-width: 1100px) 90vw, 1060px" priority />
              </div>
            </div>
          )}

          {/* The short answers for a skimming reader, in columns with a rule above each. */}
          {glance.length > 1 && (
            <>
              <p className="mt-[clamp(32px,4vw,48px)] mb-1 font-mono text-[13px] text-muted-foreground">At a glance</p>
              <dl
                className={cn(
                  'mt-0 mb-0 grid grid-cols-1 gap-x-[clamp(24px,4vw,56px)] min-[760px]:grid-cols-2',
                  glance.length === 4 && 'min-[1100px]:grid-cols-4',
                  glance.length === 3 && 'min-[1100px]:grid-cols-3',
                )}
                aria-label="At a glance"
              >
                {glance.map(([label, value]) => (
                  <div key={label} className="min-w-0 border-t border-foreground/25 py-[18px]">
                    <dt className={factDt}>{label}</dt>
                    <dd className={factDd}>{value}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
          {jumpLinks.length > 0 && (
            <nav
              aria-label="Case study sections"
              className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-0 text-[15px]"
            >
              <span className="font-mono text-[13px] text-muted-foreground">Jump to</span>
              {jumpLinks.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="inline-flex min-h-11 items-center text-foreground underline decoration-foreground/35 decoration-1 underline-offset-4 transition-colors hover:text-primary hover:decoration-current"
                >
                  {label}
                </a>
              ))}
            </nav>
          )}
          {/* One worked example up front, before the long sections. */}
          {project.example && (
            <div data-example className="mt-[clamp(28px,3.5vw,44px)] border-t border-foreground/15 pt-6">
              <h2 className="m-0 text-[clamp(1.375rem,2vw,1.75rem)] leading-[1.15] tracking-[-0.03em]">
                {project.example.title}
              </h2>
              {project.example.intro && (
                <p className="mt-2 mb-0 max-w-[68ch] text-base leading-[1.65] text-text-body">
                  {project.example.intro}
                </p>
              )}
              <ol className="m-0 mt-4 grid list-none gap-0 border-b border-foreground/15 p-0">
                {project.example.steps.map((step, stepIndex) => (
                  <li
                    key={step.label}
                    className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3 border-t border-foreground/15 py-3"
                  >
                    <span aria-hidden="true" className="font-mono text-[13px] text-primary">
                      {String(stepIndex + 1).padStart(2, '0')}
                    </span>
                    <p className="m-0 text-[15px] leading-[1.65] text-text-body">
                      <span className="font-mono text-[13px] text-muted-foreground">{step.label}: </span>
                      {step.text}
                    </p>
                  </li>
                ))}
              </ol>
              {project.example.note && (
                <p className="mt-3 mb-0 font-mono text-[13px] leading-[1.6] text-muted-foreground">
                  {project.example.note}
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="section-wrap pb-[clamp(56px,7vw,96px)]">
        {/* Behind a sign-in the walkthrough is the way in, so it leads. */}
        {walkthroughFirst && (
          <section
            id="walkthrough"
            className="mb-[clamp(48px,6vw,80px)] scroll-mt-24"
            aria-labelledby="walkthrough-title"
          >
            <h2 id="walkthrough-title" className={h2Class}>
              {project.walkthroughLabel ?? 'See it without an account'}
            </h2>
            <p className="mt-3 mb-0 max-w-[62ch] text-base leading-[1.6] text-text-body">{walkthroughIntro(project)}</p>
            <WalkthroughSteps project={project} wide />
          </section>
        )}
        {project.demo === 'rate-limiter' && <RateLimiterDemo />}

        <ArticleLayout
          className="mt-[clamp(24px,3vw,40px)] max-[719px]:gap-0"
          railSide="left"
          rail={
            // On a phone the folded sections already list the page, so the contents list would only repeat them.
            <div className="max-[719px]:hidden">
              <TableOfContents items={sections.map(({ id, label }) => ({ id, label }))} />
            </div>
          }
        >
          <div className="grid max-w-[46rem] grid-cols-[minmax(0,1fr)] gap-[clamp(56px,7vw,88px)] max-[719px]:gap-0 max-[719px]:border-t max-[719px]:border-foreground/15">
            {sections.map(({ id, label }) => {
              const expanded = open.includes(id)
              return (
                <section
                  key={id}
                  id={id}
                  className="scroll-mt-24 max-[719px]:border-b max-[719px]:border-foreground/15"
                >
                  <h2 className="m-0 text-[1.375rem] leading-[1.2] tracking-[-0.03em] min-[720px]:hidden">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={`${id}-body`}
                      onClick={() => toggle(id)}
                      className="flex min-h-[72px] w-full cursor-pointer items-center justify-between gap-4 bg-transparent py-3 text-left text-foreground"
                    >
                      {label}
                      <span
                        aria-hidden="true"
                        className="grid size-10 flex-none place-items-center rounded-full bg-surface-hover"
                      >
                        <Plus
                          size={18}
                          className={cn(
                            'transition-transform duration-200 motion-reduce:transition-none',
                            expanded && 'rotate-45',
                          )}
                        />
                      </span>
                    </button>
                  </h2>
                  <div id={`${id}-body`} className={cn('max-[719px]:pb-10', !expanded && 'max-[719px]:hidden')}>
                    {views[id]()}
                  </div>
                </section>
              )
            })}
            {relatedNotes.length > 0 && (
              <div className="grid gap-3 max-[719px]:mt-10">
                {relatedNotes.map((note) => (
                  <Link
                    key={note.slug}
                    to={`/writeups/${note.slug}`}
                    className="grid gap-2 rounded-md bg-surface-hover px-6 py-5 text-foreground no-underline transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_var(--color-shadow)] [&:hover_b]:text-primary"
                  >
                    <span className="font-mono text-[13px] text-muted-foreground">
                      Writeup from this project · {note.minutes} min
                    </span>
                    <b className="font-display text-[1.25rem] leading-[1.25] font-semibold tracking-[-0.025em]">
                      {note.title} <span aria-hidden="true">→</span>
                    </b>
                  </Link>
                ))}
              </div>
            )}
          </div>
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
