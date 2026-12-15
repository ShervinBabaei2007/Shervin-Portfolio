import { Link } from 'react-router'
import { ArrowRight, Bot, FileCheck2, GitBranch, ShieldCheck } from 'lucide-react'
import Reveal from '@/components/shared/Reveal'
import SectionHeading from '@/components/shared/SectionHeading'

const capabilities = [
  {
    icon: GitBranch,
    title: 'Requirements and context',
    text: 'Plans, decisions, and repository instructions kept in files so work resumes without losing reasoning.',
  },
  {
    icon: Bot,
    title: 'Skills and agents',
    text: 'Four reusable skills and eight specialized agents from a six-person client project, with approval steps before publishing.',
  },
  {
    icon: FileCheck2,
    title: 'Supervision and correction',
    text: 'A documented agent loop caught by checking Git and artifacts, plus requirements audits and benchmark limitations kept visible.',
  },
  {
    icon: ShieldCheck,
    title: 'Verification and boundaries',
    text: 'Tests, holdouts, schema checks, deterministic fallbacks, and documented permission limits before anything ships.',
  },
] as const

/** A compact introduction to the AI workflow page: four capabilities and one prominent link. */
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
          <ul className="m-0 mt-6 grid list-none grid-cols-1 gap-4 p-0 min-[700px]:grid-cols-2 min-[1080px]:grid-cols-4">
            {capabilities.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex flex-col gap-2 rounded-xl border border-foreground/15 bg-surface p-4">
                <Icon size={20} aria-hidden="true" className="text-primary" />
                <h3 className="m-0 text-[1.125rem] leading-tight font-semibold tracking-[-0.02em]">{title}</h3>
                <p className="m-0 text-[15px] leading-[1.55] text-text-body">{text}</p>
              </li>
            ))}
          </ul>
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
