import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Bot, FileCheck2 } from 'lucide-react'
import { workflowStages } from '@/data/ai-workflow/skills'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

/**
 * The nine-stage engineering workflow. A visitor picks a stage to see what I delegate and what I check myself.
 * Every stage panel stays in the DOM (hidden when inactive), so the full content exists in the prerendered HTML.
 */
function DevelopmentLifecycle() {
  const [active, setActive] = useState(workflowStages[0].id)
  return (
    <div className="mt-8 grid gap-5">
      <ol className="m-0 grid list-none gap-2 p-0 min-[560px]:grid-cols-2 min-[900px]:grid-cols-3">
        {workflowStages.map((stage, index) => {
          const selected = active === stage.id
          return (
            <li key={stage.id} className="relative min-w-0">
              <Button
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(stage.id)}
                variant={selected ? 'default' : 'outline'}
                className="h-auto min-h-14 w-full justify-start gap-3 rounded-xl px-4 py-3 text-left whitespace-normal"
              >
                <span
                  className={cn(
                    'flex-none font-mono text-[13px] leading-[1.4]',
                    selected ? 'text-primary-foreground' : 'text-muted-foreground',
                  )}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0 font-display text-[15px] leading-[1.25] font-semibold tracking-[-0.01em]">
                  {stage.title}
                </span>
                <span aria-hidden="true" className="ml-auto flex-none opacity-70">
                  →
                </span>
              </Button>
            </li>
          )
        })}
      </ol>

      <Card className="gap-0 border-foreground/15 bg-surface py-0 shadow-none">
        <CardContent className="p-[clamp(20px,2.6vw,32px)]">
          {workflowStages.map((stage) => (
            <section
              key={stage.id}
              hidden={stage.id !== active}
              aria-label={`${stage.title} — delegate and verify`}
              className="grid gap-5 min-[760px]:grid-cols-2"
            >
              <div className="grid content-start gap-3 rounded-lg bg-surface-hover p-4">
                <h3 className="m-0 flex items-center gap-2 font-mono text-[13px] font-normal tracking-wide text-muted-foreground uppercase">
                  <Bot size={16} aria-hidden="true" className="text-muted-foreground" />I delegate
                </h3>
                <p className="m-0 text-base leading-[1.6] text-text-body">{stage.delegate}</p>
              </div>
              <div className="grid content-start gap-3 rounded-lg border border-primary/25 bg-primary/5 p-4">
                <h3 className="m-0 flex items-center gap-2 font-mono text-[13px] font-normal tracking-wide text-primary uppercase">
                  <FileCheck2 size={16} aria-hidden="true" />I verify and decide
                </h3>
                <p className="m-0 text-base leading-[1.6] text-foreground">{stage.verify}</p>
              </div>
              {stage.artifact && (
                <div className="grid gap-2 min-[760px]:col-span-2">
                  <Button asChild variant="outline" className="min-h-11 w-fit">
                    <a href={stage.artifact.href} target="_blank" rel="noreferrer">
                      {stage.artifact.label} <ArrowUpRight aria-hidden="true" />
                      <span className="sr-only"> (opens GitHub in a new tab)</span>
                    </a>
                  </Button>
                  <p className="m-0 font-mono text-[13px] leading-normal text-muted-foreground">
                    {stage.artifact.note}
                  </p>
                </div>
              )}
            </section>
          ))}
        </CardContent>
      </Card>

      <Alert role="note" className="border-foreground/15 bg-surface-hover">
        <ArrowRight aria-hidden="true" />
        <AlertDescription className="text-[15px] leading-[1.6]">
          Each stage produces a file someone can inspect: a plan, a decision, a diff, a test run, or a benchmark report.
          The Tu-Do skills below implement this loop for team work, including the approval step before publishing.
        </AlertDescription>
      </Alert>
    </div>
  )
}

export default DevelopmentLifecycle
