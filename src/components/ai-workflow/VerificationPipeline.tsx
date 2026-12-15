import type { ReactNode } from 'react'
import { ArrowUpRight, CalendarDays, Check, ChevronDown, GitCommit, Quote } from 'lucide-react'
import { benchmarkSnapshots, verificationLayers, verificationStates } from '@/data/ai-workflow/benchmarks'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'

const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** "2026-12-15 02:34:01 UTC" -> "15 Dec 2026, 02:34:01 UTC". */
function formatRunDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}:\d{2}:\d{2})\s+(\S+)$/.exec(value)
  if (!match) return value
  const [, year, month, day, time, zone] = match
  return `${Number(day)} ${monthNames[Number(month) - 1]} ${year}, ${time} ${zone}`
}

/** One numbered step in a snapshot's reading flow. Every block shares the same left edge. */
function FlowStep({ number, title, children }: { number: number; title: string; children: ReactNode }) {
  return (
    <li className="grid gap-3 border-t border-foreground/10 pt-5 first:border-t-0 first:pt-0">
      <h5 className="m-0 flex items-center gap-2.5 font-mono text-[13px] font-normal tracking-wide text-muted-foreground uppercase">
        <span className="grid size-7 flex-none place-items-center rounded-full border border-primary/30 bg-primary/10 font-mono text-[13px] font-semibold text-primary">
          {number}
        </span>
        {title}
      </h5>
      <div className="min-w-0">{children}</div>
    </li>
  )
}

/** Implemented -> Verified -> Release-ready, then the benchmark snapshots with method and limits beside them. */
function VerificationPipeline() {
  return (
    <div className="mt-8 grid gap-10">
      <div>
        <h3 className="m-0 text-[clamp(1.5rem,2.4vw,2rem)] leading-tight tracking-[-0.03em]">
          Three states: implemented, verified, release-ready
        </h3>
        <p className="mt-2 mb-0 text-base leading-[1.6] text-text-body">
          From Network Growth Assistant’s implementation checklist. A generated file is not a finished feature, and a
          passing local test is not a release.
        </p>
        <ol className="m-0 mt-5 grid list-none gap-4 p-0 min-[860px]:grid-cols-3">
          {verificationStates.map((state, index) => (
            <li key={state.id} className="min-w-0">
              <Card className="relative h-full gap-4 overflow-hidden border-foreground/15 bg-surface py-5 shadow-none">
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-0 top-0 h-1',
                    index === 0 && 'bg-primary/30',
                    index === 1 && 'bg-primary/60',
                    index === 2 && 'bg-primary',
                  )}
                />
                <CardHeader className="gap-2 px-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[13px] tracking-wide text-muted-foreground uppercase">
                      Step {index + 1} of {verificationStates.length}
                    </span>
                    <Badge variant="secondary" className="font-mono text-[13px] text-primary">
                      {String(index + 1).padStart(2, '0')}
                    </Badge>
                  </div>
                  <CardTitle>
                    <h4 className="m-0 font-display text-[1.3rem] leading-none font-semibold tracking-[-0.02em]">
                      {state.label}
                    </h4>
                  </CardTitle>
                  <CardDescription className="text-[15px] leading-snug font-medium text-foreground">
                    {state.meaning}
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-3 px-5">
                  <ul className="m-0 grid list-none gap-1.5 p-0 text-[15px] leading-[1.55] text-text-body">
                    {state.checks.map((check) => (
                      <li key={check} className="flex items-start gap-2">
                        <Check size={15} aria-hidden="true" className="mt-1 flex-none text-primary" />
                        {check}
                      </li>
                    ))}
                  </ul>
                  <Separator className="bg-foreground/10" />
                  <p className="m-0 font-mono text-[13px] leading-[1.55] text-muted-foreground">{state.example}</p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ol>
      </div>

      <details className="group overflow-hidden rounded-xl border border-foreground/15 bg-card transition-colors open:border-primary/30 hover:border-foreground/30">
        <summary className="flex min-h-14 cursor-pointer list-none flex-wrap items-center justify-between gap-3 bg-surface px-5 py-4 transition-colors group-open:bg-card hover:bg-surface-hover group-open:hover:bg-card [&::-webkit-details-marker]:hidden">
          <span className="min-w-0">
            <span className="block font-display text-[clamp(1.15rem,1.7vw,1.35rem)] leading-tight font-semibold tracking-[-0.02em] text-foreground">
              What each verification layer proves
            </span>
            <span className="mt-1 block text-[15px] leading-[1.55] text-text-body">
              Seven layers, and the limit of each one.
            </span>
          </span>
          <span className="flex flex-none items-center gap-1.5 rounded-full border border-foreground/20 bg-surface-hover px-3 py-1.5 font-mono text-[13px] text-foreground group-open:border-primary/30 group-open:bg-primary/10 group-open:text-primary">
            <span className="group-open:hidden">Open</span>
            <span className="hidden group-open:inline">Close</span>
            <ChevronDown size={14} aria-hidden="true" className="transition-transform group-open:rotate-180" />
          </span>
        </summary>
        <p className="m-0 border-t border-b border-foreground/15 bg-surface-hover px-4 py-2 text-[13px] text-muted-foreground min-[720px]:hidden">
          Scroll the table sideways to see all columns.
        </p>
        <div
          role="region"
          aria-label="What each verification layer proves and does not prove"
          className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          // A scrollable area must be reachable by keyboard (WCAG 2.1.1), or keyboard users cannot scroll it.
          // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
          tabIndex={0}
        >
          <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
            <caption className="sr-only">What each verification layer proves and does not prove</caption>
            <thead>
              <tr className="bg-surface-hover">
                <th scope="col" className="px-4 py-3 font-mono text-[13px] font-normal text-muted-foreground uppercase">
                  Verification layer
                </th>
                <th scope="col" className="px-4 py-3 font-mono text-[13px] font-normal text-muted-foreground uppercase">
                  What it proves
                </th>
                <th scope="col" className="px-4 py-3 font-mono text-[13px] font-normal text-muted-foreground uppercase">
                  What it does not prove
                </th>
              </tr>
            </thead>
            <tbody>
              {verificationLayers.map((layer) => (
                <tr key={layer.name} className="border-t border-foreground/15 align-top">
                  <th scope="row" className="px-4 py-3 font-semibold text-foreground">
                    {layer.name}
                  </th>
                  <td className="px-4 py-3 leading-[1.55] text-text-body">{layer.proves}</td>
                  <td className="px-4 py-3 leading-[1.55] text-text-body">{layer.doesNotProve}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>

      <div className="grid gap-5">
        <div className="grid gap-2">
          <h3 className="m-0 text-[clamp(1.5rem,2.4vw,2rem)] leading-tight tracking-[-0.03em]">
            Traceback benchmark snapshots
          </h3>
          <p className="m-0 text-base leading-[1.6] text-text-body">
            Two recorded runs. Open a snapshot to follow the same path: how it was tested, what it found, and what it
            still cannot prove.
          </p>
        </div>
        {benchmarkSnapshots.map((snapshot, snapshotIndex) => (
          <details
            key={snapshot.id}
            className="group overflow-hidden rounded-xl border border-foreground/15 bg-card transition-colors open:border-primary/30 hover:border-foreground/30"
          >
            <summary className="flex cursor-pointer list-none flex-col gap-4 bg-surface px-5 py-5 transition-colors group-open:bg-card hover:bg-surface-hover group-open:hover:bg-card min-[720px]:px-6 [&::-webkit-details-marker]:hidden">
              <span className="flex flex-wrap items-start justify-between gap-3">
                <span className="grid min-w-0 gap-1.5">
                  <span className="font-mono text-[13px] tracking-wide text-primary uppercase">
                    Snapshot {snapshotIndex + 1} of {benchmarkSnapshots.length}
                  </span>
                  <span className="font-display text-[1.3rem] leading-tight font-semibold tracking-[-0.02em] text-foreground">
                    {snapshot.title}
                  </span>
                </span>
                <span className="flex flex-none items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground/20 bg-card px-3 py-1.5 font-mono text-[13px] text-foreground transition-colors group-open:hidden group-hover:border-primary/40 group-hover:text-primary">
                    Open snapshot <ChevronDown size={14} aria-hidden="true" />
                  </span>
                  <span className="hidden items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 font-mono text-[13px] text-primary group-open:inline-flex">
                    Close snapshot <ChevronDown size={14} aria-hidden="true" className="rotate-180" />
                  </span>
                </span>
              </span>
              <span className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground/15 bg-card px-3 py-1 font-mono text-[13px] text-muted-foreground">
                  <CalendarDays size={13} aria-hidden="true" className="text-primary" />
                  Recorded {formatRunDate(snapshot.runDate)}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground/15 bg-card px-3 py-1 font-mono text-[13px] text-muted-foreground">
                  <GitCommit size={13} aria-hidden="true" className="text-primary" />
                  Commit <span className="text-foreground">{snapshot.commit.slice(0, 7)}</span>
                </span>
              </span>
              <span className="grid gap-1">
                <span className="font-mono text-[13px] tracking-wide text-primary uppercase">In short</span>
                <span className="block text-[16px] leading-[1.65] text-foreground">{snapshot.summary}</span>
              </span>
            </summary>
            <div className="border-t border-foreground/15 px-5 py-6 min-[720px]:px-6">
              <ol className="m-0 grid list-none gap-5 p-0">
                <FlowStep number={1} title="How it was tested">
                  <p className="m-0 text-[15px] leading-[1.65] text-text-body">{snapshot.method}</p>
                </FlowStep>
                <FlowStep number={2} title="What the run found">
                  <ul className="m-0 grid list-none gap-2 p-0 min-[760px]:grid-cols-2">
                    {snapshot.metrics.map((metric, index) => (
                      <li
                        key={metric.label}
                        className={cn(
                          'grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1 rounded-lg border border-foreground/10 bg-surface px-4 py-3',
                          index === snapshot.metrics.length - 1 &&
                            snapshot.metrics.length % 2 === 1 &&
                            'min-[760px]:col-span-2',
                        )}
                      >
                        <span className="min-w-0 text-[14px] leading-snug font-medium text-foreground">
                          {metric.label}
                        </span>
                        <strong className="font-display text-[1.25rem] leading-none font-semibold tracking-[-0.02em] whitespace-nowrap text-primary tabular-nums">
                          {metric.value}
                        </strong>
                        {metric.detail && (
                          <span className="col-start-1 font-mono text-[13px] leading-snug text-muted-foreground">
                            {metric.detail}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </FlowStep>
                <FlowStep number={3} title="What it does not prove">
                  <ul className="m-0 grid list-none gap-2.5 p-0">
                    {snapshot.limitations.map((limit) => (
                      <li key={limit} className="flex items-start gap-3 text-[15px] leading-[1.6] text-text-body">
                        <span aria-hidden="true" className="mt-[9px] size-1.5 flex-none rounded-full bg-primary" />
                        {limit}
                      </li>
                    ))}
                  </ul>
                </FlowStep>
              </ol>
            </div>
            <div className="flex flex-wrap items-center gap-2 border-t border-foreground/15 bg-surface px-5 py-4 min-[720px]:px-6">
              <Button asChild variant="outline" className="min-h-11 w-fit rounded-full">
                <a href={snapshot.sourceUrl} target="_blank" rel="noreferrer">
                  Committed benchmark report <ArrowUpRight aria-hidden="true" />
                  <span className="sr-only"> (opens GitHub in a new tab)</span>
                </a>
              </Button>
            </div>
          </details>
        ))}
      </div>

      <Alert role="note" className="border-primary/30 bg-primary/5 p-5">
        <Quote aria-hidden="true" className="text-primary" />
        <AlertDescription className="font-display text-[clamp(1.15rem,1.7vw,1.4rem)] leading-[1.4] font-medium tracking-[-0.015em] text-foreground">
          Working-looking code is not verified software. The gap is closed by tests, holdout cases, reproducible runs,
          documented limitations, and a person who decides whether the result is good enough to release.
        </AlertDescription>
      </Alert>
    </div>
  )
}

export default VerificationPipeline
