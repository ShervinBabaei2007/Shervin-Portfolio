import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Bot, Check, ChevronDown, Copy, FileText } from 'lucide-react'
import { useCopy } from '@/hooks/useCopy'
import { specializedAgents } from '@/data/ai-workflow/agents'
import { reusableSkills, skillChain } from '@/data/ai-workflow/skills'
import type { ReusableSkill } from '@/data/ai-workflow/types'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from '@/lib/toast'
import { cn } from '@/lib/utils'

/** One skill card: purpose, lifecycle position, notes, and actions for the original SKILL.md text. */
function SkillCard({ skill, open, onToggle }: { skill: ReusableSkill; open: boolean; onToggle: () => void }) {
  const { copied, copy } = useCopy()

  const copyDefinition = async () => {
    if (!(await copy(skill.definition))) {
      toast.error('Could not copy skill file', { description: 'Open the original file on GitHub instead.' })
    }
  }

  return (
    <Card className="h-full gap-4 border-foreground/15 bg-surface py-5 shadow-none">
      <CardHeader className="gap-2.5 px-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <CardTitle>
            <h3 className="m-0 flex flex-wrap items-center gap-2 font-display text-[1.25rem] leading-tight font-semibold tracking-[-0.02em]">
              <Badge variant="secondary" className="font-mono text-meta text-primary">
                {skill.command}
              </Badge>
              {skill.name}
            </h3>
          </CardTitle>
          <Badge variant="outline" className="font-mono text-label text-muted-foreground">
            commit {skill.commitSha.slice(0, 7)}
          </Badge>
        </div>
        <p className="m-0 text-control leading-[1.6] text-text-body">{skill.purpose}</p>
        <p className="m-0 font-mono text-label leading-[1.55] text-muted-foreground">{skill.lifecycle}</p>
      </CardHeader>
      <CardContent className="px-5">
        <ul className="m-0 grid list-none gap-1.5 p-0 text-control leading-[1.55] text-text-body">
          {skill.notes.map((note) => (
            <li key={note} className="flex items-start gap-2">
              <Check size={15} aria-hidden="true" className="mt-1 flex-none text-primary" />
              {note}
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="mt-auto flex flex-wrap items-center gap-2 px-5">
        <Button
          type="button"
          aria-expanded={open}
          aria-controls={`skill-definition-${skill.id}`}
          onClick={onToggle}
          variant={open ? 'default' : 'outline'}
          className="min-h-11 rounded-full px-4 text-meta"
        >
          <FileText aria-hidden="true" />
          {open ? 'Hide original skill file' : 'Inspect original skill file'}
          <ChevronDown aria-hidden="true" className={cn('transition-transform', open && 'rotate-180')} />
        </Button>
        <Button
          type="button"
          onClick={() => void copyDefinition()}
          aria-label={`Copy ${skill.command} skill definition`}
          variant="secondary"
          className="min-h-11 rounded-full px-4 text-meta"
        >
          {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          {copied ? 'Copied' : 'Copy'}
        </Button>
        <Button asChild variant="link" size="sm" className="min-h-11 px-1 text-meta">
          <a href={skill.sourceUrl} target="_blank" rel="noreferrer">
            {skill.sourcePath.split('/').slice(-2).join('/')} <ArrowUpRight aria-hidden="true" />
            <span className="sr-only"> (opens GitHub in a new tab)</span>
          </a>
        </Button>
      </CardFooter>
    </Card>
  )
}

/**
 * The four Tu-Do skills and eight agents. Native <details> elements keep the full definitions in the
 * prerendered HTML while letting a visitor expand only what they want to inspect.
 */
function AgentShowcase() {
  const [showOptional, setShowOptional] = useState(true)
  const [openSkillId, setOpenSkillId] = useState<string | null>(null)
  const shownAgents = showOptional ? specializedAgents : specializedAgents.filter((agent) => agent.core)
  return (
    <div className="mt-8 grid min-w-0 grid-cols-[minmax(0,1fr)] gap-12">
      <section aria-labelledby="skills-title" className="min-w-0">
        <div className="flex flex-wrap items-center gap-3">
          <h3 id="skills-title" className="m-0 text-[clamp(1.5rem,2.4vw,2rem)] leading-tight tracking-[-0.03em]">
            Four reusable skills
          </h3>
          <Badge variant="secondary" className="font-mono text-label">
            4 skills
          </Badge>
        </div>
        <p className="mt-2 mb-0 text-base leading-[1.6] text-text-body">
          Tu-Do’s skills are written procedures loaded on request. They form a development lifecycle, from branch
          preflight to post-merge verification.
        </p>
        <ol className="m-0 mt-5 flex list-none flex-wrap items-center gap-2 p-0" aria-label="Skill lifecycle order">
          {skillChain.map((step, index) => (
            <li key={step} className="flex max-w-full min-w-0 items-center gap-2">
              <Badge
                variant="outline"
                className={cn(
                  'min-h-8 max-w-full px-3 py-1 text-center font-mono text-label leading-snug font-normal whitespace-normal',
                  step.startsWith('/')
                    ? 'border-primary/30 bg-primary/5 text-primary'
                    : 'border-foreground/15 bg-surface-hover text-foreground',
                )}
              >
                {step}
              </Badge>
              {index < skillChain.length - 1 && (
                <ArrowRight size={14} aria-hidden="true" className="text-muted-foreground" />
              )}
            </li>
          ))}
        </ol>
        <ul className="m-0 mt-6 grid list-none gap-4 p-0 min-[780px]:grid-cols-2">
          {reusableSkills.map((skill) => (
            <li key={skill.id} className="min-w-0">
              <SkillCard
                skill={skill}
                open={openSkillId === skill.id}
                onToggle={() => setOpenSkillId((current) => (current === skill.id ? null : skill.id))}
              />
            </li>
          ))}
        </ul>
        {reusableSkills.map((skill) => (
          <div
            key={skill.id}
            id={`skill-definition-${skill.id}`}
            hidden={openSkillId !== skill.id}
            className="mt-4 max-w-full min-w-0 overflow-hidden rounded-xl border border-foreground/15 bg-surface"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-foreground/15 bg-surface-hover px-4 py-3">
              <div className="min-w-0">
                <p className="m-0 font-mono text-label font-semibold text-primary">
                  Original {skill.command} skill file
                </p>
                <p className="mt-0.5 mb-0 font-mono text-label break-words text-muted-foreground">{skill.sourcePath}</p>
              </div>
              <Badge variant="outline" className="font-mono text-label text-muted-foreground">
                commit {skill.commitSha.slice(0, 7)}
              </Badge>
            </div>
            <pre
              tabIndex={0}
              aria-label={`Original ${skill.command} skill definition`}
              data-theme="dark"
              className="m-0 max-h-[360px] w-full max-w-full min-w-0 overflow-auto bg-[var(--ink-panel)] p-4 font-mono text-label leading-[1.7] whitespace-pre text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <code>{skill.definition}</code>
            </pre>
          </div>
        ))}
      </section>

      <section aria-labelledby="agents-title" className="min-w-0">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <h3 id="agents-title" className="m-0 text-[clamp(1.5rem,2.4vw,2rem)] leading-tight tracking-[-0.03em]">
                Eight specialized agents
              </h3>
              <Badge variant="secondary" className="font-mono text-label">
                5 core · 3 optional
              </Badge>
            </div>
            <p className="mt-2 mb-0 text-base leading-[1.6] text-text-body">
              Five core agents run in the workflow; three optional specialists are used when scope calls for them. Each
              has a written definition, tools, and restrictions.
            </p>
          </div>
          <Button
            type="button"
            aria-pressed={showOptional}
            onClick={() => setShowOptional((value) => !value)}
            variant="outline"
            className="min-h-11 rounded-full px-4 text-meta"
          >
            <Bot aria-hidden="true" />
            {showOptional ? 'Show core agents only' : 'Show all 8 agents'}
          </Button>
        </div>
        <ul className="m-0 mt-6 grid list-none items-start gap-4 p-0 min-[780px]:grid-cols-2">
          {shownAgents.map((agent) => (
            <li key={agent.id} className="min-w-0">
              <details className="group h-full overflow-hidden rounded-xl border border-foreground/15 bg-surface transition-colors open:border-primary/30 open:bg-card hover:border-foreground/30 hover:bg-surface-hover open:hover:bg-card">
                <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-3 px-5 py-5 transition-colors group-open:bg-card hover:bg-surface-hover group-open:hover:bg-card [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">
                    <span className="block font-display text-[1.2rem] leading-tight font-semibold tracking-[-0.02em]">
                      {agent.name}
                    </span>
                    <span className="mt-1 block text-control leading-[1.55] text-text-body">{agent.description}</span>
                  </span>
                  <span className="flex flex-none flex-col items-end gap-2">
                    <Badge variant={agent.core ? 'default' : 'secondary'} className="font-mono text-label">
                      {agent.core ? 'Core' : 'Optional'}
                    </Badge>
                    <span className="inline-flex items-center gap-1 rounded-md border border-foreground/20 bg-surface-hover px-2 py-1 font-mono text-label text-foreground transition-colors group-open:hidden group-hover:border-primary/40 group-hover:text-primary">
                      Details + <ChevronDown size={13} aria-hidden="true" />
                    </span>
                    <span className="hidden items-center gap-1 rounded-md border border-primary/30 bg-primary/10 px-2 py-1 font-mono text-label text-primary group-open:inline-flex">
                      Close − <ChevronDown size={13} aria-hidden="true" className="rotate-180" />
                    </span>
                  </span>
                </summary>
                <dl className="mx-5 grid gap-3 border-t border-foreground/15 pt-4 text-control leading-[1.6]">
                  <div>
                    <dt className="m-0 font-mono text-label tracking-wide text-muted-foreground uppercase">
                      Responsibilities
                    </dt>
                    <dd className="mt-1 mb-0">
                      <ul className="m-0 grid list-disc gap-1 pl-5 text-text-body">
                        {agent.responsibilities.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  <div className="grid gap-3 min-[560px]:grid-cols-2">
                    <div>
                      <dt className="m-0 font-mono text-label tracking-wide text-muted-foreground uppercase">Inputs</dt>
                      <dd className="mt-1 mb-0 text-text-body">{agent.inputs.join(' · ')}</dd>
                    </div>
                    <div>
                      <dt className="m-0 font-mono text-label tracking-wide text-muted-foreground uppercase">Tools</dt>
                      <dd className="mt-1 mb-0 font-mono text-meta text-text-body">{agent.tools}</dd>
                    </div>
                    <div>
                      <dt className="m-0 font-mono text-label tracking-wide text-muted-foreground uppercase">
                        Expected output
                      </dt>
                      <dd className="mt-1 mb-0 text-text-body">{agent.outputs}</dd>
                    </div>
                    <div>
                      <dt className="m-0 font-mono text-label tracking-wide text-muted-foreground uppercase">
                        Restrictions
                      </dt>
                      <dd className="mt-1 mb-0 text-text-body">{agent.restrictions}</dd>
                    </div>
                  </div>
                  <div>
                    <dt className="m-0 font-mono text-label tracking-wide text-muted-foreground uppercase">
                      Human verification required
                    </dt>
                    <dd className="mt-1 mb-0 text-text-body">{agent.humanVerification}</dd>
                  </div>
                </dl>
                <div className="mx-5 mt-4 flex flex-wrap items-center gap-2">
                  <Button asChild variant="outline" size="sm" className="min-h-10 rounded-full">
                    <a href={agent.sourceUrl} target="_blank" rel="noreferrer">
                      {agent.sourcePath} <ArrowUpRight aria-hidden="true" />
                      <span className="sr-only"> (opens GitHub in a new tab)</span>
                    </a>
                  </Button>
                </div>
                <details className="mx-5 mt-4 mb-5 rounded-lg border border-foreground/15 bg-surface-hover">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 rounded-lg px-3 py-2 font-mono text-label text-foreground transition-colors hover:bg-surface hover:text-primary [&::-webkit-details-marker]:hidden">
                    Original agent definition
                    <ChevronDown size={14} aria-hidden="true" className="text-muted-foreground" />
                  </summary>
                  <pre
                    tabIndex={0}
                    data-theme="dark"
                    className="m-3 max-h-[260px] overflow-auto rounded-md bg-[var(--ink-panel)] p-3 font-mono text-label leading-[1.7] whitespace-pre text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <code>{agent.definition}</code>
                  </pre>
                </details>
              </details>
            </li>
          ))}
        </ul>
        <div className="mt-6 grid gap-4 min-[760px]:grid-cols-2">
          <Card className="border-foreground/15 bg-surface py-5 shadow-none">
            <CardHeader className="px-5">
              <CardTitle>
                <h4 className="m-0 flex items-center gap-2 text-control font-semibold">
                  <Badge variant="secondary" className="font-mono text-label">
                    Useful
                  </Badge>
                  When agents help
                </h4>
              </CardTitle>
            </CardHeader>
            <CardContent className="px-5 text-control leading-[1.65] text-text-body">
              Bounded, repeatable checks such as lint, build and test reports, coverage gaps, diff summaries, stale
              docs, and focused security scans. They are useful because their reports can be checked against the
              repository.
            </CardContent>
          </Card>
          <Card className="border-foreground/15 bg-surface py-5 shadow-none">
            <CardHeader className="px-5">
              <CardTitle>
                <h4 className="m-0 flex items-center gap-2 text-control font-semibold">
                  <Badge variant="outline" className="font-mono text-label">
                    Human decision
                  </Badge>
                  When they do not help
                </h4>
              </CardTitle>
            </CardHeader>
            <CardContent className="px-5 text-control leading-[1.65] text-text-body">
              Deciding product scope, choosing an architecture, judging user needs, or fixing findings without
              oversight. Conventional tooling (lint, type checks, tests, CI) is cheaper and more reliable for
              deterministic checks, and human review is still needed. Configured agents are not proof they ran on every
              change, and this workflow does not claim agents run in parallel unless a tool actually does so.
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}

export default AgentShowcase
