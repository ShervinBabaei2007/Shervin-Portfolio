import { Cpu, HardDrive, Info } from 'lucide-react'
import { modelChoices } from '@/data/ai-workflow/benchmarks'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'

const dimensions = [
  ['Reasoning quality', 'Whether the model can follow structured rules and produce useful explanations.'],
  ['Inference speed', 'Whether a request finishes in seconds or long enough to need an async job and fallback.'],
  ['Context length', 'How much log, code, and project context fits without truncation.'],
  ['Quantization', 'Smaller weights fit on the laptop but can change output quality and speed.'],
  ['GPU memory', 'Layers on the GPU run faster; moving experts to system memory makes a larger model fit.'],
  ['System RAM', 'Carries experts and model state when the GPU cannot hold everything.'],
  ['Cost', 'Local runs avoid per-token API charges but use owned hardware and power.'],
  ['Privacy', 'Local models keep logs on the machine; hosted tools send code or prompts to a provider.'],
  ['Tool support', 'Can the model call tools, edit files, or stay inside a strict JSON schema?'],
  ['Task complexity', 'Planning and multi-file work need more than a short explanation or a one-line suggestion.'],
  ['Reliability', 'Whether output is schema-valid, complete, and repeatable enough to test.'],
  ['Verification', 'Every choice still needs tests, reviews, or benchmarks appropriate to the task.'],
] as const

/** Practical local vs hosted model selection, limited to tools with documented use. */
function ModelSelection() {
  return (
    <div className="mt-8 grid gap-8">
      <Card className="border-foreground/15 bg-surface py-6 shadow-none">
        <CardContent className="grid gap-5 px-6 min-[820px]:grid-cols-[minmax(0,1fr)_auto] min-[820px]:items-center">
          <div className="grid gap-2">
            <h3 className="m-0 text-[clamp(1.5rem,2.4vw,2rem)] leading-tight tracking-[-0.03em]">
              Local and hosted models, chosen for the task
            </h3>
            <p className="m-0 text-base leading-[1.65] text-text-body">
              I use local inference for privacy, offline work, and experiments with quantization and hardware limits. I
              use hosted coding models when a task needs long context or faster iteration. The split is a practical
              trade-off, not a preference for one tool.
            </p>
          </div>
          <ul className="m-0 grid list-none gap-3 p-0" aria-label="Development laptop">
            <li className="flex items-center gap-3 rounded-lg border border-foreground/15 bg-surface-hover px-4 py-3">
              <Cpu size={20} aria-hidden="true" className="flex-none text-primary" />
              <span>
                <span className="block font-mono text-[13px] tracking-wide text-muted-foreground uppercase">GPU</span>
                <span className="block text-[15px] font-medium text-foreground">NVIDIA RTX 4060 Laptop GPU</span>
              </span>
            </li>
            <li className="flex items-center gap-3 rounded-lg border border-foreground/15 bg-surface-hover px-4 py-3">
              <HardDrive size={20} aria-hidden="true" className="flex-none text-primary" />
              <span>
                <span className="block font-mono text-[13px] tracking-wide text-muted-foreground uppercase">
                  System memory
                </span>
                <span className="block text-[15px] font-medium text-foreground">64 GB RAM</span>
              </span>
            </li>
          </ul>
        </CardContent>
      </Card>

      <ul className="m-0 grid list-none gap-4 p-0 min-[820px]:grid-cols-2">
        {modelChoices.map((choice, index) => (
          <li
            key={choice.name}
            className={cn(
              'min-w-0',
              index === modelChoices.length - 1 && modelChoices.length % 2 === 1 && 'min-[820px]:col-span-2',
            )}
          >
            <Card className="h-full gap-4 border-foreground/15 bg-surface py-5 shadow-none">
              <CardHeader className="gap-2 px-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CardTitle>
                    <h4 className="m-0 font-display text-[1.25rem] leading-tight font-semibold tracking-[-0.02em]">
                      {choice.name}
                    </h4>
                  </CardTitle>
                  <Badge
                    variant={choice.setting === 'Local inference' ? 'secondary' : 'outline'}
                    className="font-mono text-[13px]"
                  >
                    {choice.setting}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="grid gap-3 px-5">
                <p className="m-0 text-[15px] leading-[1.6] text-text-body">
                  <span className="font-semibold text-foreground">Used for:</span> {choice.usedFor}
                </p>
                <p className="m-0 text-[15px] leading-[1.6] text-text-body">
                  <span className="font-semibold text-foreground">Why:</span> {choice.why}
                </p>
                <p className="m-0 text-[15px] leading-[1.6] text-text-body">
                  <span className="font-semibold text-foreground">Trade-off:</span> {choice.tradeoff}
                </p>
                <Separator className="bg-foreground/10" />
                <p className="m-0 font-mono text-[13px] leading-[1.55] text-muted-foreground">
                  Status: {choice.status}
                </p>
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>

      <div>
        <h3 className="m-0 text-[clamp(1.4rem,2.1vw,1.75rem)] leading-tight tracking-[-0.03em]">
          What I weigh when choosing a model
        </h3>
        <dl className="m-0 mt-5 grid list-none gap-3 p-0 min-[760px]:grid-cols-2 min-[1100px]:grid-cols-3">
          {dimensions.map(([name, text], index) => (
            <Card key={name} className="gap-2 rounded-xl border-foreground/15 bg-surface px-5 py-4 shadow-none">
              <dt className="m-0 flex items-center gap-2 text-[15px] font-semibold text-foreground">
                <Badge variant="secondary" className="font-mono text-[13px] text-primary">
                  {String(index + 1).padStart(2, '0')}
                </Badge>
                {name}
              </dt>
              <dd className="m-0 text-[15px] leading-[1.55] text-text-body">{text}</dd>
            </Card>
          ))}
        </dl>
        <Alert role="note" className="mt-5 border-foreground/15 bg-surface-hover">
          <Info aria-hidden="true" />
          <AlertTitle>Verified vs expected</AlertTitle>
          <AlertDescription className="text-[15px] leading-[1.65]">
            Qwen4 35B-A3B was measured in the committed Traceback live benchmark; the LM Studio bot and Ollama scripts
            exist in their repositories. Other model servers or cloud providers are not claimed as tested unless a
            repository records them.
          </AlertDescription>
        </Alert>
      </div>
    </div>
  )
}

export default ModelSelection
