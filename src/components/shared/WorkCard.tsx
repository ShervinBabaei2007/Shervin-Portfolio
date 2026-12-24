import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import ResponsiveImage from '@/components/shared/ResponsiveImage'
import type { Project, Screenshot } from '@/data/projects'
import { categoryDot, categoryTint } from '@/lib/accents'
import { cn } from '@/lib/utils'

// The three paper tones the stages cycle through, so neighbouring cards are told apart.
const stages = ['bg-stage-1', 'bg-stage-2', 'bg-stage-3']

// "Oct 2026 – Current" reads as "Oct 2026" on a card.
const cardDate = (date: string) => date.replace(/\s*–\s*current/i, '')

/** A dark code window with a few real lines from the project, for cards without a screenshot. */
function CodePreview({ file, lines }: { file: string; lines: string[] }) {
  return (
    <div
      aria-hidden="true"
      data-card-preview
      data-theme="dark"
      className="absolute top-[16%] -bottom-3 left-[8%] w-[96%] overflow-hidden rounded-tl-md bg-[var(--ink-panel)] font-mono text-[clamp(11px,1vw,13px)] leading-[1.7] text-foreground shadow-[0_30px_60px_-30px_rgb(27_26_24/0.55)]"
    >
      <div className="flex items-center gap-1.5 border-b border-foreground/10 px-3.5 py-2.5 text-[11px] text-muted-foreground">
        <span className="size-2 rounded-full bg-foreground/15" />
        <span className="size-2 rounded-full bg-foreground/15" />
        <span className="size-2 rounded-full bg-foreground/15" />
        <span className="ml-2">{file}</span>
      </div>
      <div className="px-4 py-3.5">
        {lines.map((line, index) => (
          <div
            key={index}
            className={cn(
              'whitespace-pre',
              /^\s*#/.test(line) ? 'text-muted-foreground' : line.startsWith('$') ? 'text-primary' : 'text-foreground',
            )}
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  )
}

type WorkCardProps = {
  project: Project
  /** Position in its grid, which picks the stage tone. */
  index: number
  /** h2 on the Work page, where the cards are the main content; h3 under a home-page section heading. */
  headingLevel?: 'h2' | 'h3'
  /** Leave out the "My part" or proof line and the code link, for a narrow card that is just the essentials. */
  brief?: boolean
  /** A shorter row for the secondary project lists, with a small picture beside the text. */
  compact?: boolean
  /** Who built it under the name, as on the Work page. */
  meta?: string
}

// The card's secondary links: underlined text, raised above the card's stretched link and tall enough to tap.
const textLink =
  'relative z-[3] inline-flex min-h-11 items-center gap-1 text-control text-foreground underline decoration-foreground/35 decoration-1 underline-offset-4 transition-colors hover:text-primary hover:decoration-current active:text-primary'

/**
 * A card's picture: the project cover on a 16:9 stage, or a tinted stage with the screenshot (or a code preview when
 * there is none) offset to the bottom right. `className` sets the stage's shape; `screenshot` replaces the card's
 * usual picture.
 */
export function WorkStage({
  project,
  index,
  className,
  screenshot,
}: {
  project: Project
  index: number
  className?: string
  screenshot?: Screenshot
}) {
  const cover = screenshot ? undefined : project.cover
  const crop = screenshot || cover ? undefined : project.cardShot
  const shot =
    screenshot ?? (cover || project.preview || crop ? undefined : (project.screenshots?.[0] ?? project.illustration))
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-md max-[620px]:rounded-2xl',
        className,
        cover
          ? 'aspect-[16/9] bg-stage-1'
          : cn('aspect-[16/10]', project.cardStage === 'ink' ? 'bg-[var(--ink-panel)]' : stages[index % stages.length]),
      )}
    >
      {!cover && project.cardStage !== 'ink' && (
        <span
          aria-hidden="true"
          className={cn('pointer-events-none absolute inset-0', categoryTint(project.category))}
        />
      )}
      {cover && (
        <ResponsiveImage
          src={cover.src}
          alt={cover.alt}
          sizes="(min-width: 1100px) 620px, (min-width: 760px) 46vw, 92vw"
          className="absolute inset-0 size-full object-contain"
        />
      )}
      {shot && (
        <ResponsiveImage
          src={shot.src}
          alt={shot.alt}
          sizes="(min-width: 1100px) 620px, 92vw"
          className={cn(
            'absolute top-[10%] left-[8%] h-auto w-[96%] max-w-none rounded-tl-md',
            project.cardStage === 'ink'
              ? 'shadow-[0_30px_70px_-20px_rgb(0_0_0/0.7)]'
              : 'shadow-[0_30px_60px_-30px_rgb(27_26_24/0.45)]',
          )}
        />
      )}
      {crop && (
        // A crop of a real screen, drawn at about the size it was captured so its text stays sharp: a wide crop sits
        // across the stage, a tall one stands in it and runs off the bottom edge.
        <div
          className={cn(
            'absolute',
            crop.fit === 'portrait'
              ? 'top-[12%] left-1/2 h-[min(118%,400px)] -translate-x-1/2 max-[620px]:top-[24%] [&_img]:h-full [&_img]:w-auto'
              : 'top-[24%] left-[8%] w-[min(88%,440px)] max-[620px]:top-[30%] max-[620px]:left-[4%] max-[620px]:w-[92%] [&_img]:h-auto [&_img]:w-full',
          )}
        >
          <div className="h-full overflow-hidden rounded-md shadow-[0_30px_60px_-30px_rgb(27_26_24/0.45)] [&_img]:block">
            {/* A phone gets the narrower crop when there is one, so its text stays readable at that width. */}
            <div className={cn(crop.narrowSrc && 'max-[620px]:hidden')}>
              <ResponsiveImage src={crop.src} alt={crop.alt} sizes="(min-width: 1100px) 490px, 88vw" />
            </div>
            {crop.narrowSrc && (
              <div className="min-[621px]:hidden">
                <ResponsiveImage src={crop.narrowSrc} alt={crop.alt} sizes="92vw" />
              </div>
            )}
          </div>
        </div>
      )}
      {project.preview && !cover && <CodePreview {...project.preview} />}
    </div>
  )
}

/**
 * The card's result row: two or three checkable outcomes between "My part" and the tools. The label is quiet mono
 * text, each number or short fact is set in heavier type, and the items wrap as one flowing list on narrow cards.
 */
export function WorkAccomplishments({ project, className }: { project: Project; className?: string }) {
  const items = project.accomplishments
  if (!items?.length) return null
  return (
    <div className={cn('border-t border-foreground/15 pt-3', className)}>
      <p className="m-0 font-mono text-label text-primary">Accomplishments</p>
      <ul
        aria-label={`${project.name} accomplishments`}
        className="mt-1.5 mb-0 grid list-none gap-1 p-0 text-control leading-snug text-text-body"
      >
        {items.map((item) => (
          <li key={item.text} className="min-w-0">
            {item.figure && <strong className="font-semibold text-foreground tabular-nums">{item.figure}</strong>}{' '}
            {item.text}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** The main tools as quiet text, so the only pill-shaped thing on a card is its main action. */
export function WorkTools({ project, limit = 4 }: { project: Project; limit?: number }) {
  return (
    <ul
      className="m-0 flex list-none flex-wrap p-0 text-meta text-muted-foreground [&>li:not(:last-child)]:after:px-1.5 [&>li:not(:last-child)]:after:content-['·']"
      aria-label={`${project.name} main tools`}
    >
      {project.mainStack.slice(0, limit).map((tool) => (
        <li key={tool}>{tool}</li>
      ))}
    </ul>
  )
}

/** A card's actions: the case study, any walkthrough or lab link, the live app and the code (unless `noCode`). */
export function WorkLinks({
  project,
  noCode = false,
  compact = false,
}: {
  project: Project
  noCode?: boolean
  compact?: boolean
}) {
  const source = noCode ? undefined : (project.github ?? project.teamRepo)
  const liveLabel = project.access?.cta ?? (project.access?.kind === 'account' ? project.access.note : 'Live app')
  const liveName =
    project.access?.note && project.access.note !== liveLabel
      ? `${liveLabel} (${project.name} live app: ${project.access.note})`
      : `${liveLabel} (${project.name} live app)`
  return (
    <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2">
      <Link
        to={`/work/${project.slug}`}
        aria-label={`${project.name} case study`}
        className={cn(
          'relative z-[3] inline-flex h-11 items-center justify-center gap-2 rounded-full bg-foreground px-5 text-control text-background no-underline transition-colors hover:bg-primary-fill hover:text-primary-foreground active:bg-primary-fill-active active:text-primary-foreground motion-safe:active:scale-[0.98]',
          !compact && 'max-[620px]:h-12 max-[620px]:w-full',
        )}
      >
        Case study <ArrowRight size={16} aria-hidden="true" />
      </Link>
      {project.cardLink && (
        <Link to={project.cardLink.href} className={textLink}>
          {project.cardLink.label}
          <span className="sr-only"> for {project.name}</span>
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      )}
      {project.live && (
        // The visible label says what the next screen needs; the accessible name includes it and the access note.
        <a href={project.live} target="_blank" rel="noreferrer" aria-label={liveName} className={textLink}>
          {liveLabel} <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      )}
      {source && (
        <a
          href={source}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.name} source code on GitHub`}
          className={textLink}
        >
          Code <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      )}
    </div>
  )
}

/**
 * The picture card used on the home page and the Work page: the project cover, then the category and date, the
 * name, one line, what I owned, the main tools, and links to the case study, the live app and the code. Without a
 * cover it falls back to a screenshot or a code preview. A `brief` card keeps the code link out but still shows
 * "My part" when the project has one.
 *
 * The name is the link to the case study, stretched over the whole card, so the card still opens as one target; the
 * live and code links sit above that stretched area so they can be clicked on their own.
 */
function WorkCard({ project, index, headingLevel = 'h3', brief = false, compact = false, meta }: WorkCardProps) {
  const Heading = headingLevel
  if (compact) {
    return (
      <div className="group relative flex h-full min-w-0 flex-col gap-4 rounded-xl border border-foreground/15 bg-surface p-4 min-[620px]:p-5">
        <div className="flex min-w-0 flex-col gap-3">
          <p
            data-card-meta
            className="m-0 inline-flex max-w-full items-center gap-2 self-start rounded-full border border-foreground/15 bg-canvas px-2.5 py-1 font-mono text-label whitespace-nowrap text-foreground max-[359px]:whitespace-normal"
          >
            <span aria-hidden="true" className={cn('size-1.5 flex-none rounded-full', categoryDot(project.category))} />
            <span className="min-w-0">
              {project.category} · {cardDate(project.date)}
            </span>
          </p>
          <div className="grid grid-cols-[84px_minmax(0,1fr)] items-start gap-4 min-[760px]:grid-cols-[104px_minmax(0,1fr)]">
            <WorkStage project={project} index={index} className="w-full" />
            <div className="flex min-w-0 flex-col">
              <Heading className="m-0 text-[clamp(1.375rem,2vw,1.625rem)] leading-[1.15] tracking-[-0.025em]">
                <Link
                  to={`/work/${project.slug}`}
                  data-cursor="view"
                  className="text-foreground no-underline transition-colors group-hover:text-primary after:absolute after:inset-0 after:z-[1] after:content-[''] hover:text-primary focus-visible:text-primary focus-visible:outline-none focus-visible:after:rounded-xl focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-focus-ring active:text-primary"
                >
                  {project.name}
                </Link>
              </Heading>
              <p className="m-0 mt-2 line-clamp-2 max-w-[54ch] text-control leading-normal text-pretty text-text-body">
                {project.tagline}
              </p>
              {meta && <p className="m-0 mt-1.5 font-mono text-label text-muted-foreground">{meta}</p>}
              <div className="mt-2.5">
                <WorkTools project={project} />
              </div>
            </div>
          </div>
        </div>
        <WorkLinks project={project} noCode={brief} compact />
      </div>
    )
  }
  const text = (
    <div className="flex flex-col">
      <p
        data-card-meta
        className="m-0 mb-2.5 inline-flex items-center gap-2 self-start rounded-full border border-foreground/15 bg-surface-hover px-3 py-1.5 font-mono text-label whitespace-nowrap text-foreground"
      >
        <span aria-hidden="true" className={cn('size-1.5 flex-none rounded-full', categoryDot(project.category))} />
        {project.category} · {cardDate(project.date)}
      </p>
      <Heading className="m-0 text-card-title tracking-[-0.025em]">
        <Link
          to={`/work/${project.slug}`}
          data-cursor="view"
          className="text-foreground no-underline transition-colors group-hover:text-primary after:absolute after:inset-0 after:z-[1] after:content-[''] hover:text-primary focus-visible:text-primary focus-visible:outline-none focus-visible:after:rounded-md focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-focus-ring active:text-primary"
        >
          {project.name}
        </Link>
      </Heading>
      {meta && <p className="m-0 mt-2 font-mono text-label text-muted-foreground">{meta}</p>}
      <p className="m-0 mt-3 max-w-[54ch] text-base leading-relaxed text-pretty text-text-body">{project.tagline}</p>
      {project.signal
        ? (!brief || project.cardPart) && (
            <p className="m-0 mt-3 max-w-[54ch] text-control leading-normal text-pretty text-foreground">
              <span className="font-semibold">My part:</span> {project.cardPart ?? project.signal.ownership}
            </p>
          )
        : !brief && (
            <p className="m-0 mt-3 max-w-[54ch] text-control leading-normal text-pretty text-foreground">
              {project.cardProof ?? project.result}
            </p>
          )}
      <WorkAccomplishments project={project} className="mt-4" />
      <div className="mt-3">
        <WorkTools project={project} />
      </div>
    </div>
  )
  return (
    <div className="group relative flex h-full min-w-0 flex-col gap-5 text-foreground max-[620px]:gap-6">
      <WorkStage project={project} index={index} />
      {text}
      <WorkLinks project={project} noCode={brief} />
    </div>
  )
}

export default WorkCard
