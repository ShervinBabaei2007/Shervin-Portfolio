import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import Reveal from '@/components/shared/Reveal'
import SectionHeading from '@/components/shared/SectionHeading'
import { evidenceProjects } from '@/data/ai-workflow/evidence'
import { workflowStages } from '@/data/ai-workflow/skills'

// One reviewed excerpt gives the home page a real look at the evidence behind the AI workflow page.
const preview = evidenceProjects[0]
const previewFile = preview.files[0]
const previewLines = previewFile.excerpt.split('\n').slice(0, 8).join('\n')

/** A compact, authentic preview of the workflow and repository evidence, with one link to the full page. */
function AIWorkflowSection() {
  return (
    <div className="pt-[clamp(64px,8vw,104px)]">
      <section className="section-wrap" id="ai-workflow-intro" aria-labelledby="ai-workflow-title">
        <SectionHeading
          id="ai-workflow-title"
          number="02"
          title="AI workflow"
          aside="How I use AI as an engineering tool, with real skills, agents, corrections, and benchmark evidence."
          className="mb-4 border-b-0 pb-0"
        />
        <Reveal>
          <div className="mt-6 grid grid-cols-1 gap-4 min-[1000px]:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <div className="flex min-w-0 flex-col rounded-xl border border-foreground/15 bg-surface p-[clamp(18px,2.4vw,28px)]">
              <p className="m-0 font-mono text-[13px] text-muted-foreground">
                Nine stages · what I delegate, what I decide
              </p>
              <ol className="m-0 mt-5 grid list-none grid-cols-1 gap-x-6 gap-y-2.5 p-0 min-[560px]:grid-cols-2">
                {workflowStages.map((stage, index) => (
                  <li
                    key={stage.id}
                    className="flex items-baseline gap-3 border-t border-foreground/10 pt-2.5 text-[15px] leading-snug"
                  >
                    <span className="flex-none font-mono text-[13px] text-primary">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-foreground">{stage.title}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-auto mb-0 pt-6 text-[15px] leading-[1.6] text-text-body">
                Each stage leaves a file someone can inspect: a plan, a decision, a diff, a test run, or a benchmark
                report.
              </p>
            </div>
            <figure
              data-theme="dark"
              className="m-0 flex min-w-0 flex-col overflow-hidden rounded-xl border border-foreground/15 bg-[var(--ink-panel)] text-foreground"
            >
              <div className="flex items-center justify-between gap-3 border-b border-foreground/10 px-4 py-3 font-mono text-[13px] text-muted-foreground">
                <span className="min-w-0 truncate">{previewFile.filePath}</span>
                <span className="flex-none">@ {previewFile.commitSha.slice(0, 7)}</span>
              </div>
              <pre
                tabIndex={0}
                aria-label={`Excerpt from ${previewFile.filePath}`}
                className="m-0 min-h-0 flex-1 overflow-auto p-4 font-mono text-[13px] leading-[1.65] whitespace-pre-wrap text-foreground/90 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring"
              >
                {previewLines}
              </pre>
              <figcaption className="border-t border-foreground/10 px-4 py-3 text-[14px] leading-snug text-muted-foreground">
                Original team workflow rules from {preview.repository}. Read more reviewed excerpts in the documentation
                explorer.
              </figcaption>
            </figure>
          </div>
        </Reveal>
        <Reveal>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              to="/ai-workflow"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-[15px] font-medium text-background no-underline transition-colors hover:bg-primary-fill hover:text-primary-foreground"
            >
              How I build with AI <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              to="/ai-workflow#explorer"
              className="inline-flex min-h-11 items-center text-[15px] text-foreground underline decoration-foreground/35 underline-offset-4 hover:text-primary"
            >
              Open the documentation explorer
            </Link>
            <Link
              to="/writeups/engineering-with-ai-beyond-code-generation"
              className="inline-flex min-h-11 items-center text-[15px] text-foreground underline decoration-foreground/35 underline-offset-4 hover:text-primary"
            >
              Read the Traceback AI writeup
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  )
}

export default AIWorkflowSection
