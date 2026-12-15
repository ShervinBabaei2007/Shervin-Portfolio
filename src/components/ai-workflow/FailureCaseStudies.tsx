import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { correctionCases } from '@/data/ai-workflow/case-studies'
import type { CorrectionCase } from '@/data/ai-workflow/types'

const storyFields: { key: keyof CorrectionCase; label: string }[] = [
  { key: 'problem', label: 'The problem' },
  { key: 'aiAttempt', label: 'AI attempt or workflow' },
  { key: 'whatWasWrong', label: 'What was wrong' },
]

const responseFields: { key: keyof CorrectionCase; label: string }[] = [
  { key: 'howFound', label: 'How I found it' },
  { key: 'decision', label: 'My decision' },
  { key: 'outcome', label: 'Result' },
]

function CaseFields({
  fields,
  item,
  tone,
}: {
  fields: { key: keyof CorrectionCase; label: string }[]
  item: CorrectionCase
  tone: 'neutral' | 'primary'
}) {
  return (
    <dl className="m-0 grid content-start gap-4">
      {fields.map(({ key, label }) => (
        <div key={key} className="min-w-0">
          <dt
            className={
              tone === 'primary'
                ? 'm-0 font-mono text-[13px] tracking-wide text-primary uppercase'
                : 'm-0 font-mono text-[13px] tracking-wide text-muted-foreground uppercase'
            }
          >
            {label}
          </dt>
          <dd className="mt-1 mb-0 text-[15px] leading-[1.65] text-text-body">{String(item[key])}</dd>
        </div>
      ))}
    </dl>
  )
}

/**
 * Documented cases where AI-assisted work needed investigation, correction, or rejection. Each case stays closed
 * until opened and keeps the full timeline in the prerendered HTML inside a native <details> card.
 */
function FailureCaseStudies({ cases = correctionCases }: { cases?: CorrectionCase[] }) {
  return (
    <ol className="mt-8 grid list-none gap-4 p-0">
      {cases.map((item, index) => (
        <li key={item.id}>
          <details className="group overflow-hidden rounded-xl border border-foreground/15 bg-surface transition-colors open:bg-card hover:border-foreground/30 hover:bg-surface-hover open:hover:border-foreground/15 open:hover:bg-card">
            <summary className="flex min-h-11 cursor-pointer list-none flex-wrap items-start justify-between gap-3 p-4 transition-colors group-open:bg-card hover:bg-surface-hover group-open:hover:bg-card min-[560px]:gap-4 min-[560px]:p-5 [&::-webkit-details-marker]:hidden">
              <span className="flex w-full min-w-0 items-start gap-3 min-[560px]:w-auto min-[560px]:flex-1">
                <span className="mt-0.5 font-mono text-[13px] text-primary">{String(index + 1).padStart(2, '0')}</span>
                <span className="min-w-0">
                  <span className="block font-display text-[clamp(1.2rem,1.8vw,1.45rem)] leading-[1.2] font-semibold tracking-[-0.02em]">
                    {item.title}
                  </span>
                  <span className="mt-1.5 block text-[15px] leading-[1.6] text-text-body">{item.summary}</span>
                </span>
              </span>
              <span className="ml-auto flex flex-none items-center gap-2">
                <Badge variant="secondary" className="font-mono text-[13px]">
                  {item.project}
                </Badge>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground/20 bg-surface-hover px-3 py-1.5 font-mono text-[13px] text-foreground transition-colors group-open:hidden group-hover:border-primary/40 group-hover:text-primary">
                  View case <ChevronDown size={14} aria-hidden="true" />
                </span>
                <span className="hidden items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 font-mono text-[13px] text-primary group-open:inline-flex">
                  Close case <ChevronDown size={14} aria-hidden="true" className="rotate-180" />
                </span>
              </span>
            </summary>
            <div className="px-4 pb-4 min-[560px]:px-5 min-[560px]:pb-5">
              <div className="grid gap-4 border-t border-foreground/15 pt-5 min-[820px]:grid-cols-2">
                <section className="grid content-start gap-3 rounded-lg bg-surface-hover p-4">
                  <h4 className="m-0 font-mono text-[13px] font-normal tracking-wide text-muted-foreground uppercase">
                    What happened
                  </h4>
                  <CaseFields fields={storyFields} item={item} tone="neutral" />
                </section>
                <section className="grid content-start gap-3 rounded-lg border border-primary/25 bg-primary/5 p-4">
                  <h4 className="m-0 font-mono text-[13px] font-normal tracking-wide text-primary uppercase">
                    How I handled it
                  </h4>
                  <CaseFields fields={responseFields} item={item} tone="primary" />
                </section>
              </div>
              <div className="mt-4 grid gap-2 rounded-lg border border-foreground/15 bg-surface p-4">
                <h4 className="m-0 font-mono text-[13px] font-normal tracking-wide text-primary uppercase">
                  Verification evidence
                </h4>
                <p className="m-0 text-[15px] leading-[1.65] text-text-body">{item.verification}</p>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-foreground/15 pt-4">
                <span className="font-mono text-[13px] tracking-wide text-muted-foreground uppercase">Sources</span>
                {item.evidence.map((link) =>
                  link.href.startsWith('/') ? (
                    <a
                      key={link.href}
                      href={link.href}
                      className="inline-flex min-h-11 items-center gap-1 text-[15px] text-foreground underline decoration-foreground/35 underline-offset-4 hover:text-primary"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center gap-1 text-[15px] text-foreground underline decoration-foreground/35 underline-offset-4 hover:text-primary"
                    >
                      {link.label} <ArrowUpRight size={14} aria-hidden="true" />
                      <span className="sr-only"> (opens GitHub in a new tab)</span>
                    </a>
                  ),
                )}
              </div>
              <ul className="m-0 mt-2 flex list-none flex-wrap gap-1.5 p-0" aria-label="Skills shown">
                {item.competencies.map((skill) => (
                  <li key={skill}>
                    <Badge
                      variant="outline"
                      className="border-foreground/15 bg-surface-hover text-[13px] font-normal text-foreground"
                    >
                      {skill}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          </details>
        </li>
      ))}
    </ol>
  )
}

export default FailureCaseStudies
