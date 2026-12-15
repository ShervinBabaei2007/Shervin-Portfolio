import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, ClipboardList, FileCheck2, GitBranch, Info, ShieldCheck } from 'lucide-react'
import AgentShowcase from '@/components/ai-workflow/AgentShowcase'
import DevelopmentLifecycle from '@/components/ai-workflow/DevelopmentLifecycle'
import FailureCaseStudies from '@/components/ai-workflow/FailureCaseStudies'
import ModelSelection from '@/components/ai-workflow/ModelSelection'
import ProjectApplications from '@/components/ai-workflow/ProjectApplications'
import RepositoryExplorer from '@/components/ai-workflow/RepositoryExplorer'
import SecurityBoundaries from '@/components/ai-workflow/SecurityBoundaries'
import VerificationPipeline from '@/components/ai-workflow/VerificationPipeline'
import PageHero from '@/components/shared/PageHero'
import Reveal from '@/components/shared/Reveal'
import SectionHeading from '@/components/shared/SectionHeading'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { correctionCases } from '@/data/ai-workflow/case-studies'
import { reusableSkills } from '@/data/ai-workflow/skills'
import { useActiveSection } from '@/hooks/useActiveSection'
import { cn } from '@/lib/utils'

const responsibilities = [
  {
    icon: ClipboardList,
    title: 'Requirements and scope',
    text: 'I define what the software must do, what it must not do, and how a change will be checked before code is written.',
  },
  {
    icon: GitBranch,
    title: 'Architecture and context',
    text: 'I choose boundaries and keep project instructions, decisions, and progress in the repository so sessions can resume without losing reasoning.',
  },
  {
    icon: FileCheck2,
    title: 'Supervision and review',
    text: 'I delegate bounded tasks, read the diff, investigate failures, and correct generated work instead of trusting a busy-looking report.',
  },
  {
    icon: ShieldCheck,
    title: 'Verification and release',
    text: 'I run tests, benchmarks, and builds, document limitations, and make the release decision with explicit approval.',
  },
] as const

const pageLinks = [
  ['#overview', 'Overview'],
  ['#workflow', 'Workflow'],
  ['#explorer', 'Documentation'],
  ['#skills-and-agents', 'Skills & Agents'],
  ['#corrections', 'Corrections'],
  ['#models', 'Models'],
  ['#verification', 'Verification'],
  ['#security', 'Security'],
  ['#projects', 'Projects'],
] as const
const sectionIds = pageLinks.map(([href]) => href.slice(1))

/** The dedicated /ai-workflow page: how I use AI across the engineering lifecycle, with repository evidence. */
function AIWorkflow() {
  const activeSection = useActiveSection(sectionIds, true)
  // Starts on the first tab and keeps the last section while the hero or footer is in view.
  const [activeId, setActiveId] = useState(sectionIds[0])
  useEffect(() => {
    if (activeSection) setActiveId(activeSection)
  }, [activeSection])

  return (
    <div data-cursor-snap>
      <PageHero
        id="ai-workflow-title"
        command="cat ai-workflow.md"
        title="How I Build with AI"
        lead="From requirements and architecture to implementation, debugging, evaluation, and release."
      >
        <p className="mt-5 mb-0 text-[17px] leading-[1.65] text-text-body">
          I use AI as an engineering tool and stay responsible for the result. I define requirements, set architectural
          constraints, provide project context, delegate bounded work, review changes, investigate failures, verify
          behaviour, maintain documentation, and make release decisions. The examples below link to the files, commits,
          tests, and benchmark reports that back them up.
        </p>
      </PageHero>

      {/* Section tabs: an "On this page" label and underlined links, sticky on wide screens. */}
      <nav
        aria-label="AI workflow sections"
        className="z-10 border-b border-foreground/15 bg-surface min-[1440px]:sticky min-[1440px]:top-[var(--header-height)]"
      >
        <div className="section-wrap flex items-center gap-5">
          <span className="hidden shrink-0 items-center self-stretch font-mono text-[13px] font-semibold tracking-[0.08em] text-muted-foreground uppercase min-[900px]:inline-flex">
            On this page
          </span>
          <span aria-hidden="true" className="hidden h-8 w-px shrink-0 bg-foreground/20 min-[900px]:block" />
          <ul className="m-0 flex min-w-0 flex-1 list-none flex-wrap items-center gap-x-6 p-0 min-[1200px]:justify-between">
            {pageLinks.map(([href, label]) => {
              const id = href.slice(1)
              const active = activeId === id
              return (
                <li key={href} className="min-w-0">
                  <a
                    href={href}
                    aria-current={active ? 'location' : undefined}
                    className={cn(
                      'relative inline-flex min-h-14 items-center text-[15px] font-medium whitespace-nowrap no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                      active
                        ? 'text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-primary after:content-[""]'
                        : 'text-foreground hover:text-primary',
                    )}
                  >
                    {label}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </nav>

      <section
        className="section-wrap scroll-mt-[calc(var(--header-height)+4rem)] pt-[clamp(40px,5vw,64px)] pb-[clamp(64px,8vw,104px)]"
        id="overview"
        aria-labelledby="overview-title"
      >
        <SectionHeading
          id="overview-title"
          number="01"
          title="What stays mine"
          aside="AI can draft, explain, and check. It does not own the requirements, technical decisions, or release."
        />
        {/* Human judgement first: three verified cases where checking the evidence changed the outcome. */}
        <div className="grid grid-cols-1 gap-4 min-[900px]:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="rounded-lg border border-foreground/15 bg-surface p-5">
            <h3 className="m-0 text-[1.25rem] leading-[1.2] tracking-[-0.025em]">When human judgement mattered</h3>
            <ul className="m-0 mt-3 grid list-none gap-2.5 p-0">
              {['agent-loop', 'audit-gaps', 'node22-ci'].map((id) => {
                const item = correctionCases.find((study) => study.id === id)!
                return (
                  <li key={id} className="border-t border-foreground/10 pt-2.5 first:border-t-0 first:pt-0">
                    <a
                      href="#corrections"
                      className="text-[15px] leading-[1.55] text-foreground underline decoration-foreground/30 underline-offset-4 hover:text-primary"
                    >
                      {item.title}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
          <div className="rounded-lg border border-foreground/15 bg-surface p-5">
            <h3 className="m-0 text-[1.25rem] leading-[1.2] tracking-[-0.025em]">Four phases, nine stages</h3>
            <ol className="m-0 mt-3 grid list-none gap-2 p-0 text-[15px] leading-[1.55] text-text-body min-[520px]:grid-cols-2">
              {[
                ['Define', 'Understand the problem, requirements, architecture and context'],
                ['Build', 'Bounded AI-assisted implementation with human review'],
                ['Verify', 'Automated tests, security checks and benchmark limits'],
                ['Release', 'Documentation, approval and the release decision'],
              ].map(([phase, text], index) => (
                <li key={phase}>
                  <span className="font-mono text-[13px] text-primary">{String(index + 1).padStart(2, '0')}</span>{' '}
                  <b className="font-semibold text-foreground">{phase}.</b> {text}
                </li>
              ))}
            </ol>
          </div>
        </div>
        <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-4 p-0 min-[640px]:grid-cols-2 min-[1100px]:grid-cols-4">
          {responsibilities.map(({ icon: Icon, title, text }, index) => (
            <li key={title}>
              <Reveal delay={(index % 4) * 0.06}>
                <Card className="h-full gap-4 border-foreground/15 bg-surface py-5 shadow-none">
                  <CardHeader className="gap-3 px-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[13px] text-muted-foreground">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <CardTitle>
                      <h3 className="m-0 text-[clamp(1.25rem,1.7vw,1.45rem)] leading-[1.15] tracking-[-0.025em]">
                        {title}
                      </h3>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="px-5">
                    <p className="m-0 text-base leading-[1.65] text-text-body">{text}</p>
                  </CardContent>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
        <Alert role="note" className="mt-8 border-foreground/15 bg-surface-hover">
          <Info aria-hidden="true" />
          <AlertTitle>Inside this page</AlertTitle>
          <AlertDescription className="text-[15px] leading-[1.7]">
            The rest of this page shows the workflow in practice: a team lifecycle with real skills and agents, a local
            documentation explorer, five documented corrections, measured model trade-offs, verification with limits,
            and security controls. Source links are commit-pinned, and the page makes no live GitHub requests.
          </AlertDescription>
        </Alert>
      </section>

      <section
        className="section-wrap scroll-mt-[calc(var(--header-height)+4rem)] pb-[clamp(64px,8vw,104px)]"
        id="workflow"
        aria-labelledby="workflow-title"
      >
        <SectionHeading
          id="workflow-title"
          number="02"
          title="My engineering workflow"
          aside="Pick a stage to see what I delegate and what I verify myself."
        />
        <DevelopmentLifecycle />
        <Card className="mt-8 border-primary/25 bg-primary/5 py-5 shadow-none">
          <CardContent className="flex flex-wrap items-center gap-x-6 gap-y-4 px-5">
            <p className="m-0 min-w-[min(100%,24rem)] flex-1 text-[15px] leading-[1.65] text-text-body">
              <span className="font-semibold text-foreground">Concrete implementation:</span> Tu-Do’s{' '}
              {reusableSkills.map((skill) => skill.command).join(', ')} skills put this loop into written procedures
              with approval steps before pushing or deleting branches. Inspect their original files below.
            </p>
            <Button asChild className="min-h-11 rounded-full">
              <a href="#skills-and-agents">
                Skills and agents <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </CardContent>
        </Card>
      </section>

      <section
        className="section-wrap scroll-mt-[calc(var(--header-height)+4rem)] pb-[clamp(64px,8vw,104px)]"
        id="explorer"
        aria-labelledby="explorer-title"
      >
        <SectionHeading
          id="explorer-title"
          number="03"
          title="Context engineering and documentation"
          aside="Read reviewed excerpts from the real repository files, pinned to commits."
        />
        <RepositoryExplorer />
      </section>

      <section
        className="section-wrap scroll-mt-[calc(var(--header-height)+4rem)] pb-[clamp(64px,8vw,104px)]"
        id="skills-and-agents"
        aria-labelledby="skills-and-agents-title"
      >
        <SectionHeading
          id="skills-and-agents-title"
          number="04"
          title="Reusable skills and specialized agents"
          aside="From Tu-Do, added in PR #4. Configured definitions are shown as written, not claimed as parallel execution."
        />
        <AgentShowcase />
      </section>

      <section
        className="section-wrap scroll-mt-[calc(var(--header-height)+4rem)] pb-[clamp(64px,8vw,104px)]"
        id="corrections"
        aria-labelledby="corrections-title"
      >
        <SectionHeading
          id="corrections-title"
          number="05"
          title="When AI gets it wrong"
          aside="Five documented cases where I investigated, corrected, or rejected AI-assisted work."
        />
        <FailureCaseStudies />
      </section>

      <section
        className="section-wrap scroll-mt-[calc(var(--header-height)+4rem)] pb-[clamp(64px,8vw,104px)]"
        id="models"
        aria-labelledby="models-title"
      >
        <SectionHeading
          id="models-title"
          number="06"
          title="Model selection and local AI"
          aside="Local inference, hosted coding models, quantization, memory, cost, and privacy."
        />
        <ModelSelection />
      </section>

      <section
        className="section-wrap scroll-mt-[calc(var(--header-height)+4rem)] pb-[clamp(64px,8vw,104px)]"
        id="verification"
        aria-labelledby="verification-title"
      >
        <SectionHeading
          id="verification-title"
          number="07"
          title="Verification, benchmarks, and release controls"
          aside="Numbers stay next to their method and limits. No result is presented without what it cannot prove."
        />
        <VerificationPipeline />
      </section>

      <section
        className="section-wrap scroll-mt-[calc(var(--header-height)+4rem)] pb-[clamp(64px,8vw,104px)]"
        id="security"
        aria-labelledby="security-title"
      >
        <SectionHeading
          id="security-title"
          number="08"
          title="Security and AI boundaries"
          aside="What repository evidence shows, and the limits of each control."
        />
        <SecurityBoundaries />
      </section>

      <section
        className="section-wrap scroll-mt-[calc(var(--header-height)+4rem)] pb-[clamp(88px,10vw,144px)]"
        id="projects"
        aria-labelledby="projects-title"
      >
        <SectionHeading
          id="projects-title"
          number="09"
          title="Real project applications"
          aside="Open a case study for the full story; this is the AI-workflow view of each project."
        />
        <ProjectApplications />
        <p className="mt-8 mb-0 text-[15px] leading-[1.65] text-muted-foreground">
          More engineering writeups are listed under{' '}
          <Link
            to="/writeups"
            className="font-medium text-foreground underline decoration-foreground/35 underline-offset-4 hover:text-primary"
          >
            Writing
          </Link>
          , including the{' '}
          <Link
            to="/writeups/engineering-with-ai-beyond-code-generation"
            className="font-medium text-foreground underline decoration-foreground/35 underline-offset-4 hover:text-primary"
          >
            long-form Traceback AI writeup
          </Link>{' '}
          and the{' '}
          <Link
            to="/writeups/stopping-an-ai-from-inventing-facts"
            className="font-medium text-foreground underline decoration-foreground/35 underline-offset-4 hover:text-primary"
          >
            grounded-message check
          </Link>
          .
        </p>
      </section>
    </div>
  )
}

export default AIWorkflow
