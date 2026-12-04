import { Link } from 'react-router'
import Reveal from '@/components/shared/Reveal'
import SectionHeading from '@/components/shared/SectionHeading'
import WorkCard, { WorkLinks, WorkStage, WorkTools } from '@/components/shared/WorkCard'
import { featuredProject, flagshipProjects, projects, spotlightProjects } from '@/data/projects'

// The featured project runs wide; the other flagships follow in the order of projects.ts.
const others = flagshipProjects.filter((project) => project !== featuredProject)

const allLink =
  'inline-flex min-h-11 items-center gap-1.5 font-mono text-[13px] text-foreground underline decoration-foreground/35 decoration-1 underline-offset-4 transition-colors hover:text-primary hover:decoration-current'

/** The featured project: a large picture beside its name, one line, a few proof points, the tools and the links. */
function FeaturedWork() {
  const project = featuredProject
  return (
    <div className="group relative grid grid-cols-1 items-center gap-x-[clamp(32px,4vw,64px)] gap-y-6 text-foreground min-[1030px]:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <WorkStage project={project} index={1} screenshot={project.screenshots?.[0]} />
      <div className="flex min-w-0 flex-col gap-4">
        <p className="m-0 font-mono text-[13px] tracking-[0.04em] text-muted-foreground">Featured project</p>
        <h3 className="m-0 text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.05] tracking-[-0.04em]">
          <Link
            to={`/work/${project.slug}`}
            data-cursor="view"
            className="text-foreground no-underline transition-colors group-hover:text-primary after:absolute after:inset-0 after:z-[1] after:content-[''] hover:text-primary focus-visible:outline-none focus-visible:after:rounded-md focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-focus-ring"
          >
            {project.name}
          </Link>
        </h3>
        <p className="m-0 max-w-[46ch] text-[17px] leading-normal text-text-body">{project.tagline}</p>
        {project.featured && (
          <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[15px] leading-normal text-foreground">
            {project.featured.map((point) => (
              <li key={point} className="flex gap-3">
                <span aria-hidden="true" className="text-muted-foreground">
                  —
                </span>
                {point}
              </li>
            ))}
          </ul>
        )}
        <WorkTools project={project} limit={6} />
        <div className="pt-2">
          <WorkLinks project={project} />
        </div>
      </div>
    </div>
  )
}

/** Selected work: the featured project, the other flagships in a row, then a few more names. */
function WorkSection() {
  return (
    <section className="section-wrap pt-[clamp(24px,3vw,40px)]" id="work" aria-labelledby="work-title">
      <SectionHeading
        id="work-title"
        number="01"
        title="Selected work"
        aside={
          <Link to="/projects" className={allLink}>
            All {projects.length} projects <span aria-hidden="true">→</span>
          </Link>
        }
      />
      <Reveal>
        <FeaturedWork />
      </Reveal>
      <div className="mt-[clamp(56px,6vw,88px)] grid grid-cols-1 gap-x-[clamp(20px,2.4vw,32px)] gap-y-[clamp(44px,4.5vw,64px)] min-[720px]:grid-cols-2 min-[1030px]:grid-cols-3">
        {others.map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.1}>
            <div className="h-full min-w-0">
              <WorkCard project={project} index={index} brief />
            </div>
          </Reveal>
        ))}
      </div>
      {/* The two names stay together on one line; on a phone the label sits on its own line above them. */}
      <p className="mt-[clamp(24px,3vw,32px)] mb-0 flex flex-wrap items-center gap-x-4 gap-y-0 text-[15px] text-muted-foreground">
        <span className="font-mono text-[13px] max-[620px]:basis-full">Also built:</span>
        <span className="flex gap-x-4 whitespace-nowrap">
          {spotlightProjects.map((project) => (
            <Link
              key={project.slug}
              to={`/work/${project.slug}`}
              className="inline-flex min-h-11 items-center text-foreground underline decoration-1 underline-offset-4 hover:text-primary"
            >
              {project.name}
            </Link>
          ))}
        </span>
      </p>
    </section>
  )
}

export default WorkSection
