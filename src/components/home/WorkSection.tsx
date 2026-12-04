import { Link } from 'react-router'
import ResponsiveImage from '@/components/shared/ResponsiveImage'
import Reveal from '@/components/shared/Reveal'
import SectionHeading from '@/components/shared/SectionHeading'
import WorkCard, { WorkTools } from '@/components/shared/WorkCard'
import { featuredProject, flagshipProjects, projects, spotlightProjects } from '@/data/projects'

// The featured project runs wide; the other flagships follow in the order of projects.ts.
const others = flagshipProjects.filter((project) => project !== featuredProject)

const allLink =
  'inline-flex min-h-11 items-center gap-1.5 font-mono text-[13px] text-foreground underline decoration-foreground/35 decoration-1 underline-offset-4 transition-colors hover:text-primary hover:decoration-current'

const featuredLink =
  'relative z-[3] inline-flex min-h-11 items-center gap-1 text-[15px] text-foreground underline decoration-foreground/35 decoration-1 underline-offset-4 transition-colors hover:text-primary hover:decoration-current'

/**
 * The featured project in a framed card: the whole screenshot on a tinted stage, then the name, one line, my part,
 * the tools and the links.
 */
function FeaturedWork() {
  const project = featuredProject
  const shot = project.evidence ?? project.screenshots?.[0]
  const source = project.github ?? project.teamRepo
  return (
    <div className="group relative grid grid-cols-1 overflow-hidden rounded-md border border-border text-foreground min-[1030px]:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      {/* The screenshot is shown whole, not cropped, so the card shows the full step it is about. */}
      <div className="flex items-center justify-center bg-stage-1 p-[clamp(16px,2.5vw,32px)]">
        {shot && (
          <ResponsiveImage
            src={shot.src}
            alt={shot.alt}
            sizes="(min-width: 1100px) 640px, 92vw"
            className="h-auto w-full rounded-md shadow-[0_30px_60px_-30px_rgb(27_26_24/0.45)]"
          />
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-4 bg-card p-[clamp(24px,3vw,44px)]">
        <p className="m-0 font-mono text-[13px] text-muted-foreground">
          {project.featured} · {project.date}
        </p>
        <h3 className="m-0 text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.05] tracking-[-0.04em]">
          <Link
            to={`/work/${project.slug}`}
            data-cursor="view"
            className="text-foreground no-underline transition-colors group-hover:text-primary after:absolute after:inset-0 after:z-[1] after:content-[''] hover:text-primary focus-visible:text-primary focus-visible:outline-none focus-visible:after:rounded-md focus-visible:after:outline-2 focus-visible:after:outline-offset-[-2px] focus-visible:after:outline-focus-ring"
          >
            {project.name}
          </Link>
        </h3>
        <p className="m-0 max-w-[46ch] text-[17px] leading-normal text-foreground">{project.tagline}</p>
        {project.cardPart && (
          <p className="m-0 max-w-[52ch] text-[15px] leading-normal text-text-body">
            <span className="font-semibold text-foreground">My part:</span> {project.cardPart}
          </p>
        )}
        <div className="border-t border-dashed border-border pt-4 font-mono [&_ul]:text-[13px]">
          <WorkTools project={project} />
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-x-5 pt-4">
          <Link to={`/work/${project.slug}`} aria-label={`${project.name} case study`} className={featuredLink}>
            Case study <span aria-hidden="true">→</span>
          </Link>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open the ${project.name} live app${project.access ? ` (${project.access.note})` : ''}`}
              className={featuredLink}
            >
              {project.access?.cta ?? 'Live app'}
            </a>
          )}
          {source && (
            <a
              href={source}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.name} source code on GitHub`}
              className={featuredLink}
            >
              {project.github ? 'Code' : 'Team repo'}
            </a>
          )}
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
