import { Menu } from '@base-ui/react/menu'
import { ArrowUpRight, Check, ChevronDown, RotateCcw, SlidersHorizontal, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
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
import { filterableStacks, stackFilters } from '@/lib/projectFilters'
import { outlinePill } from '@/lib/surfaces'
import { cn } from '@/lib/utils'

type FilterId = 'all' | 'full-stack' | 'developer-tools' | 'team' | 'course'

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
    match: (project) => project.category === 'AI tools' || project.slug === 'gitscribe',
  },
  {
    id: 'team',
    label: 'Team projects',
    match: (project) => /team|lead/i.test(project.role) || Boolean(project.teamRepo),
  },
  {
    id: 'course',
    label: 'Course projects',
    match: (project) => Boolean(project.earlierLine) || /^course/i.test(project.role),
  },
]

// Keep the menu's order so the same choice always makes the same link.
const orderStacks = (names: string[]) => filterableStacks.filter((name) => names.includes(name))

/** Reads the category and stack filters from the address, keeping only values the page knows. */
function readFilters(params: URLSearchParams) {
  // Old shared links use the former filter name; they still open the course projects.
  const raw = params.get('filter') ?? ''
  const requestedFilter = raw === 'experiments' ? 'course' : raw
  const filter = filterDefs.some((item) => item.id === requestedFilter) ? (requestedFilter as FilterId) : 'all'
  const stacks = orderStacks(params.getAll('stack'))
  return { filter, stacks }
}

/** Turns the active filters into the query string, leaving it empty for the default view. */
function toParams(filter: FilterId, stacks: string[]) {
  const params = new URLSearchParams()
  if (filter !== 'all') params.set('filter', filter)
  for (const stack of stacks) params.append('stack', stack)
  return params
}

const listStacks = (stacks: string[]) =>
  stacks.length <= 1 ? (stacks[0] ?? '') : `${stacks.slice(0, -1).join(', ')} and ${stacks[stacks.length - 1]}`

/** The featured project leads, then the other flagships in the order of projects.ts. */
const flagshipOrder = [featuredProject, ...flagshipProjects.filter((project) => project !== featuredProject)]

/** Who built it, under the project name. */
function byline(project: Project) {
  if (project.category === 'Hackathon') return facts.hackathon.placement
  return /^solo/i.test(project.role) ? 'Solo' : /^course/i.test(project.role) ? 'Course project' : 'Team'
}

/** A grid of project cards, each in the same order: cover, category and date, name, role, summary, tools, links. */
function ProjectGrid({
  items,
  headingLevel,
  compact = false,
}: {
  items: Project[]
  headingLevel?: 'h2' | 'h3'
  compact?: boolean
}) {
  return (
    <ul
      className={cn(
        'm-0 grid list-none grid-cols-1 gap-x-[clamp(20px,2.4vw,32px)] p-0 min-[760px]:grid-cols-2',
        compact ? 'mt-4 gap-y-3' : 'mt-6 gap-y-[clamp(44px,4.5vw,64px)]',
      )}
    >
      {items.map((project) => (
        <li key={project.slug} data-project-card className="min-w-0">
          <WorkCard
            project={project}
            index={projects.indexOf(project)}
            headingLevel={headingLevel}
            meta={byline(project)}
            compact={compact}
          />
        </li>
      ))}
    </ul>
  )
}

/** The Projects page: filterable cards, all with the same picture-first layout. */
function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [filter, setFilter] = useState<FilterId>('all')
  const [stacks, setStacks] = useState<string[]>([])
  // The filters live in the address bar, so a filtered list can be shared and Back from a project keeps it. Read
  // after mount so the first render matches the prerendered full list.
  useEffect(() => {
    const next = readFilters(searchParams)
    setFilter(next.filter)
    setStacks(next.stacks)
  }, [searchParams])

  const active = filterDefs.find((item) => item.id === filter) ?? filterDefs[0]
  const keep = (project: Project) => active.match(project) && stacks.every((stack) => project.mainStack.includes(stack))

  const flagships = flagshipOrder.filter(keep)
  const more = listedProjects.filter(keep)
  const earlier = earlierProjects.filter(keep)
  const total = projects.filter(keep).length
  const filterLabel = active.id === 'all' ? null : active.label.toLowerCase()
  const hasFilters = filter !== 'all' || stacks.length > 0

  // The trigger names the chosen stacks so the active filter stays visible without opening the menu.
  const stackLabel =
    stacks.length === 0
      ? 'Stack'
      : stacks.length === 1
        ? `Stack: ${stacks[0]}`
        : `Stack: ${stacks[0]} +${stacks.length - 1}`

  const apply = (nextFilter: FilterId, nextStacks: string[]) => {
    setFilter(nextFilter)
    setStacks(orderStacks(nextStacks))
    setSearchParams(toParams(nextFilter, orderStacks(nextStacks)), { replace: true })
  }

  const toggleStack = (name: string, checked: boolean) =>
    apply(filter, checked ? [...stacks, name] : stacks.filter((stack) => stack !== name))

  const resetFilters = () => apply('all', [])

  return (
    <>
      <PageHero
        id="projects-title"
        command="ls ./projects"
        title="Projects"
        lead={
          <span className="min-[1280px]:block min-[1280px]:max-w-[795px] min-[1280px]:text-justify min-[1280px]:text-[1.5rem] min-[1280px]:[text-wrap:wrap] min-[1280px]:[text-align-last:justify]">
            Ten projects I built alone or with a team, from a client sponsorship tracker to a VS Code extension. Each
            has a case study and a source link.
          </span>
        }
      />
      <section className="section-wrap pb-[clamp(88px,10vw,144px)]" aria-label="All projects">
        <div className="flex flex-col gap-4 border-y border-foreground/15 py-4">
          <div className="flex flex-col gap-2.5 min-[720px]:flex-row min-[720px]:flex-wrap min-[720px]:items-center min-[720px]:gap-x-3 min-[720px]:gap-y-2">
            <span className="font-mono text-label text-muted-foreground">Filter</span>
            <div className="relative min-w-0">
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
                      onClick={() => apply(id, stacks)}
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
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <Menu.Root>
                <Menu.Trigger
                  className={cn(
                    'inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-4 text-control text-foreground transition-colors hover:border-foreground active:opacity-75 data-[popup-open]:border-foreground',
                    stacks.length > 0 ? 'border-foreground bg-surface-hover' : 'border-foreground/25 bg-transparent',
                  )}
                >
                  <SlidersHorizontal size={14} aria-hidden="true" />
                  {stackLabel}
                  <ChevronDown size={14} aria-hidden="true" />
                </Menu.Trigger>
                <Menu.Portal>
                  <Menu.Positioner sideOffset={8} align="start" collisionPadding={12} className="z-50">
                    <Menu.Popup className="max-h-[var(--available-height)] min-w-[15rem] overflow-y-auto overscroll-contain rounded-xl border border-foreground/15 bg-surface p-1.5 text-foreground shadow-[0_18px_40px_-24px_var(--color-shadow)] outline-none">
                      <Menu.Group>
                        <Menu.GroupLabel className="px-2.5 pt-2 pb-1.5 font-mono text-label tracking-[0.04em] text-muted-foreground uppercase">
                          Tech stack · matches all
                        </Menu.GroupLabel>
                        {stackFilters.map(([name, count]) => {
                          const checked = stacks.includes(name)
                          return (
                            <Menu.CheckboxItem
                              key={name}
                              checked={checked}
                              onCheckedChange={(next) => toggleStack(name, next)}
                              className="flex min-h-10 cursor-pointer items-center gap-2.5 rounded-lg px-2.5 text-control text-foreground outline-none select-none data-[highlighted]:bg-surface-hover"
                            >
                              <span
                                aria-hidden="true"
                                className={cn(
                                  'grid size-4 shrink-0 place-items-center rounded-[4px] border transition-colors',
                                  checked
                                    ? 'border-primary bg-primary text-primary-foreground'
                                    : 'border-foreground/30 text-transparent',
                                )}
                              >
                                <Check size={12} strokeWidth={3} />
                              </span>
                              {name}
                              <span className="ml-auto pl-3 font-mono text-label text-muted-foreground tabular-nums">
                                {count}
                              </span>
                            </Menu.CheckboxItem>
                          )
                        })}
                      </Menu.Group>
                      {stacks.length > 0 && (
                        <>
                          <Menu.Separator className="my-1.5 h-px bg-foreground/10" />
                          <Menu.Item
                            onClick={() => setStacks([])}
                            className="flex min-h-10 cursor-pointer items-center gap-2 rounded-lg px-2.5 text-control text-foreground outline-none data-[highlighted]:bg-surface-hover"
                          >
                            <RotateCcw size={14} aria-hidden="true" /> Clear stack filter
                          </Menu.Item>
                        </>
                      )}
                    </Menu.Popup>
                  </Menu.Positioner>
                </Menu.Portal>
              </Menu.Root>
              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 self-start rounded-full px-3 text-control text-foreground underline decoration-1 underline-offset-4 transition-colors hover:text-primary active:text-primary"
                >
                  <RotateCcw size={14} aria-hidden="true" /> Reset
                </button>
              )}
            </div>
          </div>
          {stacks.length > 0 && (
            <ul className="m-0 flex list-none flex-wrap items-center gap-2 p-0" aria-label="Selected tech stacks">
              {stacks.map((name) => (
                <li key={name}>
                  <button
                    type="button"
                    onClick={() =>
                      apply(
                        filter,
                        stacks.filter((stack) => stack !== name),
                      )
                    }
                    aria-label={`Remove ${name} from the stack filter`}
                    className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-full border border-foreground/25 bg-surface-hover px-3 font-mono text-label text-foreground transition-colors hover:border-foreground active:opacity-75 pointer-coarse:min-h-11"
                  >
                    {name}
                    <X size={12} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
          {/* Always announced to screen readers; shown on screen only while a filter is active. */}
          <p
            className={cn('m-0 text-control text-text-body', !hasFilters && 'sr-only')}
            role="status"
            aria-live="polite"
          >
            {hasFilters
              ? `Showing ${total} of ${projects.length} projects${filterLabel ? ` in ${filterLabel}` : ''}${
                  stacks.length > 0 ? ` using ${listStacks(stacks)}` : ''
                }.`
              : `Showing all ${projects.length} projects.`}
          </p>
        </div>

        {flagships.length > 0 && (
          <section aria-label="Featured projects" className="mt-[clamp(24px,3vw,36px)]">
            <ProjectGrid items={flagships} headingLevel="h2" />
          </section>
        )}

        {more.length > 0 && (
          <section
            aria-labelledby="more-projects-title"
            className={flagships.length > 0 ? 'mt-[clamp(56px,7vw,88px)]' : 'mt-[clamp(24px,3vw,36px)]'}
          >
            <h2
              id="more-projects-title"
              className="m-0 font-mono text-label font-normal tracking-normal text-muted-foreground"
            >
              More projects · {more.length}
            </h2>
            <ProjectGrid items={more} compact />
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
            <ProjectGrid items={earlier} compact />
          </section>
        )}

        {total === 0 && (
          <p className="mt-10 mb-0 text-base text-text-body">
            No projects match these filters yet.{' '}
            <button
              type="button"
              onClick={resetFilters}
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
