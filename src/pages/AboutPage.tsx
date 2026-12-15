import {
  ArrowRight,
  ArrowUpRight,
  Bug,
  ChevronLeft,
  ChevronRight,
  Database,
  FlaskConical,
  GitBranch,
  GitMerge,
  Layers,
  SearchCode,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import GitHubActivity from '@/components/about/GitHubActivity'
import QuickAnswers, { quickAnswerCount } from '@/components/about/QuickAnswers'
import PageHero from '@/components/shared/PageHero'
import Reveal from '@/components/shared/Reveal'
import SectionHeading from '@/components/shared/SectionHeading'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { facts } from '@/data/facts'
import { site } from '@/data/site'
import { toolkit } from '@/data/skills'
import { portraitSrcSet } from '@/lib/portraits'
import { cn } from '@/lib/utils'

// public/about/portrait-*, all 4:5. Widths are the generated files, smallest first. `wideCrop` frames the head in the
// 4:3 crop used under 900px, where each photo's face sits at a different height.
const photos = [
  {
    name: 'portrait-c',
    alt: 'Shervin Babaei in an olive zip hoodie on a rocky shoreline, with the water and the bay behind him',
    widths: [480, 720],
    wideCrop: 'max-[899px]:object-[50%_18%]',
  },
  {
    name: 'portrait-a',
    alt: 'Shervin Babaei outdoors in a grey hoodie, in front of a carved wooden totem',
    widths: [320, 480],
    wideCrop: 'max-[899px]:object-[50%_42%]',
  },
] as const

const tudoRepo = 'https://github.com/Tinabcit/IDSP-3380-Group-6'
const skillmatchRepo = 'https://github.com/ClaisaZ/IDSP-MarketPlace-FSWD'
const crawleePr = 'https://github.com/apify/crawlee/pull/4163'
const { hackathon, tudo } = facts

// Achievements rather than activity counts: each one names who it was for and opens the evidence.
const achievements: { icon: LucideIcon; value: string; label: string; detail: string; to: string }[] = [
  {
    icon: Users,
    value: `${tudo.teamSize}-person`,
    label: 'Team leadership',
    detail: 'Lead Developer on Tu-Do, a client project for the Tri-Cities Chamber of Commerce',
    to: '/work/tu-do',
  },
  {
    icon: Trophy,
    value: hackathon.placement.replace(' of ', ' / '),
    label: 'Hackathon placement',
    detail: `${hackathon.name}, out of ${hackathon.teams} teams`,
    to: '/work/gitscribe',
  },
  {
    icon: GitMerge,
    value: 'Merged',
    label: 'Open-source contribution',
    detail: 'Crawlee #4163, accepted by the maintainers',
    to: crawleePr,
  },
  {
    icon: Bug,
    value: `${tudo.clientIssues} / ${tudo.clientIssues}`,
    label: 'Client issues resolved',
    detail: 'Every fix from Tu-Do’s client testing, in one pull request',
    to: `${tudoRepo}/pull/61`,
  },
]

// An in-text link: to a page on this site, or out to GitHub.
const evidence = (to: string, label: string) =>
  to.startsWith('/') ? (
    <Link to={to} className="text-foreground underline underline-offset-4 hover:text-primary">
      {label}
    </Link>
  ) : (
    <a
      href={to}
      target="_blank"
      rel="noreferrer"
      className="text-foreground underline underline-offset-4 hover:text-primary"
    >
      {label}
      <span className="sr-only"> (opens GitHub)</span>
    </a>
  )

// Three principles, each backed by projects someone can open. Background, testing, AI and debugging are answered once,
// under Quick answers.
const principles: { icon: LucideIcon; title: string; text: string; evidence: ReactNode }[] = [
  {
    icon: SearchCode,
    title: 'Understand before abstracting.',
    text: 'I want to understand the systems behind the tools I use, whether that’s an API, an event loop or a database query.',
    evidence: (
      <>
        {evidence('/work/discord-ai-bridge', 'Discord AI Bridge')} and the{' '}
        {evidence(`${site.github}/CPU-Scheduler-Simulator`, 'CPU Scheduling Simulator')}
      </>
    ),
  },
  {
    icon: ShieldCheck,
    title: 'Correctness beyond the happy path.',
    text: 'A feature working once isn’t enough. I care about what happens under concurrent requests, invalid input and unexpected failures.',
    evidence: (
      <>
        {evidence('/writeups/skillmatch-attend-race-condition', 'SkillMatch')} and{' '}
        {evidence('/work/signaldesk', 'SignalDesk')}
      </>
    ),
  },
  {
    icon: GitBranch,
    title: 'Build for the next developer.',
    text: 'Good software should be understandable, testable and maintainable by someone who didn’t write it.',
    evidence: (
      <>
        {evidence('/work/tu-do', 'Tu-Do')} and {evidence(crawleePr, 'open-source contributions')}
      </>
    ),
  },
]

// My strongest merged pull requests, checked against GitHub: one to an open-source library, then team projects.
const pullRequests = [
  {
    repo: 'Crawlee',
    number: 4163,
    href: crawleePr,
    title: 'Correct how a keepAlive crawler should shut down',
    detail:
      'Open source. The docs said stop() exits gracefully, but it does not wait for requests already queued. I explained the gap and pointed to the right way to stop once the queue is empty. Merged by the maintainers.',
  },
  {
    repo: 'Tu-Do',
    number: 61,
    href: `${tudoRepo}/pull/61`,
    title: 'All seven client-testing fixes, including the theme bug',
    detail:
      'Moved the theme to one storage key, carried over old values, and added tests for how the saved choice is picked. Also pinned the sidebar actions and added task templates.',
  },
  {
    repo: 'Tu-Do',
    number: 4,
    href: `${tudoRepo}/pull/4`,
    title: 'The team’s AI workflow and its first 46 unit tests',
    detail:
      'Set up shared Claude Code rules and permissions (no pushes to main, no reading .env), the project docs, and Vitest with 46 unit tests as a baseline for test-first work.',
  },
  {
    repo: 'Tu-Do',
    number: 41,
    href: `${tudoRepo}/pull/41`,
    title: 'Open Review tasks dialog after a document upload',
    detail:
      'Turned the hard-coded mock-up into a dialog that takes real tasks and creates the saved ones with the contract, with the suggestion logic written test-first.',
  },
  {
    repo: 'SkillMatch',
    number: 48,
    href: `${skillmatchRepo}/pull/48`,
    title: 'The route that publishes a hosted workshop',
    detail: 'Added the Express POST route behind the host-a-workshop form, and fixed an id mismatch on the way.',
  },
  {
    repo: 'SkillMatch',
    number: 70,
    href: `${skillmatchRepo}/pull/70`,
    title: 'Receipt prices that match the workshop',
    detail:
      'Fixed NaN errors in the receipt’s price calculation and made the attend route save the attendee’s details.',
  },
]

// The first few are featured; the rest open with the button under the list.
const featuredPullRequests = 3

// "Beyond the code": two or three sentences in my own words, one per paragraph. The section stays hidden while empty.
const beyondTheCode: string[] = []

// The last row on a phone: a plain link that reads like the rows of a list.
const foldRow =
  'flex min-h-[72px] w-full cursor-pointer items-center justify-between gap-4 border-0 border-b border-foreground/15 bg-transparent py-4 text-left text-[18px] text-foreground no-underline min-[720px]:hidden'

const pad = (n: number) => String(n).padStart(2, '0')

// An icon for each toolkit group, keyed by its id in skills.ts.
const groupIcons: Record<(typeof toolkit.groups)[number]['id'], LucideIcon> = {
  backend: Database,
  delivery: FlaskConical,
  more: Wrench,
}

const arrowButton =
  'grid size-11 cursor-pointer place-items-center rounded-full border border-foreground/20 bg-transparent text-foreground transition-colors hover:border-foreground disabled:cursor-default disabled:opacity-35 disabled:hover:border-foreground/20'

/** The photos as a carousel: swipe, scroll sideways, or use the arrows and dots, and each photo snaps into place. */
function PortraitCarousel() {
  const [active, setActive] = useState(0)
  const track = useRef<HTMLDivElement>(null)
  // The figure is at most 400px wide, and the page width minus its gutters on a phone.
  const sizes = '(min-width: 900px) 400px, calc(100vw - 32px)'
  const show = (index: number) => {
    const element = track.current
    if (!element) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    element.scrollTo({ left: index * element.clientWidth, behavior: reduced ? 'auto' : 'smooth' })
  }
  // The photo nearest the start is the current one, however the visitor got there.
  const onScroll = () => {
    const element = track.current
    if (element) setActive(Math.round(element.scrollLeft / element.clientWidth))
  }
  return (
    // Stacked under 900px, the carousel leads the page in a wide crop.
    <figure
      aria-roledescription="carousel"
      aria-label="Photos of Shervin"
      className="m-0 w-full max-w-[400px] min-w-0 justify-self-center max-[899px]:order-first max-[899px]:max-w-none min-[900px]:justify-self-end"
    >
      <div
        ref={track}
        onScroll={onScroll}
        role="region"
        aria-label="Photos. Scrolls sideways."
        // A scrollable area must be reachable by keyboard (WCAG 2.1.1); the arrow keys then move between photos.
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overscroll-x-contain rounded-md bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring max-[899px]:rounded-lg [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((photo, index) => (
          <div
            key={photo.name}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${photos.length}`}
            className="w-full flex-none snap-center snap-always"
          >
            <picture>
              <source type="image/avif" srcSet={portraitSrcSet(photo.name, photo.widths, 'avif')} sizes={sizes} />
              <source type="image/webp" srcSet={portraitSrcSet(photo.name, photo.widths, 'webp')} sizes={sizes} />
              <img
                src={`/about/${photo.name}-${photo.widths[1]}.jpg`}
                srcSet={portraitSrcSet(photo.name, photo.widths, 'jpg')}
                sizes={sizes}
                width={photo.widths[1]}
                height={photo.widths[1] * 1.25}
                alt={photo.alt}
                fetchPriority={index === 0 ? 'high' : undefined}
                loading={index === 0 ? undefined : 'lazy'}
                decoding="async"
                draggable={false}
                className={cn(
                  'block aspect-[4/5] w-full object-cover select-none max-[899px]:aspect-[4/3]',
                  photo.wideCrop,
                )}
              />
            </picture>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <div role="group" aria-label="Choose a photo" className="flex">
          {photos.map((photo, index) => (
            <button
              key={photo.name}
              type="button"
              aria-label={`Photo ${index + 1}`}
              aria-current={index === active ? 'true' : undefined}
              onClick={() => show(index)}
              className="group grid h-11 min-w-8 cursor-pointer place-items-center border-0 bg-transparent p-0"
            >
              {/* The current photo's dot stretches into a bar; the button around it stays touch-sized. */}
              <span
                aria-hidden="true"
                className="block h-2 w-2 rounded-full bg-foreground/25 transition-[width,background-color] duration-300 group-hover:bg-foreground/50 group-aria-[current=true]:w-6 group-aria-[current=true]:bg-foreground"
              />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous photo"
            disabled={active === 0}
            onClick={() => show(active - 1)}
            className={arrowButton}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next photo"
            disabled={active === photos.length - 1}
            onClick={() => show(active + 1)}
            className={arrowButton}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </figure>
  )
}

/** A toolkit group's tools as small badges. */
function ToolBadges({ items }: { items: readonly string[] }) {
  return (
    <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
      {items.map((item) => (
        <li key={item}>
          <Badge variant="secondary" className="h-8 rounded-md px-2.5 text-[14px] font-normal text-foreground">
            {item}
          </Badge>
        </li>
      ))}
    </ul>
  )
}

/**
 * One achievement card; the whole card opens its evidence. The arrow is always there so touch screens can tell it is a
 * link; with a mouse the card lifts, its border takes the accent colour and the arrow moves toward where it leads.
 */
function AchievementCard({ icon: Icon, value, label, detail, to }: (typeof achievements)[number]) {
  const external = !to.startsWith('/')
  const Arrow = external ? ArrowUpRight : ArrowRight
  const className =
    'group relative flex h-full flex-col gap-1 rounded-xl border border-foreground/10 bg-surface p-[clamp(18px,2vw,24px)] text-foreground no-underline shadow-[0_0_0_0_transparent] transition-[translate,border-color,box-shadow,background-color] duration-200 ease-out hover:border-primary/60 hover:bg-surface-hover/40 hover:shadow-[0_18px_40px_-24px_var(--color-shadow)] focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-safe:hover:-translate-y-1'
  const body = (
    <>
      <span className="mb-3 flex items-start justify-between gap-3">
        <span className="grid size-10 place-items-center rounded-lg bg-surface-hover text-primary transition-colors duration-200 group-hover:bg-primary-fill group-hover:text-primary-foreground">
          <Icon size={20} aria-hidden="true" />
        </span>
        <span className="grid size-8 place-items-center rounded-full border border-foreground/15 text-muted-foreground transition-[color,border-color,translate] duration-200 group-hover:border-primary group-hover:text-primary motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5">
          <Arrow size={16} aria-hidden="true" />
        </span>
      </span>
      <span className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)] leading-none font-semibold tracking-[-0.03em] tabular-nums transition-colors duration-200 group-hover:text-primary">
        {value}
      </span>
      <span className="mt-2 text-[17px] font-semibold tracking-[-0.01em]">{label}</span>
      <span className="text-[15px] leading-normal text-muted-foreground group-hover:text-text-body">{detail}</span>
    </>
  )
  return !external ? (
    <Link to={to} className={className}>
      {body}
    </Link>
  ) : (
    <a href={to} target="_blank" rel="noreferrer" className={className}>
      {body}
      <span className="sr-only"> (opens GitHub)</span>
    </a>
  )
}

/**
 * The About page, in the order a hiring manager reads it: who I am, what I have achieved, how I think, my best pull
 * requests, my toolkit, a little beyond the code, my GitHub activity, and quick answers.
 */
function AboutPage() {
  const [allPullRequests, setAllPullRequests] = useState(false)
  // Section numbers follow the order on the page, so they stay right while "Beyond the code" is hidden.
  const after = beyondTheCode.length ? 1 : 0
  return (
    <>
      <PageHero
        id="about-page-title"
        command="cat about.md"
        size="medium"
        title="When something works, I still want to know why."
        lead={`I'm Shervin, a full-stack developer based in ${site.availability.home} with a curiosity for what happens beneath the interface.`}
        aside={<PortraitCarousel />}
      >
        <div className="mt-5 grid max-w-[64ch] gap-4 text-base leading-[1.65] text-text-body [&_p]:m-0">
          <p>
            I enjoy building applications end to end, understanding the systems that power them, and solving the
            problems that aren’t immediately visible. My work spans frontend development, backend architecture,
            databases, security and automated testing.
          </p>
          <p>
            I’ve led development on a real client project, contributed to open-source software, and built applications
            that have taught me as much about engineering decisions as they have about code.
          </p>
          <p>
            I’m graduating from {site.school} in {site.graduation} and looking to join a team that values thoughtful
            engineering, collaboration and continuous improvement.
          </p>
        </div>
        <div className="mt-7 grid grid-cols-2 gap-3 min-[900px]:flex">
          <Link
            to="/resume"
            className="inline-flex h-14 items-center justify-center rounded-full bg-foreground px-7 text-[16px] font-medium text-background no-underline transition-colors hover:bg-primary-fill hover:text-primary-foreground min-[900px]:h-12"
          >
            Resume
          </Link>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-14 items-center justify-center gap-1.5 rounded-full border border-foreground/25 px-7 text-[16px] text-foreground no-underline transition-colors hover:border-foreground min-[900px]:h-12"
          >
            GitHub <ArrowUpRight size={16} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </PageHero>

      <section className="section-wrap" id="engineering" aria-labelledby="engineering-title">
        <SectionHeading
          id="engineering-title"
          number="01"
          title="Engineering in practice"
          aside="Selected achievements, each linked to the work behind it."
        />
        <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 min-[560px]:grid-cols-2 min-[1100px]:grid-cols-4">
          {achievements.map((achievement, index) => (
            <Reveal key={achievement.label} delay={(index % 4) * 0.06}>
              <li>
                <AchievementCard {...achievement} />
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="section-wrap pt-[clamp(88px,10vw,144px)]" id="how-i-think" aria-labelledby="think-title">
        <SectionHeading id="think-title" number="02" title="How I think" className="border-b-0 pb-0" />
        <div className="grid grid-cols-1 gap-x-[clamp(28px,3.5vw,56px)] gap-y-[clamp(40px,5vw,64px)] min-[720px]:grid-cols-2 min-[1100px]:grid-cols-3">
          {principles.map(({ icon: Icon, title, text, evidence: proof }, index) => (
            <Reveal key={title} delay={(index % 3) * 0.08}>
              <div className="flex h-full flex-col gap-3 border-t border-foreground/25 pt-5">
                <Icon size={22} aria-hidden="true" className="text-primary" />
                <h3 className="m-0 text-[clamp(1.375rem,1.8vw,1.625rem)] leading-[1.15] tracking-[-0.03em]">{title}</h3>
                <p className="m-0 text-base leading-[1.65] text-text-body">{text}</p>
                <p className="m-0 mt-auto pt-1 font-mono text-[13px] leading-[1.7] text-muted-foreground">
                  Evidence: {proof}.
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-[clamp(40px,5vw,64px)] mb-0 max-w-[78ch] border-t border-foreground/15 pt-6 text-base leading-[1.65] text-text-body">
          I use AI as an engineering tool, not as the author of my work: I set requirements and constraints, keep
          context in repository files, review and correct generated changes, and verify results before release. For the
          workflow, skills, agents, corrections, and benchmark evidence, see{' '}
          <Link
            to="/ai-workflow"
            className="inline-flex min-h-11 items-center font-medium text-foreground underline decoration-foreground/35 decoration-1 underline-offset-4 transition-colors hover:text-primary"
          >
            how I build with AI
          </Link>
          .
        </p>
      </section>

      <section
        className="section-wrap pt-[clamp(88px,10vw,144px)]"
        id="pull-requests"
        aria-labelledby="pull-requests-title"
      >
        <SectionHeading
          id="pull-requests-title"
          number="03"
          title="Selected contributions"
          aside="Open-source and team repositories, so you can see my changes next to everyone else’s."
          className="mb-0"
        />
        <ul className="m-0 list-none p-0">
          {pullRequests.map(({ repo, number, href, title, detail }, index) => (
            <li
              key={href}
              hidden={!allPullRequests && index >= featuredPullRequests}
              className="grid grid-cols-1 gap-x-[clamp(24px,4vw,56px)] gap-y-1.5 border-b border-foreground/15 py-5 min-[760px]:grid-cols-[10rem_minmax(0,1fr)]"
            >
              <span className="pt-[3px] font-mono text-[13px] text-muted-foreground">
                {repo} #{number}
              </span>
              <div className="min-w-0">
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-baseline gap-1.5 font-display text-[1.125rem] leading-snug font-semibold tracking-[-0.02em] text-foreground no-underline hover:text-primary hover:underline hover:underline-offset-4"
                >
                  {title}
                  <ArrowUpRight size={15} aria-hidden="true" className="flex-none translate-y-[2px]" />
                  <span className="sr-only"> (opens GitHub)</span>
                </a>
                <p className="mt-1.5 mb-0 max-w-[80ch] text-[15px] leading-[1.6] text-text-body">{detail}</p>
              </div>
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-expanded={allPullRequests}
          onClick={() => setAllPullRequests((all) => !all)}
          className="mt-6 h-14 w-full cursor-pointer rounded-full border border-foreground/25 bg-transparent px-7 text-[16px] text-foreground transition-colors hover:border-foreground active:bg-surface-hover min-[720px]:h-12 min-[720px]:w-auto"
        >
          {allPullRequests ? 'Show fewer pull requests' : `Show all ${pullRequests.length} pull requests`}
        </button>
      </section>

      <section className="section-wrap pt-[clamp(88px,10vw,144px)]" id="tools" aria-labelledby="tools-title">
        <SectionHeading
          id="tools-title"
          number="04"
          title="Technical toolkit"
          aside="Every tool here is used in a project or a public repository."
        />
        <div className="grid gap-4">
          {/* The core stack leads on its own dark card, so it reads as the answer to "what do you work in?". */}
          <Reveal>
            <Card
              data-theme="dark"
              className="gap-5 border-transparent bg-[var(--ink-panel)] py-[clamp(22px,2.6vw,32px)] text-foreground shadow-[0_24px_48px_-32px_var(--color-shadow)]"
            >
              <CardHeader className="flex flex-wrap items-start gap-4 px-[clamp(20px,2.6vw,32px)]">
                <span className="grid size-11 flex-none place-items-center rounded-lg bg-primary-fill text-primary-foreground">
                  <Layers size={20} aria-hidden="true" />
                </span>
                <div className="grid min-w-0 gap-1">
                  <CardTitle>
                    <h3 className="m-0 text-[clamp(1.25rem,1.8vw,1.5rem)] tracking-[-0.025em]">{toolkit.core.title}</h3>
                  </CardTitle>
                  <CardDescription className="text-[15px] text-muted-foreground">
                    {toolkit.core.summary}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="px-[clamp(20px,2.6vw,32px)]">
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                  {toolkit.core.items.map((tool) => (
                    <li key={tool}>
                      <Badge
                        variant="outline"
                        className="h-10 rounded-lg border-foreground/20 bg-foreground/[0.06] px-4 text-[15px] font-medium"
                      >
                        {tool}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </Reveal>
          <div className="grid gap-4 min-[900px]:grid-cols-3">
            {toolkit.groups.map((group, index) => {
              const { id, title, summary, items } = group
              const ai = 'ai' in group ? group.ai : undefined
              const Icon = groupIcons[id]
              return (
                <Reveal key={id} delay={index * 0.06}>
                  <Card className="h-full gap-4 border-foreground/10 bg-surface py-[clamp(20px,2.2vw,26px)] shadow-none">
                    <CardHeader className="flex items-start gap-3 px-[clamp(20px,2.2vw,26px)]">
                      <span className="grid size-10 flex-none place-items-center rounded-lg bg-surface-hover text-primary">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <div className="grid min-w-0 gap-1">
                        <CardTitle>
                          <h3 className="m-0 text-[18px] tracking-[-0.02em]">{title}</h3>
                        </CardTitle>
                        <CardDescription className="text-[14px] leading-snug">{summary}</CardDescription>
                      </div>
                    </CardHeader>
                    <Separator className="bg-foreground/10" />
                    <CardContent className="grid gap-4 px-[clamp(20px,2.2vw,26px)]">
                      <ToolBadges items={items} />
                      {ai && (
                        <div className="grid gap-2">
                          <h4 className="m-0 flex items-center gap-1.5 font-mono text-[13px] font-normal tracking-wide text-muted-foreground uppercase">
                            <Sparkles size={13} aria-hidden="true" className="text-primary" /> AI & tooling
                          </h4>
                          <ToolBadges items={ai} />
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {beyondTheCode.length > 0 && (
        <section className="section-wrap pt-[clamp(88px,10vw,144px)]" id="beyond" aria-labelledby="beyond-title">
          <SectionHeading id="beyond-title" number="05" title="Beyond the code" />
          <div className="grid max-w-[68ch] gap-4 text-[clamp(1.0625rem,1.4vw,1.25rem)] leading-[1.6] text-text-body">
            {beyondTheCode.map((paragraph) => (
              <p key={paragraph} className="m-0">
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      )}

      <section className="section-wrap pt-[clamp(88px,10vw,144px)]" id="github" aria-labelledby="github-title">
        <SectionHeading
          id="github-title"
          number={pad(5 + after)}
          title="GitHub activity"
          aside="Every public commit from the last year, live from GitHub."
        />
        <GitHubActivity />
      </section>

      <section
        className="section-wrap py-[clamp(88px,10vw,144px)] max-[719px]:pt-16 max-[719px]:pb-14"
        id="quick-answers"
        aria-labelledby="quick-answers-title"
      >
        <div className="flex flex-wrap items-start gap-x-[clamp(40px,6vw,96px)] gap-y-8 max-[719px]:gap-y-4">
          <div className="flex flex-[4_1_260px] flex-col gap-5 max-[719px]:gap-2">
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-[13px] text-muted-foreground max-[719px]:hidden">{pad(6 + after)}</span>
              <h2
                id="quick-answers-title"
                className="m-0 text-[clamp(2rem,3.8vw,3.25rem)] leading-none tracking-[-0.04em]"
              >
                Quick answers
              </h2>
            </div>
            <div className="flex items-end justify-between gap-4">
              <p className="m-0 max-w-[36ch] text-base leading-[1.55] text-muted-foreground">
                What a hiring manager usually asks first.
              </p>
              <span className="flex-none font-mono text-[13px] text-muted-foreground min-[720px]:hidden">
                {quickAnswerCount} questions
              </span>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-1 text-[15px] max-[719px]:hidden">
              <Link
                to="/resume"
                className="inline-flex min-h-11 items-center text-foreground underline underline-offset-4 hover:text-primary"
              >
                Read my resume&nbsp;<span aria-hidden="true">→</span>
              </Link>
              <Link
                to="/how-its-built"
                className="inline-flex min-h-11 items-center text-foreground underline underline-offset-4 hover:text-primary"
              >
                How this site is built&nbsp;<span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <div className="min-w-0 flex-[8_1_420px]">
            <QuickAnswers />
          </div>
        </div>
        <Link to="/how-its-built" className={cn(foldRow, 'mt-10 border-t')}>
          How this site is built
          <ArrowRight size={20} aria-hidden="true" className="flex-none" />
        </Link>
      </section>
    </>
  )
}

export default AboutPage
