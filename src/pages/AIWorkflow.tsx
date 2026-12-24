import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { ChevronDown, ClipboardList, FileCheck2, GitBranch, ShieldCheck } from 'lucide-react'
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
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { correctionCases } from '@/data/ai-workflow/case-studies'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useScrollActiveChip } from '@/hooks/useScrollActiveChip'
import { cn } from '@/lib/utils'

const phases = [
  {
    icon: ClipboardList,
    title: 'Define',
    text: 'Understand the problem, choose the requirements and architecture, and keep project context in the repository.',
  },
  {
    icon: GitBranch,
    title: 'Build',
    text: 'Delegate bounded tasks to AI, review each change, and keep the work small and testable.',
  },
  {
    icon: FileCheck2,
    title: 'Verify',
    text: 'Run tests, benchmarks and builds, and check each claim against the evidence.',
  },
  {
    icon: ShieldCheck,
    title: 'Release',
    text: 'Document the limits, confirm the result, and make the release decision.',
  },
] as const

const pageLinks = [
  ['#overview', 'The workflow'],
  ['#corrections', 'Correction cases'],
  ['#verification', 'Verification'],
  ['#projects', 'Project examples'],
  ['#explorer', 'Technical documentation'],
] as const
const sectionIds = pageLinks.map(([href]) => href.slice(1))

const featuredCaseIds = ['agent-loop', 'audit-gaps', 'node22-ci']
const featuredCases = correctionCases.filter((study) => featuredCaseIds.includes(study.id))
const otherCases = correctionCases.filter((study) => !featuredCaseIds.includes(study.id))

/** A native disclosure for supporting material, closed until an engineer opens it. */
function DocDisclosure({
  id,
  title,
  summary,
  children,
}: {
  id?: string
  title: string
  summary: string
  children: ReactNode
}) {
  return (
    <details
      id={id}
      className="group scroll-mt-[calc(var(--header-height)+4rem)] overflow-hidden rounded-xl border border-foreground/15 bg-surface transition-colors open:border-primary/30 open:bg-card hover:border-foreground/30"
    >
      <summary className="flex min-h-[72px] cursor-pointer list-none flex-wrap items-center justify-between gap-3 px-5 py-4 transition-colors group-open:bg-card hover:bg-surface-hover group-open:hover:bg-card active:bg-surface-hover [&::-webkit-details-marker]:hidden">
        <span className="min-w-0">
          <span className="block font-display text-[clamp(1.15rem,1.7vw,1.35rem)] leading-tight font-semibold tracking-[-0.02em] text-foreground">
            {title}
          </span>
          <span className="mt-1 block text-control leading-[1.55] text-text-body">{summary}</span>
        </span>
        <span className="flex flex-none items-center gap-1.5 rounded-full border border-foreground/20 bg-surface-hover px-3 py-1.5 font-mono text-label text-foreground group-open:border-primary/30 group-open:bg-primary/10 group-open:text-primary">
          <span className="group-open:hidden">Open</span>
          <span className="hidden group-open:inline">Close</span>
          <ChevronDown
            size={14}
            aria-hidden="true"
            className="transition-transform group-open:rotate-180 motion-reduce:transition-none"
          />
        </span>
      </summary>
      <div className="border-t border-foreground/15 p-[clamp(16px,2.4vw,28px)]">{children}</div>
    </details>
  )
}

/** The dedicated /ai-workflow page: five sections on how I use AI as an engineering tool. */
function AIWorkflow() {
  const activeSection = useActiveSection(sectionIds, true)
  // Starts on the first tab and keeps the last section while the hero or footer is in view.
  const [activeId, setActiveId] = useState(sectionIds[0])
  useEffect(() => {
    if (activeSection) setActiveId(activeSection)
  }, [activeSection])
  // On a phone the tab strip scrolls sideways to keep the active chip in view.
  const tabsRef = useRef<HTMLUListElement>(null)
  useScrollActiveChip(tabsRef, activeId)

  return (
    <div data-cursor-snap>
      <PageHero
        id="ai-workflow-title"
        command="cat ai-workflow.md"
        title="How I Build with AI"
        lead={
          <span className="block max-w-[56rem]">
            I use AI as an assistant for code, tests and docs, and I still own what ships. Here is the workflow I
            follow, three times it went wrong on Traceback, and what I checked and changed.
          </span>
        }
      />

      {/* Section tabs: on phones a swipeable row of chips that glides to keep the section being read in view, and
          on wider screens underlined links. Sticky on every screen so long sections stay reachable. */}
      <nav
        aria-label="AI workflow sections"
        className="sticky top-[var(--header-height)] z-10 border-b border-foreground/15 bg-background/95 backdrop-blur"
      >
        <div className="section-wrap flex items-center gap-5">
          <span className="hidden shrink-0 items-center self-stretch font-mono text-label font-semibold tracking-[0.08em] text-muted-foreground uppercase min-[900px]:inline-flex">
            On this page
          </span>
          <span aria-hidden="true" className="hidden h-8 w-px shrink-0 bg-foreground/20 min-[900px]:block" />
          <ul
            ref={tabsRef}
            className="m-0 -mx-[var(--gutter)] scrollbar-none flex min-w-0 flex-1 list-none items-center gap-2 overflow-x-auto overscroll-x-contain p-0 px-[var(--gutter)] py-2 min-[900px]:mx-0 min-[900px]:flex-wrap min-[900px]:gap-x-6 min-[900px]:gap-y-0 min-[900px]:overflow-visible min-[900px]:px-0 min-[900px]:py-0 min-[1200px]:justify-between"
          >
            {pageLinks.map(([href, label]) => {
              const id = href.slice(1)
              const active = activeId === id
              return (
                <li key={href} className="min-w-0 shrink-0">
                  <a
                    href={href}
                    data-section={id}
                    aria-current={active ? 'location' : undefined}
                    className={cn(
                      'relative inline-flex min-h-11 items-center rounded-full border px-3.5 text-label leading-none font-medium whitespace-nowrap no-underline transition-[background-color,border-color,color,box-shadow,scale] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-safe:active:scale-[0.97]',
                      active
                        ? 'border-primary-fill bg-primary-fill text-primary-foreground shadow-[0_8px_18px_-10px_color-mix(in_srgb,var(--color-primary-fill)_85%,transparent)]'
                        : 'border-foreground/15 bg-surface text-foreground hover:border-primary/40 hover:bg-primary/5 hover:text-primary active:bg-primary/10',
                      'min-[900px]:min-h-14 min-[900px]:rounded-none min-[900px]:border-0 min-[900px]:bg-transparent min-[900px]:px-0 min-[900px]:text-control min-[900px]:shadow-none min-[900px]:active:scale-100',
                      active
                        ? 'min-[900px]:text-primary min-[900px]:after:absolute min-[900px]:after:inset-x-0 min-[900px]:after:bottom-0 min-[900px]:after:h-0.5 min-[900px]:after:rounded-full min-[900px]:after:bg-primary min-[900px]:after:content-[""]'
                        : 'min-[900px]:text-foreground min-[900px]:hover:border-0 min-[900px]:hover:bg-transparent min-[900px]:hover:text-primary min-[900px]:active:bg-transparent',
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
        className="section-wrap scroll-mt-[calc(var(--header-height)+4rem)] pt-[clamp(40px,5vw,72px)] pb-[clamp(64px,8vw,104px)]"
        id="overview"
        aria-labelledby="overview-title"
      >
        <SectionHeading
          id="overview-title"
          number="01"
          title="The workflow"
          aside="The four stages I follow: define, build, verify and release."
        />
        <ol className="m-0 grid list-none grid-cols-1 gap-4 p-0 min-[640px]:grid-cols-2 min-[1100px]:grid-cols-4">
          {phases.map(({ icon: Icon, title, text }, index) => (
            <li key={title}>
              <Reveal delay={(index % 4) * 0.06}>
                <Card className="h-full gap-4 border-foreground/15 bg-surface py-5 shadow-none">
                  <CardHeader className="gap-3 px-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <span className="font-mono text-label text-muted-foreground">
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
        </ol>
      </section>

      <section
        className="section-wrap scroll-mt-[calc(var(--header-height)+4rem)] pb-[clamp(64px,8vw,104px)]"
        id="corrections"
        aria-labelledby="corrections-title"
      >
        <SectionHeading
          id="corrections-title"
          number="02"
          title="When AI got it wrong"
          aside="Three real mistakes I caught on Traceback, and how I handled them."
        />
        <FailureCaseStudies cases={featuredCases} />
      </section>

      <section
        className="section-wrap scroll-mt-[calc(var(--header-height)+4rem)] pb-[clamp(64px,8vw,104px)]"
        id="verification"
        aria-labelledby="verification-title"
      >
        <SectionHeading
          id="verification-title"
          number="03"
          title="Verification"
          aside="Tests, evaluations, and what each one can prove."
        />
        <VerificationPipeline />
      </section>

      <section
        className="section-wrap scroll-mt-[calc(var(--header-height)+4rem)] pb-[clamp(64px,8vw,104px)]"
        id="projects"
        aria-labelledby="projects-title"
      >
        <SectionHeading
          id="projects-title"
          number="04"
          title="Project examples"
          aside="Traceback and Tu-Do, from first requirements to release."
        />
        <ProjectApplications />
        <p className="mt-8 mb-0 text-control leading-[1.65] text-muted-foreground">
          More engineering writeups are listed under{' '}
          <Link
            to="/writeups"
            className="font-medium text-foreground underline decoration-foreground/35 underline-offset-4 hover:text-primary active:text-primary"
          >
            Writing
          </Link>
          , including the{' '}
          <Link
            to="/writeups/engineering-with-ai-beyond-code-generation"
            className="font-medium text-foreground underline decoration-foreground/35 underline-offset-4 hover:text-primary active:text-primary"
          >
            long-form Traceback AI writeup
          </Link>{' '}
          and the{' '}
          <Link
            to="/writeups/stopping-an-ai-from-inventing-facts"
            className="font-medium text-foreground underline decoration-foreground/35 underline-offset-4 hover:text-primary active:text-primary"
          >
            grounded-message check
          </Link>
          .
        </p>
      </section>

      <section
        className="section-wrap scroll-mt-[calc(var(--header-height)+4rem)] pb-[clamp(88px,10vw,144px)]"
        id="explorer"
        aria-labelledby="explorer-title"
      >
        <SectionHeading
          id="explorer-title"
          number="05"
          title="Technical documentation"
          aside="Expandable material for engineers who want the details."
        />
        <div className="mt-8 grid gap-4">
          <DocDisclosure
            id="documentation-explorer"
            title="Documentation explorer"
            summary="Read reviewed excerpts from the real repository files, pinned to commits."
          >
            <RepositoryExplorer />
          </DocDisclosure>
          <DocDisclosure
            id="workflow"
            title="Nine-stage workflow"
            summary="Pick a stage to see what I delegate and what I verify myself."
          >
            <DevelopmentLifecycle />
          </DocDisclosure>
          <DocDisclosure
            id="skills-and-agents"
            title="Reusable skills and specialized agents"
            summary="Four Tu-Do skills and eight configured agents, with their original files."
          >
            <AgentShowcase />
          </DocDisclosure>
          <DocDisclosure
            id="models"
            title="Model selection and local AI"
            summary="Local inference, hosted models, memory, cost, and privacy."
          >
            <ModelSelection />
          </DocDisclosure>
          <DocDisclosure
            id="security"
            title="Security and AI boundaries"
            summary="Repository-backed controls, and what each one does not guarantee."
          >
            <SecurityBoundaries />
          </DocDisclosure>
          <DocDisclosure
            title="Two more correction cases"
            summary="An invalid HTML nesting bug caught by tests, and theme switching reported by a client."
          >
            <FailureCaseStudies cases={otherCases} />
          </DocDisclosure>
        </div>
      </section>
    </div>
  )
}

export default AIWorkflow
