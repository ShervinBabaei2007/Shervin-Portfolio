import { Menu } from '@base-ui/react/menu'
import { ArrowDownWideNarrow, Check, ChevronDown } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import PageHero from '@/components/shared/PageHero'
import Reveal from '@/components/shared/Reveal'
import ReadTag from '@/components/shared/ReadTag'
import { formatDay, formatMonth, notes, type Note, type NoteSubject } from '@/data/notes'
import { findProject } from '@/data/projects'
import { featuredAccent, subjectDot } from '@/lib/accents'
import { cn } from '@/lib/utils'

type SortId = 'newest' | 'oldest' | 'longest' | 'shortest'

const sortDefs: { id: SortId; label: string; short: string; status: string }[] = [
  { id: 'newest', label: 'Newest first', short: 'Newest', status: 'newest first' },
  { id: 'oldest', label: 'Oldest first', short: 'Oldest', status: 'oldest first' },
  { id: 'longest', label: 'Longest read', short: 'Longest read', status: 'longest read first' },
  { id: 'shortest', label: 'Shortest read', short: 'Shortest read', status: 'shortest read first' },
]

/** Keeps only a sort value the page knows; anything else shows the default order. */
const readSort = (value: string | null): SortId =>
  sortDefs.some((item) => item.id === value) ? (value as SortId) : 'newest'

/** Returns a new list in the chosen order, leaving the default newest-first list as it is. */
function sortNotes(list: Note[], sort: SortId): Note[] {
  if (sort === 'oldest') return [...list].sort((a, b) => a.date.localeCompare(b.date))
  if (sort === 'longest') return [...list].sort((a, b) => b.minutes - a.minutes)
  if (sort === 'shortest') return [...list].sort((a, b) => a.minutes - b.minutes)
  return list
}

// The project's display name, or the slug itself if no project matches.
const projectName = (slug: string) => findProject(slug)?.name ?? slug

// Subjects in a fixed reading order, with counts computed from the notes.
const subjectOrder: NoteSubject[] = ['Backend', 'Frontend', 'AI', 'Testing', 'Infrastructure']
const subjects = subjectOrder
  .map((subject) => ({ subject, count: notes.filter((note) => note.subjects.includes(subject)).length }))
  .filter((item) => item.count > 0)
const projectCount = new Set(notes.map((note) => note.project)).size

/** Splits a newest-first list into month groups, keeping the order. */
function byMonth(list: Note[]) {
  const groups: { month: string; notes: Note[] }[] = []
  for (const note of list) {
    const month = formatMonth(note.date)
    const last = groups[groups.length - 1]
    if (last?.month === month) last.notes.push(note)
    else groups.push({ month, notes: [note] })
  }
  return groups
}

const plural = (count: number) => `${count} ${count === 1 ? 'writeup' : 'writeups'}`

// A concise card preview: the first sentence of the summary.
const preview = (summary: string) => summary.match(/[^.!?]+[.!?]+/)?.[0]?.trim() ?? summary

const subjectButton = (active: boolean) =>
  cn(
    'inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 border-b-2 bg-transparent px-1 text-control transition-colors active:opacity-75',
    active
      ? 'border-foreground font-medium text-foreground'
      : 'border-transparent text-muted-foreground hover:text-foreground',
  )

function WriteupCard({ note }: { note: Note }) {
  return (
    <Link
      to={`/writeups/${note.slug}`}
      className="flex h-full flex-col justify-between gap-10 rounded-md bg-surface-hover p-[clamp(22px,2.2vw,28px)] text-foreground no-underline transition-[box-shadow,translate,scale] hover:text-foreground hover:shadow-[0_18px_40px_-24px_var(--color-shadow)] motion-safe:hover:-translate-y-1 motion-safe:active:scale-[0.99]"
    >
      <span className="flex flex-col gap-3.5">
        <span className="flex justify-between gap-3 font-mono text-label text-muted-foreground">
          <span>{projectName(note.project)}</span>
          <span className="flex gap-3">
            <ReadTag slug={note.slug} />
            {note.featured && <span className={featuredAccent}>Featured</span>}
          </span>
        </span>
        <h3 className="m-0 font-display text-card-title font-semibold tracking-[-0.025em] text-balance text-foreground">
          {note.title}
        </h3>
        <span className="text-control leading-normal text-text-body">{preview(note.summary)}</span>
        <span className="flex flex-wrap gap-x-2 font-mono text-label text-muted-foreground">
          {note.subjects.map((subject) => (
            <span key={subject} className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className={cn('size-1.5 flex-none rounded-full', subjectDot(subject))} />
              {subject}
            </span>
          ))}
        </span>
      </span>
      <span className="flex justify-between gap-3 font-mono text-label">
        <time dateTime={note.date} className="text-muted-foreground">
          {formatDay(note.date)}
        </time>
        <span className="text-primary">
          Read · {note.minutes} min <span aria-hidden="true">→</span>
        </span>
      </span>
    </Link>
  )
}

/** The Writing page: every writeup as a card, filterable by subject and sortable by date or read time. */
function WriteupsIndexPage() {
  // Read after mount, so the prerendered page (the full list) and the first render in the browser are the same.
  const [searchParams, setSearchParams] = useSearchParams()
  const [subject, setSubject] = useState<NoteSubject | null>(null)
  const [sort, setSort] = useState<SortId>('newest')
  useEffect(() => {
    const value = searchParams.get('subject')
    setSubject(subjectOrder.includes(value as NoteSubject) ? (value as NoteSubject) : null)
    setSort(readSort(searchParams.get('sort')))
  }, [searchParams])

  const apply = (nextSubject: NoteSubject | null, nextSort: SortId) => {
    setSubject(nextSubject)
    setSort(nextSort)
    const params: Record<string, string> = {}
    if (nextSubject) params.subject = nextSubject
    if (nextSort !== 'newest') params.sort = nextSort
    setSearchParams(params, { replace: true })
  }

  const activeSort = sortDefs.find((item) => item.id === sort) ?? sortDefs[0]
  const filtered = subject ? notes.filter((note) => note.subjects.includes(subject)) : notes
  const shown = sortNotes(filtered, sort)
  // Month headings only make sense in date order; read-time sorts show one plain list.
  const groups =
    sort === 'longest' || sort === 'shortest'
      ? [{ month: sort === 'longest' ? 'Longest read first' : 'Shortest read first', notes: shown }]
      : byMonth(shown)

  return (
    <>
      <PageHero
        id="writeups-index-title"
        command="ls ./writeups"
        title="Writing"
        lead={
          <span className="min-[1280px]:block min-[1280px]:max-w-[692px] min-[1280px]:text-justify min-[1280px]:text-[1.5rem] min-[1280px]:[text-align-last:justify]">
            Each writeup starts with a bug, a surprising result, or a decision from one of my projects. I also explain
            what happened, what I changed, and how I checked it, with clear steps and evidence.
          </span>
        }
        aside={
          <dl
            aria-label="Totals"
            className="m-0 flex flex-wrap gap-x-[clamp(28px,4vw,56px)] gap-y-4 self-end min-[900px]:justify-self-end"
          >
            {(
              [
                [notes.length, notes.length === 1 ? 'writeup' : 'writeups'],
                [projectCount, 'projects'],
              ] as const
            ).map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse gap-1">
                <dt className="font-mono text-label text-muted-foreground">{label}</dt>
                <dd className="m-0 font-display text-[clamp(2.25rem,4vw,3rem)] leading-none font-semibold tracking-[-0.04em] tabular-nums">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        }
      />
      <section className="section-wrap pb-[clamp(88px,10vw,144px)]" aria-label="All writeups">
        <div className="flex flex-col gap-3 border-y border-foreground/15 py-2 min-[700px]:flex-row min-[700px]:items-center min-[700px]:justify-between min-[700px]:gap-4 min-[700px]:py-1">
          <div
            role="group"
            aria-label="Filter by subject"
            className="-mx-[var(--gutter)] scrollbar-none flex items-center gap-x-5 gap-y-0 overflow-x-auto px-[var(--gutter)] py-1 min-[700px]:mx-0 min-[700px]:flex-wrap min-[700px]:px-0 min-[700px]:py-0"
          >
            <span className="font-mono text-label text-muted-foreground">Subject</span>
            <button
              type="button"
              aria-pressed={subject === null}
              onClick={() => apply(null, sort)}
              className={subjectButton(subject === null)}
            >
              All{' '}
              <span className="font-mono text-label font-normal text-muted-foreground tabular-nums">
                {notes.length}
              </span>
            </button>
            {subjects.map(({ subject: name, count }) => (
              <button
                key={name}
                type="button"
                aria-pressed={subject === name}
                onClick={() => apply(name, sort)}
                className={subjectButton(subject === name)}
              >
                <span aria-hidden="true" className={cn('size-1.5 flex-none rounded-full', subjectDot(name))} />
                {name}{' '}
                <span className="font-mono text-label font-normal text-muted-foreground tabular-nums">{count}</span>
              </button>
            ))}
          </div>
          <Menu.Root>
            <Menu.Trigger
              className={cn(
                'inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 self-start rounded-full border px-4 text-control text-foreground transition-colors hover:border-foreground active:opacity-75 data-[popup-open]:border-foreground min-[700px]:self-auto',
                sort === 'newest' ? 'border-foreground/25 bg-transparent' : 'border-foreground bg-surface-hover',
              )}
            >
              <ArrowDownWideNarrow size={14} aria-hidden="true" />
              Sort: {activeSort.short}
              <ChevronDown size={14} aria-hidden="true" />
            </Menu.Trigger>
            <Menu.Portal>
              <Menu.Positioner sideOffset={8} align="end" collisionPadding={12} className="z-50">
                <Menu.Popup
                  aria-label="Sort writeups"
                  className="min-w-[13rem] rounded-xl border border-foreground/15 bg-surface p-1.5 text-foreground shadow-[0_18px_40px_-24px_var(--color-shadow)] outline-none"
                >
                  <Menu.RadioGroup
                    value={sort}
                    onValueChange={(value) => apply(subject, readSort(value as string | null))}
                  >
                    <Menu.Group>
                      <Menu.GroupLabel className="px-2.5 pt-2 pb-1.5 font-mono text-label tracking-[0.04em] text-muted-foreground uppercase">
                        Sort by
                      </Menu.GroupLabel>
                      {sortDefs.map((item) => {
                        const checked = sort === item.id
                        return (
                          <Menu.RadioItem
                            key={item.id}
                            value={item.id}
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
                            {item.label}
                          </Menu.RadioItem>
                        )
                      })}
                    </Menu.Group>
                  </Menu.RadioGroup>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        </div>
        <p
          className="mt-5 mb-0 flex flex-wrap items-center gap-x-4 gap-y-1 text-control text-text-body"
          role="status"
          aria-live="polite"
        >
          Showing {plural(shown.length)}
          {subject ? ` about ${subject}` : ''}, {activeSort.status}.
          {subject && (
            <Link
              to="/writeups"
              className="inline-flex min-h-11 items-center text-foreground underline underline-offset-4 hover:text-primary active:text-primary"
            >
              Show all {notes.length}
            </Link>
          )}
        </p>
        {groups.map((group) => (
          <div key={group.month} className="mt-[clamp(40px,5vw,64px)]">
            <div className="mb-[clamp(20px,2.4vw,28px)] flex items-baseline justify-between gap-4 border-b border-foreground/15 pb-4">
              <h2 className="m-0 text-[clamp(1.625rem,2.6vw,2.25rem)] leading-[1.1] tracking-[-0.03em]">
                {group.month}
              </h2>
              <span className="font-mono text-label text-muted-foreground">{plural(group.notes.length)}</span>
            </div>
            <ul className="m-0 grid list-none grid-cols-1 gap-[clamp(16px,2vw,24px)] p-0 min-[700px]:grid-cols-2 min-[1030px]:grid-cols-3">
              {group.notes.map((note, index) => (
                <Reveal key={note.slug} delay={(index % 3) * 0.06}>
                  <li className="min-w-0">
                    <WriteupCard note={note} />
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </>
  )
}

export default WriteupsIndexPage
