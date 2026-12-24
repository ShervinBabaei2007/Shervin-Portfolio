import { useState } from 'react'
import { ArrowUpRight, GitPullRequest, Minus, Plus } from 'lucide-react'
import ContributionArt, { type ContributionArtKind } from '@/components/about/ContributionArt'
import SectionHeading from '@/components/shared/SectionHeading'
import { site } from '@/data/site'

const tudoRepo = 'https://github.com/Tinabcit/IDSP-3380-Group-6'
const skillmatchRepo = 'https://github.com/ClaisaZ/IDSP-MarketPlace-FSWD'
const crawleePr = 'https://github.com/apify/crawlee/pull/4163'

type Contribution = {
  repo: string
  number: number
  href: string
  title: string
  detail: string
  art?: ContributionArtKind
}

// My strongest merged pull requests, checked against GitHub: one to an open-source library, then team projects.
const pullRequests: Contribution[] = [
  {
    repo: 'Crawlee',
    number: 4163,
    href: crawleePr,
    title: 'Clarified when a crawler stops',
    detail:
      'I corrected the docs to explain why stop() can leave requests in the queue and how to wait for it to empty.',
    art: 'crawler',
  },
  {
    repo: 'Tu-Do',
    number: 61,
    href: `${tudoRepo}/pull/61`,
    title: 'Resolved seven client issues',
    detail:
      'I moved theme settings to one storage key, preserved existing preferences and added tests for how the app restores them.',
    art: 'theme',
  },
  {
    repo: 'Tu-Do',
    number: 4,
    href: `${tudoRepo}/pull/4`,
    title: 'Added the first 46 unit tests',
    detail:
      'I set up Vitest and shared Claude Code rules to keep the team’s AI tools from reading .env files or pushing to main.',
    art: 'tests',
  },
  {
    repo: 'Tu-Do',
    number: 41,
    href: `${tudoRepo}/pull/41`,
    title: 'Built the task review dialog',
    detail:
      'I connected the upload flow to a review dialog so staff could choose which suggested tasks to save with a contract.',
  },
  {
    repo: 'SkillMatch',
    number: 48,
    href: `${skillmatchRepo}/pull/48`,
    title: 'Connected the workshop form to Express',
    detail:
      'I added the POST route that publishes a workshop and fixed a mismatch between the IDs used by the form and the server.',
  },
  {
    repo: 'SkillMatch',
    number: 70,
    href: `${skillmatchRepo}/pull/70`,
    title: 'Fixed workshop receipt totals',
    detail:
      'I fixed a price calculation that returned NaN and updated the registration route to save attendee details.',
  },
]

// The three illustrated cards lead; the compact cards open with the button under them.
const featured = pullRequests.slice(0, 3)
const more = pullRequests.slice(3)

const cardClass =
  'group flex h-full flex-col overflow-hidden rounded-xl border border-foreground/10 bg-surface text-foreground no-underline shadow-[0_0_0_0_transparent] transition-[translate,scale,border-color,box-shadow] hover:border-primary/60 hover:shadow-[0_18px_40px_-24px_var(--color-shadow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-safe:hover:-translate-y-1 motion-safe:active:scale-[0.99]'

const gridClass = 'm-0 grid list-none grid-cols-1 gap-4 p-0 min-[720px]:grid-cols-2 min-[1040px]:grid-cols-3'

/** One pull request card; the whole card opens the change on GitHub. */
function ContributionCard({ contribution }: { contribution: Contribution }) {
  const { repo, number, href, title, detail, art } = contribution
  return (
    <li data-contribution>
      <a href={href} target="_blank" rel="noreferrer" className={cardClass}>
        {art && <ContributionArt kind={art} />}
        <div className="flex flex-1 flex-col gap-1.5 p-[18px] pt-4">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-label text-primary">
              <GitPullRequest size={13} aria-hidden="true" className="flex-none" />
              {repo} #{number}
            </span>
            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="flex-none text-foreground transition-[color,translate] group-hover:text-primary motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </div>
          <h3 className="m-0 mt-0.5 font-display text-lead leading-[1.25] font-semibold tracking-[-0.02em] text-foreground">
            {title}
          </h3>
          <p className="m-0 text-meta leading-[1.55] text-muted-foreground">{detail}</p>
          <span className="sr-only"> (opens GitHub)</span>
        </div>
      </a>
    </li>
  )
}

/**
 * The About page's selected contributions: three illustrated pull requests first, then the rest as compact cards
 * behind a disclosure.
 */
function SelectedContributions() {
  const [allPullRequests, setAllPullRequests] = useState(false)
  return (
    <section
      className="section-wrap pt-[clamp(88px,10vw,144px)]"
      id="pull-requests"
      aria-labelledby="pull-requests-title"
    >
      <SectionHeading
        id="pull-requests-title"
        number="03"
        title="Selected contributions"
        accentNumber
        divider={false}
        className="mb-8"
        aside={
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-1 text-label font-medium text-foreground transition-colors hover:text-primary active:text-primary"
          >
            <span className="underline decoration-foreground/50 underline-offset-4">View GitHub</span>
            <ArrowUpRight size={14} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        }
      />
      <ul className={gridClass}>
        {featured.map((contribution) => (
          <ContributionCard key={contribution.href} contribution={contribution} />
        ))}
      </ul>
      <button
        type="button"
        aria-expanded={allPullRequests}
        aria-controls="more-contributions"
        onClick={() => setAllPullRequests((open) => !open)}
        className="mt-5 inline-flex min-h-11 w-fit cursor-pointer items-center gap-2 rounded-sm border-0 bg-transparent p-0 text-label font-medium text-foreground transition-colors hover:text-primary active:text-primary"
      >
        <span aria-hidden="true" className="text-primary">
          {allPullRequests ? <Minus size={14} /> : <Plus size={14} />}
        </span>
        {allPullRequests ? 'Show fewer pull requests' : `Show all ${pullRequests.length} pull requests`}
      </button>
      <ul id="more-contributions" hidden={!allPullRequests} className={`${gridClass} mt-4`}>
        {more.map((contribution) => (
          <ContributionCard key={contribution.href} contribution={contribution} />
        ))}
      </ul>
    </section>
  )
}

export default SelectedContributions
