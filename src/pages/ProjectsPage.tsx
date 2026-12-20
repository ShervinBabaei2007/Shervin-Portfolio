import { ArrowUpRight, RotateCcw } from 'lucide-react'
import { useState } from 'react'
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

/** Who built it, without repeating the category and date shown on the cover label. */
function byline(project: Project) {
  if (project.category === 'Hackathon') return facts.hackathon.placement
  return /^solo/i.test(project.role) ? 'Solo' : /^course/i.test(project.role) ? 'Course project' : 'Team'
}

/** A grid of project cards, each in the same order: cover, name, role and date, summary, tools, links. */
function ProjectGrid({ items, headingLevel }: { items: Project[]; headingLevel?: 'h2' | 'h3' }) {
  return (
    <ul className="m-0 mt-6 grid list-none grid-cols-1 gap-x-[clamp(20px,2.4vw,32px)] gap-y-[clamp(44px,4.5vw,64px)] p-0 min-[760px]:grid-cols-2">
      {items.map((project) => (
        <li key={project.slug} data-project-card className="min-w-0">
          <WorkCard
            project={project}
            index={projects.indexOf(project)}
            headingLevel={headingLevel}
            meta={byline(project)}
          />
        </li>
      ))}
    </ul>
  )
}

/** The Projects page: filterable cards, all with the same picture-first layout. */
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
        lead={
          <span className="min-[1280px]:block min-[1280px]:max-w-[795px] min-[1280px]:text-justify min-[1280px]:text-[1.5rem] min-[1280px]:[text-wrap:wrap] min-[1280px]:[text-align-last:justify]">
            Fifteen projects I built alone or with a team, from a client sponsorship tracker to a VS Code extension.
            Each has a case study and a source link.
          </span>
        }
      />
      <section className="section-wrap pb-[clamp(88px,10vw,144px)]" aria-label="All projects">
        <div className="flex flex-col gap-4 border-y border-foreground/15 py-4">
          <div className="flex flex-col gap-2.5 min-[720px]:flex-row min-[720px]:flex-wrap min-[720px]:items-center min-[720px]:gap-x-3 min-[720px]:gap-y-2">
            <span className="font-mono text-label text-muted-foreground">Filter</span>
            <div
              role="group"
              aria-label="Filter projects"
              className="-mx-[var(--gutter)] scrollbar-none flex gap-2 overflow-x-auto px-[var(--gutter)] py-1 min-[720px]:mx-0 min-[720px]:flex-wrap min-[720px]:overflow-visible min-[720px]:px-0 min-[720px]:py-0"
            >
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
                      'inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-4 text-control transition-colors active:opacity-75',
                      pressed
                        ? 'border-foreground bg-foreground font-medium text-background'
                        : 'border-foreground/25 bg-transparent text-foreground hover:border-foreground',
                    )}
                  >
                    {label}{' '}
                    <span
                      className={cn(
                        'font-mono text-label tabular-nums',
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
                className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 self-start rounded-full px-3 text-control text-foreground underline decoration-1 underline-offset-4 transition-colors hover:text-primary active:text-primary"
              >
                <RotateCcw size={14} aria-hidden="true" /> Reset
              </button>
            )}
          </div>
          {/* Always announced to screen readers; shown on screen only while a filter is active. */}
          <p
            className={cn('m-0 text-control text-text-body', !filterLabel && 'sr-only')}
            role="status"
            aria-live="polite"
          >
            {filterLabel
              ? `Showing ${total} of ${projects.length} projects in ${filterLabel}.`
              : `Showing all ${projects.length} projects.`}
          </p>
        </div>

        {flagships.length > 0 && (
          <section aria-label="Featured projects" className="mt-[clamp(24px,3vw,36px)]">
            <ProjectGrid items={flagships} headingLevel="h2" />
          </section>
        )}

        {more.length > 0 && (
          <section aria-labelledby="more-projects-title" className="mt-[clamp(56px,7vw,88px)]">
            <h2
              id="more-projects-title"
              className="m-0 font-mono text-label font-normal tracking-normal text-muted-foreground"
            >
              More projects · {more.length}
            </h2>
            <ProjectGrid items={more} />
          </section>
        )}

        {earlier.length > 0 && (
          <section aria-labelledby="earlier-projects-title" className="mt-[clamp(56px,7vw,88px)]">
            <h2
              id="earlier-projects-title"
              className="m-0 font-mono text-label font-normal tracking-normal text-muted-foreground"
            >
              Earlier projects · {earlier.length}
            </h2>
            <p className="mt-2 mb-0 text-control text-text-body">Course and practice projects, kept for the record.</p>
            <ProjectGrid items={earlier} />
          </section>
        )}

        {total === 0 && (
          <p className="mt-10 mb-0 text-base text-text-body">
            No projects match this filter yet.{' '}
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="min-h-11 cursor-pointer text-foreground underline underline-offset-4 transition-colors hover:text-primary active:text-primary"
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
