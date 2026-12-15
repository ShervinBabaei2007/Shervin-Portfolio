import { ArrowRight, ArrowUpRight, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import PageHero from '@/components/shared/PageHero'
import Reveal from '@/components/shared/Reveal'
import WorkCard from '@/components/shared/WorkCard'
import { facts } from '@/data/facts'
import {
  earlierProjects,
  featuredProject,
  flagshipProjects,
  listedProjects,
  projects,
  type Project,
} from '@/data/projects'
import { site } from '@/data/site'
import { outlinePill } from '@/lib/surfaces'
import { cn } from '@/lib/utils'

type FilterId = 'all' | 'full-stack' | 'developer-tools' | 'team' | 'experiments'

// Filters come from accurate metadata: category, role/teamRepo, and the earlier-project line.
const filterDefs: { id: FilterId; label: string; match: (project: Project) => boolean }[] = [
  { id: 'all', label: 'All', match: () => true },
  {
    id: 'full-stack',
    label: 'Full-stack',
    match: (project) => project.category === 'Full-stack' || project.slug === 'traceback',
  },
  {
    id: 'developer-tools',
    label: 'Developer tools',
    match: (project) =>
      project.category === 'AI tools' || ['gitscribe', 'job-application-tracker'].includes(project.slug),
  },
  {
    id: 'team',
    label: 'Team projects',
    match: (project) => /team|lead/i.test(project.role) || Boolean(project.teamRepo),
  },
  {
    id: 'experiments',
    label: 'Experiments',
    match: (project) => Boolean(project.earlierLine) || /^course/i.test(project.role),
  },
]

// The featured project leads, then the other flagships in the order of projects.ts.
const flagshipOrder = [featuredProject, ...flagshipProjects.filter((project) => project !== featuredProject)]

const rowLink =
  'inline-flex min-h-11 items-center gap-1 text-[15px] text-foreground underline decoration-foreground/35 decoration-1 underline-offset-4 transition-colors hover:text-primary hover:decoration-current'

// "March – April 2026" reads as "Mar – Apr 2026" in a short line.
const shortDate = (date: string) =>
  date.replace(/\b(January|February|March|April|June|July|August|September|October|November|December)\b/g, (month) =>
    month.slice(0, 3),
  )

/** Who built it and when, for example "Solo · Mar – Apr 2026" or "Hackathon · Mar 2026 · Top 6 of 36". */
function byline(project: Project) {
  if (project.category === 'Hackathon') return `Hackathon · ${shortDate(project.date)} · ${facts.hackathon.placement}`
  const who = /^solo/i.test(project.role) ? 'Solo' : /^course/i.test(project.role) ? 'Course project' : 'Team'
  return `${who} · ${shortDate(project.date)}`
}

/** One project in a compact row: its name and byline, what it does and why to look, then the links. */
function ProjectRow({ project, compact = false }: { project: Project; compact?: boolean }) {
  const source = project.github ?? project.teamRepo
  if (compact) {
    return (
      <li
        data-project-card
        className="grid grid-cols-1 items-start gap-x-[clamp(24px,4vw,56px)] gap-y-2 border-t border-foreground/15 py-4 min-[760px]:grid-cols-[minmax(0,17rem)_minmax(0,1fr)_auto]"
      >
        <div>
          <h3 className="m-0 text-[1.125rem] leading-[1.2] tracking-[-0.02em]">{project.name}</h3>
          <p className="mt-1 mb-0 font-mono text-[13px] text-muted-foreground">{byline(project)}</p>
        </div>
        <p className="m-0 self-center text-[15px] leading-normal text-text-body">
          {project.earlierLine ?? project.tagline}
        </p>
        <Link
          to={`/work/${project.slug}`}
          aria-label={`${project.name} case study`}
          className={cn(rowLink, 'self-center')}
        >
          Case study <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </li>
    )
  }
  return (
    <li
      data-project-card
      className="grid grid-cols-1 gap-x-[clamp(24px,4vw,56px)] gap-y-3 border-t border-foreground/15 py-6 min-[900px]:grid-cols-[minmax(0,17rem)_minmax(0,1fr)_auto]"
    >
      <div>
        <h3 className="m-0 text-[1.25rem] leading-[1.2] tracking-[-0.025em]">{project.name}</h3>
        <p className="mt-1.5 mb-0 font-mono text-[13px] text-muted-foreground">{byline(project)}</p>
      </div>
      <div className="flex min-w-0 flex-col gap-2">
        <p className="m-0 text-base leading-normal text-text-body">{project.tagline}</p>
        {project.worthALook && (
          <p className="m-0 text-[15px] leading-normal text-foreground">
            <span className="font-semibold">Worth a look:</span> {project.worthALook}
          </p>
        )}
        <ul
          className="m-0 flex list-none flex-wrap p-0 text-[14px] text-muted-foreground [&>li:not(:last-child)]:after:px-1.5 [&>li:not(:last-child)]:after:content-['·']"
          aria-label={`${project.name} main tools`}
        >
          {project.mainStack.slice(0, 4).map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </div>
      <div className="flex items-start gap-x-5 max-[899px]:-mt-1">
        <Link to={`/work/${project.slug}`} aria-label={`${project.name} case study`} className={rowLink}>
          Case study <ArrowRight size={15} aria-hidden="true" />
        </Link>
        {source && (
          <a
            href={source}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.name} source code on GitHub`}
            className={rowLink}
          >
            Code <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        )}
      </div>
    </li>
  )
}

/** The Projects page: filterable, with a two-column grid of flagships and compact rows for the rest. */
function ProjectsPage() {
  const [filter, setFilter] = useState<FilterId>('all')
  const active = filterDefs.find((item) => item.id === filter) ?? filterDefs[0]
  const keep = (project: Project) => active.match(project)

  const flagships = flagshipOrder.filter(keep)
  const more = listedProjects.filter(keep)
  const earlier = earlierProjects.filter(keep)
  const total = projects.filter(keep).length
  const filterLabel = active.id === 'all' ? null : active.label.toLowerCase()

  return (
    <>
      <PageHero
        id="projects-title"
        command="ls ./projects"
        title="Projects"
        lead="Fifteen projects, from client apps to developer tools, each with the code and the story behind it."
      />
      <section className="section-wrap pb-[clamp(88px,10vw,144px)]" aria-label="All projects">
        <div className="flex flex-col gap-4 border-y border-foreground/15 py-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="font-mono text-[13px] text-muted-foreground">Filter</span>
            <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
              {filterDefs.map(({ id, label, match }) => {
                const count = projects.filter(match).length
                const pressed = filter === id
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={pressed}
                    onClick={() => setFilter(id)}
                    className={cn(
                      'inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border px-4 text-[15px] transition-colors',
                      pressed
                        ? 'border-foreground bg-foreground font-medium text-background'
                        : 'border-foreground/25 bg-transparent text-foreground hover:border-foreground',
                    )}
                  >
                    {label}{' '}
                    <span
                      className={cn(
                        'font-mono text-[13px] tabular-nums',
                        pressed ? 'text-background/80' : 'text-muted-foreground',
                      )}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
            {filter !== 'all' && (
              <button
                type="button"
                onClick={() => setFilter('all')}
                className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-3 text-[15px] text-foreground underline decoration-1 underline-offset-4 hover:text-primary"
              >
                <RotateCcw size={14} aria-hidden="true" /> Reset
              </button>
            )}
          </div>
          <p className="m-0 text-[15px] text-text-body" role="status" aria-live="polite">
            Showing {total} of {projects.length} projects{filterLabel ? ` in ${filterLabel}` : ''}.
          </p>
        </div>

        {flagships.length > 0 && (
          <section
            aria-label="Featured projects"
            className="mt-[clamp(32px,4vw,48px)] border-t border-foreground/15 pt-[clamp(32px,4vw,48px)]"
          >
            <ul className="m-0 grid list-none grid-cols-1 gap-x-[clamp(20px,2.4vw,32px)] gap-y-[clamp(44px,4.5vw,64px)] p-0 min-[760px]:grid-cols-2">
              {flagships.map((project) => (
                <li key={project.slug} data-project-card className="min-w-0">
                  <WorkCard
                    project={project}
                    index={flagshipOrder.indexOf(project)}
                    headingLevel="h2"
                    titleFirst={project.slug === featuredProject.slug}
                  />
                </li>
              ))}
            </ul>
          </section>
        )}

        {more.length > 0 && (
          <section aria-labelledby="more-projects-title" className="mt-[clamp(56px,7vw,88px)]">
            <h2
              id="more-projects-title"
              className="m-0 font-mono text-[13px] font-normal tracking-normal text-muted-foreground"
            >
              More projects · {more.length}
            </h2>
            <ul className="m-0 mt-4 list-none border-b border-foreground/15 p-0">
              {more.map((project) => (
                <ProjectRow key={project.slug} project={project} />
              ))}
            </ul>
          </section>
        )}

        {earlier.length > 0 && (
          <section aria-labelledby="earlier-projects-title" className="mt-[clamp(56px,7vw,88px)]">
            <h2
              id="earlier-projects-title"
              className="m-0 font-mono text-[13px] font-normal tracking-normal text-muted-foreground"
            >
              Earlier projects · {earlier.length}
            </h2>
            <p className="mt-2 mb-0 text-[15px] text-text-body">Course and practice projects, kept for the record.</p>
            <ul className="m-0 mt-5 list-none border-b border-foreground/15 p-0">
              {earlier.map((project) => (
                <ProjectRow key={project.slug} project={project} compact />
              ))}
            </ul>
          </section>
        )}

        {total === 0 && (
          <p className="mt-10 mb-0 text-base text-text-body">
            No projects match this filter yet.{' '}
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="min-h-11 cursor-pointer text-foreground underline underline-offset-4"
            >
              Show all projects
            </button>
          </p>
        )}

        <Reveal>
          <div className="mt-[clamp(56px,7vw,88px)] flex flex-wrap items-center justify-between gap-x-6 gap-y-4 rounded-lg bg-surface-hover px-[clamp(20px,3vw,32px)] py-[clamp(20px,2.6vw,28px)]">
            <p className="m-0 text-base text-text-body">Smaller experiments and older repositories live on GitHub.</p>
            <a href={site.github} target="_blank" rel="noreferrer" className={outlinePill}>
              View more on GitHub <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </section>
    </>
  )
}

export default ProjectsPage
