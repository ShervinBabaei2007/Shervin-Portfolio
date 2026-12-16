import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import Reveal from '@/components/shared/Reveal'
import { notes } from '@/data/notes'
import { findProject } from '@/data/projects'

// The card keeps the summary's setup and leaves the payoff ("Here is why...") for the writeup itself.
const teaser = (summary: string) => {
  const sentences = summary.match(/[^.!?]+[.!?]+/g) ?? [summary]
  const end = sentences.findIndex((sentence, index) => index > 0 && /^\s*(Here|The cause)/.test(sentence))
  return (end === -1 ? sentences : sentences.slice(0, end)).join('').trim()
}

// The two strongest writeups: a verified race-condition fix and the flagship Traceback AI story.
const featuredSlugs = ['skillmatch-attend-race-condition', 'engineering-with-ai-beyond-code-generation']

const rows = featuredSlugs.map((slug) => {
  const note = notes.find((item) => item.slug === slug)!
  return {
    key: note.slug,
    to: `/writeups/${note.slug}`,
    label: findProject(note.project)?.name ?? 'Writeup',
    title: note.title,
    text: teaser(note.summary),
    minutes: `${note.minutes} min`,
  }
})

const allLink =
  'inline-flex min-h-11 items-center gap-1.5 font-mono text-control font-medium text-primary underline decoration-primary/50 decoration-1 underline-offset-4 transition-colors hover:text-foreground hover:decoration-current active:text-foreground'

/** Writing: two featured writeups as large bordered cards, under a single rule and heading. */
function WriteupsSection() {
  return (
    <div className="pt-[clamp(56px,7vw,96px)]">
      <section
        className="section-wrap border-t border-foreground/15 pt-[clamp(28px,3.5vw,44px)]"
        id="writeups"
        aria-labelledby="writeups-title"
      >
        <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
          <div>
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-label text-muted-foreground">02</span>
              <h2
                id="writeups-title"
                className="m-0 text-[clamp(2.75rem,5.2vw,4rem)] leading-[1.02] tracking-[-0.035em]"
              >
                Writing
              </h2>
            </div>
            <p className="mt-4 mb-0 max-w-[52ch] text-[clamp(1.0625rem,1.3vw,1.1875rem)] leading-[1.55] text-text-body">
              What broke, why it happened, and what I changed.
            </p>
          </div>
          <Link to="/writeups" className={allLink}>
            All {notes.length} writeups <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ul className="m-0 mt-[clamp(28px,3.5vw,40px)] grid list-none grid-cols-1 gap-[clamp(16px,2vw,24px)] p-0 min-[760px]:grid-cols-2">
          {rows.map((row, index) => (
            <Reveal key={row.key} delay={index * 0.06}>
              <li className="h-full">
                <Link
                  to={row.to}
                  className="group flex h-full flex-col rounded-xl border border-foreground/15 bg-surface p-[clamp(22px,2.6vw,32px)] text-foreground no-underline transition-colors hover:border-foreground/35 hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring active:border-foreground/35 active:bg-surface-hover motion-safe:active:scale-[0.99]"
                >
                  <span className="flex items-center justify-between gap-3 font-mono text-label">
                    <span className="text-primary">{row.label}</span>
                    <span className="text-muted-foreground">{row.minutes}</span>
                  </span>
                  <span className="mt-5 block font-display text-[clamp(1.5rem,2.4vw,1.9rem)] leading-[1.15] font-semibold tracking-[-0.03em] text-balance transition-colors group-hover:text-primary">
                    {row.title}
                  </span>
                  <span className="mt-3 block text-control leading-[1.55] text-text-body">{row.text}</span>
                  <span className="mt-auto flex justify-end pt-7 text-foreground" aria-hidden="true">
                    <ArrowRight
                      size={22}
                      className="transition-transform motion-safe:group-hover:translate-x-0.5 motion-reduce:transition-none"
                    />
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
