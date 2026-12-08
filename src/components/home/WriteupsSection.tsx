import { Link } from 'react-router'
import Reveal from '@/components/shared/Reveal'
import SectionHeading from '@/components/shared/SectionHeading'
import ReadTag from '@/components/shared/ReadTag'
import { notes } from '@/data/notes'
import { findProject } from '@/data/projects'

// The card keeps the summary's setup and leaves the payoff ("Here is why...") for the writeup itself.
const teaser = (summary: string) => {
  const sentences = summary.match(/[^.!?]+[.!?]+/g) ?? [summary]
  const end = sentences.findIndex((sentence, index) => index > 0 && /^\s*(Here|The cause)/.test(sentence))
  return (end === -1 ? sentences : sentences.slice(0, end)).join('').trim()
}

type Row = { key: string; to: string; label: string; title: string; text: string; action: string; slug?: string }

// Two writeups from different projects (a race condition and a concurrency bug), then the interactive lab.
const rows: Row[] = [
  ...['skillmatch-attend-race-condition', 'one-blocking-call-froze-my-bot'].flatMap((slug) =>
    notes
      .filter((note) => note.slug === slug)
      .map((note) => ({
        key: note.slug,
        to: `/writeups/${note.slug}`,
        label: findProject(note.project)?.name ?? 'Writeup',
        title: note.title,
        text: teaser(note.summary),
        action: `${note.minutes} min`,
        slug: note.slug,
      })),
  ),
  {
    key: 'lab',
    to: '/lab',
    label: 'ThinkBoard · interactive',
    title: 'Can one visitor use up everyone’s requests?',
    text: 'I gave every visitor the same rate-limit key. Try the two-visitor demo to see what happened, and how the fix behaves.',
    action: 'Try it',
  },
]

const allLink =
  'inline-flex min-h-11 items-center gap-1.5 font-mono text-[13px] text-primary underline decoration-1 underline-offset-4 transition-colors hover:text-foreground'

/** Two writeups and the lab as rows on a tinted band, so the section stands apart from the work above it. */
function WriteupsSection() {
  return (
    <div className="mt-[clamp(88px,10vw,144px)] bg-surface-hover py-[clamp(56px,7vw,96px)]">
      <section className="section-wrap" id="writeups" aria-labelledby="writeups-title">
        <SectionHeading
          id="writeups-title"
          number="02"
          title="Writeups"
          className="mb-4 border-b-0 pb-0"
          aside={
            <Link to="/writeups" className={allLink}>
              All {notes.length} writeups <span aria-hidden="true">→</span>
            </Link>
          }
        />
        <p className="m-0 max-w-[62ch] text-[17px] leading-[1.6] text-text-body">
          Each starts from real code in one of my projects, explains what it actually does, and ends with what I would
          change.
        </p>
        <ul className="m-0 mt-[clamp(28px,3.5vw,40px)] list-none border-b border-foreground/15 p-0">
          {rows.map((row, index) => (
            <Reveal key={row.key} delay={index * 0.06}>
              <li className="border-t border-foreground/15">
                {/* The whole row is the link, so it is one easy target. */}
                <Link
                  to={row.to}
                  className="group grid grid-cols-1 gap-x-[clamp(24px,4vw,56px)] gap-y-2 py-[clamp(20px,2.4vw,28px)] text-foreground no-underline hover:text-foreground min-[760px]:grid-cols-[12rem_minmax(0,1fr)_auto]"
                >
                  <span className="flex items-center gap-3 pt-[5px] font-mono text-[13px] text-muted-foreground min-[760px]:items-start">
                    {row.label}
                    {row.slug && <ReadTag slug={row.slug} />}
                  </span>
                  <span className="flex min-w-0 flex-col gap-1.5">
                    <span className="font-display text-[clamp(1.3125rem,2vw,1.625rem)] leading-[1.2] font-semibold tracking-[-0.025em] text-balance transition-colors group-hover:text-primary">
                      {row.title}
                    </span>
                    <span className="text-[15px] leading-normal text-text-body">{row.text}</span>
                  </span>
                  <span className="pt-[5px] font-mono text-[13px] whitespace-nowrap text-primary">
                    {row.action}{' '}
                    <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </span>
                </Link>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default WriteupsSection
