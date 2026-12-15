import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import Reveal from '@/components/shared/Reveal'
import SectionHeading from '@/components/shared/SectionHeading'

/** A short link to the AI workflow page: no stage list and no repository excerpt on the home page. */
function AIWorkflowSection() {
  return (
    <div className="pt-[clamp(48px,6vw,80px)]">
      <section className="section-wrap" id="ai-workflow-intro" aria-labelledby="ai-workflow-title">
        <SectionHeading id="ai-workflow-title" number="02" title="AI workflow" className="mb-4 border-b-0 pb-0" />
        <Reveal>
          <div>
            <p className="m-0 max-w-[64ch] text-[17px] leading-[1.65] text-text-body">
              I use AI as an engineering tool, not as the author of my work. I define requirements and constraints, keep
              project context in the repository, review every change, and verify results before release. The page shows
              the skills, agents, corrections and benchmarks behind that workflow.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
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
                Documentation explorer
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}

export default AIWorkflowSection
