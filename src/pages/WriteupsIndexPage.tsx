import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import PageHero from '@/components/shared/PageHero'
import Reveal from '@/components/shared/Reveal'
import ReadTag from '@/components/shared/ReadTag'
import { formatDay, formatMonth, notes, type Note, type NoteSubject } from '@/data/notes'
import { findProject } from '@/data/projects'
import { cn } from '@/lib/utils'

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
            {note.featured && <span className="text-primary">Featured</span>}
          </span>
        </span>
        <span className="font-display text-card-title font-semibold tracking-[-0.025em] text-balance">
          {note.title}
        </span>
        <span className="text-control leading-normal text-text-body">{preview(note.summary)}</span>
        <span className="flex flex-wrap gap-x-2 font-mono text-label text-muted-foreground">
          {note.subjects.map((subject) => (
            <span key={subject}>{subject}</span>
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

/** The Writing page: every writeup as a card, grouped by month, newest first, filterable by subject. */
function WriteupsIndexPage() {
  // Read after mount, so the prerendered page (the full list) and the first render in the browser are the same.
  const [searchParams, setSearchParams] = useSearchParams()
  const [subject, setSubject] = useState<NoteSubject | null>(null)
  useEffect(() => {
    const value = searchParams.get('subject')
    setSubject(subjectOrder.includes(value as NoteSubject) ? (value as NoteSubject) : null)
  }, [searchParams])

  const choose = (next: NoteSubject | null) => {
    setSubject(next)
    setSearchParams(next ? { subject: next } : {}, { replace: true })
  }

  const shown = subject ? notes.filter((note) => note.subjects.includes(subject)) : notes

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
        <div
          role="group"
          aria-label="Filter by subject"
          className="-mx-[var(--gutter)] scrollbar-none flex items-center gap-x-5 gap-y-0 overflow-x-auto border-y border-foreground/15 px-[var(--gutter)] py-1 min-[700px]:mx-0 min-[700px]:flex-wrap min-[700px]:px-0"
        >
          <span className="font-mono text-label text-muted-foreground">Subject</span>
          <button
            type="button"
            aria-pressed={subject === null}
            onClick={() => choose(null)}
            className={subjectButton(subject === null)}
          >
            All{' '}
            <span className="font-mono text-label font-normal text-muted-foreground tabular-nums">{notes.length}</span>
          </button>
          {subjects.map(({ subject: name, count }) => (
            <button
              key={name}
              type="button"
              aria-pressed={subject === name}
              onClick={() => choose(name)}
              className={subjectButton(subject === name)}
            >
              {name}{' '}
              <span className="font-mono text-label font-normal text-muted-foreground tabular-nums">{count}</span>
            </button>
          ))}
        </div>
        <p
          className="mt-5 mb-0 flex flex-wrap items-center gap-x-4 gap-y-1 text-control text-text-body"
          role="status"
          aria-live="polite"
        >
          Showing {plural(shown.length)}
          {subject ? ` about ${subject}` : ''}.
          {subject && (
            <Link
              to="/writeups"
              className="inline-flex min-h-11 items-center text-foreground underline underline-offset-4 hover:text-primary active:text-primary"
            >
              Show all {notes.length}
            </Link>
          )}
        </p>
        {byMonth(shown).map((group) => (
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
