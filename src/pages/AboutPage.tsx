import {
  ArrowRight,
  ArrowUpRight,
  Bug,
  GitBranch,
  GitMerge,
  SearchCode,
  ShieldCheck,
  Trophy,
  Users,
  type LucideIcon,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import QuickAnswers, { quickAnswerCount } from '@/components/about/QuickAnswers'
import SelectedContributions from '@/components/about/SelectedContributions'
import TechnicalToolkit from '@/components/about/TechnicalToolkit'
import PageHero from '@/components/shared/PageHero'
import Reveal from '@/components/shared/Reveal'
import SectionHeading from '@/components/shared/SectionHeading'
import { facts } from '@/data/facts'
import { site } from '@/data/site'
import { portraitSrcSet } from '@/lib/portraits'
import { cn } from '@/lib/utils'

// public/about portrait, 4:5. Widths are the generated files, smallest first.
const portrait = {
  name: 'portrait-sunlit',
  widths: [320, 480, 720, 960, 1080],
  alt: 'Shervin Babaei in an olive long-sleeve shirt beside a lake on a sunny day, with trees and city buildings behind him',
} as const

const tudoRepo = 'https://github.com/Tinabcit/IDSP-3380-Group-6'
const crawleePr = 'https://github.com/apify/crawlee/pull/4163'
const { hackathon, tudo } = facts

// Achievements rather than activity counts: each one names who it was for and opens the evidence.
const achievements: { icon: LucideIcon; value: string; label: string; detail: string; to: string }[] = [
  {
    icon: Users,
    value: 'Six-person team',
    label: 'Client project developer',
    detail: 'Tu-Do for the Tri-Cities Chamber of Commerce',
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
    <Link
      to={to}
      className="text-foreground underline underline-offset-4 transition-colors hover:text-primary active:text-primary"
    >
      {label}
    </Link>
  ) : (
    <a
      href={to}
      target="_blank"
      rel="noreferrer"
      className="text-foreground underline underline-offset-4 transition-colors hover:text-primary active:text-primary"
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

// "Beyond the code": two or three sentences in my own words, one per paragraph. The section stays hidden while empty.
const beyondTheCode: string[] = []

// The last row on a phone: a plain link that reads like the rows of a list.
const foldRow =
  'flex min-h-[72px] w-full cursor-pointer items-center justify-between gap-4 border-0 border-b border-foreground/15 bg-transparent py-4 text-left text-lead text-foreground no-underline transition-colors active:bg-surface-hover min-[720px]:hidden'

/** The single portrait beside the introduction. Stacked under 900px, it leads the page in a wide crop. */
function Portrait() {
  // The figure is at most 400px wide, and the page width minus its gutters on a phone.
  const sizes = '(min-width: 900px) 400px, calc(100vw - 32px)'
  return (
    <figure className="m-0 w-full max-w-[400px] min-w-0 justify-self-center max-[1279px]:order-first max-[899px]:max-w-none min-[1280px]:justify-self-end">
      <picture>
        <source type="image/avif" srcSet={portraitSrcSet(portrait.name, portrait.widths, 'avif')} sizes={sizes} />
        <source type="image/webp" srcSet={portraitSrcSet(portrait.name, portrait.widths, 'webp')} sizes={sizes} />
        <img
          src={`/about/${portrait.name}-480.jpg`}
          srcSet={portraitSrcSet(portrait.name, portrait.widths, 'jpg')}
          sizes={sizes}
          width={480}
          height={600}
          alt={portrait.alt}
          fetchPriority="high"
          decoding="async"
          draggable={false}
          className="block aspect-[4/5] w-full rounded-lg bg-surface-hover object-cover select-none max-[899px]:aspect-[16/10] max-[899px]:max-h-[240px] max-[899px]:rounded-2xl max-[899px]:object-[50%_22%]"
        />
      </picture>
    </figure>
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
    'group relative flex h-full flex-col gap-1 rounded-xl border border-foreground/10 bg-surface p-[clamp(18px,2vw,24px)] text-foreground no-underline shadow-[0_0_0_0_transparent] transition-[translate,scale,border-color,box-shadow,background-color] hover:border-primary/60 hover:bg-surface-hover/40 hover:shadow-[0_18px_40px_-24px_var(--color-shadow)] focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-safe:hover:-translate-y-1 motion-safe:active:scale-[0.99]'
  const body = (
    <>
      <span className="mb-3 flex items-start justify-between gap-3">
        <span className="grid size-10 place-items-center rounded-lg bg-surface-hover text-primary transition-colors group-hover:bg-primary-fill group-hover:text-primary-foreground">
          <Icon size={20} aria-hidden="true" />
        </span>
        <span className="grid size-8 place-items-center rounded-full border border-foreground/15 text-muted-foreground transition-[color,border-color,translate] group-hover:border-primary group-hover:text-primary motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5">
          <Arrow size={16} aria-hidden="true" />
        </span>
      </span>
      <span className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)] leading-none font-semibold tracking-[-0.03em] tabular-nums transition-colors group-hover:text-primary">
        {value}
      </span>
      <h3 className="m-0 mt-2 text-body font-semibold tracking-[-0.01em] text-foreground">{label}</h3>
      <span className="text-control leading-normal text-muted-foreground group-hover:text-text-body">{detail}</span>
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
 * The About page, in the order a hiring manager reads it: quick answers first, then what I have achieved, my best
 * pull requests, the tools I use, how I think, and a little beyond the code.
 */
function AboutPage() {
  return (
    <>
      <PageHero
        id="about-page-title"
        command="cat about.md"
        size="medium"
        title={
          <>
            When something works, I still want to know <span className="font-semibold text-primary">why.</span>
          </>
        }
        lead={
          <span className="min-[1280px]:block min-[1280px]:max-w-[648.09px] min-[1280px]:text-justify min-[1280px]:text-[1.5rem] min-[1280px]:[text-align-last:justify]">
            I'm Shervin, a full-stack developer based in {site.location}.
          </span>
        }
        aside={<Portrait />}
      >
        <div className="mt-5 grid max-w-[56rem] gap-4 text-base leading-[1.65] text-text-body min-[1280px]:max-w-[648.09px] min-[1280px]:text-justify min-[1280px]:[text-align-last:justify] [&_p]:m-0">
          <p>
            I helped build Tu-Do, a Tri-Cities Chamber sponsorship platform that keeps all payments and promises on one
            calendar. My part was the review step, where staff check each suggested deadline against the sentence it
            came from in the original contract before deciding what goes on the Chamber’s team calendar.
          </p>
          <p>
            I liked working through both sides of that problem: how the app found the date and what staff needed to see
            before trusting it. I also care about giving honest progress updates and leaving code that a teammate can
            pick up and change.
          </p>
        </div>
        <div className="mt-7 grid grid-cols-2 gap-3 min-[900px]:flex">
          <Link
            to="/resume"
            className="inline-flex h-14 items-center justify-center rounded-full bg-foreground px-7 text-control font-medium text-background no-underline transition-colors hover:bg-primary-fill hover:text-primary-foreground active:bg-primary-fill-active active:text-primary-foreground motion-safe:active:scale-[0.98] min-[900px]:h-12"
          >
            Resume
          </Link>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-14 items-center justify-center gap-1.5 rounded-full border border-foreground/25 px-7 text-control text-foreground no-underline transition-colors hover:border-foreground active:border-foreground active:bg-surface-hover motion-safe:active:scale-[0.98] min-[900px]:h-12"
          >
            GitHub <ArrowUpRight size={16} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </PageHero>

      <section
        className="section-wrap py-[clamp(88px,10vw,144px)] max-[719px]:pt-16 max-[719px]:pb-14"
        id="quick-answers"
        aria-labelledby="quick-answers-title"
      >
        <div className="flex flex-wrap items-start gap-x-[clamp(40px,6vw,96px)] gap-y-8 max-[719px]:gap-y-4">
          <div className="flex flex-[4_1_260px] flex-col gap-5 max-[719px]:gap-2">
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-label text-muted-foreground max-[719px]:hidden">01</span>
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
              <span className="flex-none font-mono text-label text-muted-foreground min-[720px]:hidden">
                {quickAnswerCount} questions
              </span>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-1 text-control max-[719px]:hidden">
              <Link
                to="/resume"
                className="inline-flex min-h-11 items-center text-foreground underline underline-offset-4 transition-colors hover:text-primary active:text-primary"
              >
                Read my resume&nbsp;<span aria-hidden="true">→</span>
              </Link>
              <Link
                to="/how-its-built"
                className="inline-flex min-h-11 items-center text-foreground underline underline-offset-4 transition-colors hover:text-primary active:text-primary"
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

      <section className="section-wrap" id="engineering" aria-labelledby="engineering-title">
        <SectionHeading
          id="engineering-title"
          number="02"
          title="Selected achievements"
          aside="Each one links to the work behind it."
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

      <SelectedContributions />

      <TechnicalToolkit />

      <section
        className={cn(
          'section-wrap pt-[clamp(88px,10vw,144px)]',
          beyondTheCode.length === 0 && 'pb-[clamp(88px,10vw,144px)]',
        )}
        id="how-i-think"
        aria-labelledby="think-title"
      >
        <SectionHeading id="think-title" number="05" title="How I think" className="border-b-0 pb-0" />
        <div className="grid grid-cols-1 gap-x-[clamp(28px,3.5vw,56px)] gap-y-[clamp(40px,5vw,64px)] min-[720px]:grid-cols-2 min-[1100px]:grid-cols-3">
          {principles.map(({ icon: Icon, title, text, evidence: proof }, index) => (
            <Reveal key={title} delay={(index % 3) * 0.08}>
              <div className="flex h-full flex-col gap-3 border-t border-foreground/25 pt-5">
                <Icon size={22} aria-hidden="true" className="text-primary" />
                <h3 className="m-0 text-[clamp(1.375rem,1.8vw,1.625rem)] leading-[1.15] tracking-[-0.03em]">{title}</h3>
                <p className="m-0 text-base leading-[1.65] text-text-body">{text}</p>
                <p className="m-0 mt-auto pt-1 font-mono text-label leading-[1.7] text-muted-foreground">
                  Evidence: {proof}.
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-[clamp(40px,5vw,64px)] mb-0 max-w-[78ch] border-t border-foreground/15 pt-6 text-base leading-[1.65] text-text-body">
          I use AI as an engineering tool, not as the author of my work. On Traceback, that meant writing the
          requirements first, then catching an incomplete audit and a Node 22-only test failure before release. I set
          the constraints, review the changes, and verify the result. For the workflow, skills, agents, corrections, and
          benchmark evidence, see{' '}
          <Link
            to="/ai-workflow"
            className="inline-flex min-h-11 items-center font-medium text-foreground underline decoration-foreground/35 decoration-1 underline-offset-4 transition-colors hover:text-primary active:text-primary"
          >
            how I build with AI
          </Link>
          .
        </p>
      </section>

      {beyondTheCode.length > 0 && (
        <section className="section-wrap py-[clamp(88px,10vw,144px)]" id="beyond" aria-labelledby="beyond-title">
          <SectionHeading id="beyond-title" number="06" title="Beyond the code" />
          <div className="grid max-w-[68ch] gap-4 text-[clamp(1.0625rem,1.4vw,1.25rem)] leading-[1.6] text-text-body">
            {beyondTheCode.map((paragraph) => (
              <p key={paragraph} className="m-0">
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      )}
    </>
  )
}

export default AboutPage
