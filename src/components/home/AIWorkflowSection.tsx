import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Reveal from '@/components/shared/Reveal'

const secondaryLink =
  'inline-flex min-h-11 items-center text-control text-foreground underline decoration-foreground/35 decoration-1 underline-offset-4 transition-colors hover:text-primary hover:decoration-current active:text-primary'

/** The AI workflow preview: a two-column band with the workflow story on the left and one release-review example on the right. */
function AIWorkflowSection() {
  return (
    <div className="pt-[clamp(56px,7vw,96px)]">
      <section
        className="section-wrap border-t border-foreground/15 pt-[clamp(28px,3.5vw,44px)]"
        id="ai-workflow-intro"
        aria-labelledby="ai-workflow-title"
      >
        <Reveal>
          <div className="grid grid-cols-1 items-start gap-x-[clamp(40px,6vw,96px)] gap-y-10 min-[900px]:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            <div>
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-label text-muted-foreground">02</span>
                <h2
                  id="ai-workflow-title"
                  className="m-0 text-[clamp(2.25rem,4.2vw,3.125rem)] leading-[1.02] tracking-[-0.04em]"
                >
                  How I build with AI
                </h2>
              </div>
              <p className="mt-5 mb-0 w-fit max-w-full text-[clamp(1.0625rem,1.3vw,1.1875rem)] leading-[1.55] text-text-body min-[1120px]:text-justify min-[1120px]:[text-align-last:justify]">
                <span className="block">I define the requirements, review changes, and verify what ships.</span>
                <span className="block">I use AI to explore ideas and implement clear, well-scoped tasks.</span>
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  to="/ai-workflow"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-control font-medium text-background no-underline transition-colors hover:bg-primary-fill hover:text-primary-foreground active:bg-primary-fill-active active:text-primary-foreground motion-safe:active:scale-[0.98]"
                >
                  See how I build with AI <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/ai-workflow#explorer" className={secondaryLink}>
                  Documentation explorer
                </Link>
              </div>
            </div>

            <aside
              className="rounded-xl border border-foreground/15 bg-surface p-[clamp(24px,2.6vw,32px)]"
              aria-label="Release review example"
            >
              <p className="m-0 font-mono text-label tracking-[0.08em] text-primary uppercase">
                Traceback · Release review
              </p>
              <h3 className="mt-3 mb-0 text-[clamp(1.4rem,2.2vw,1.75rem)] leading-[1.15] tracking-[-0.03em]">
                I caught three gaps before release.
              </h3>
              <p className="mt-3 mb-0 text-control leading-[1.6] text-text-body">
                I checked the completed plan against the code, tests, and build output.
              </p>
              <div className="my-5 border-t border-foreground/15" />
              <Link to="/ai-workflow#corrections" className={secondaryLink}>
                See what I found <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </Reveal>
      </section>
    </div>
  )
}

export default AIWorkflowSection
