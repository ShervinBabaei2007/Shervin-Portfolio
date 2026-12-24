import { Link } from 'react-router'
import ResponsiveImage from '@/components/shared/ResponsiveImage'
import Reveal from '@/components/shared/Reveal'
import SectionHeading from '@/components/shared/SectionHeading'
import WorkCard, { WorkAccomplishments, WorkTools } from '@/components/shared/WorkCard'
import { featuredProject, flagshipProjects, projects } from '@/data/projects'
import { cn } from '@/lib/utils'

// The home page features the top project and the next two flagships; the rest are on the Projects page.
const others = flagshipProjects.filter((project) => project !== featuredProject).slice(0, 2)

const allLink =
  'inline-flex min-h-11 items-center gap-1.5 font-mono text-label text-foreground underline decoration-foreground/35 decoration-1 underline-offset-4 transition-colors hover:text-primary hover:decoration-current active:text-primary'

const featuredLink =
  'relative z-[3] inline-flex min-h-11 items-center gap-1 text-control text-foreground underline decoration-foreground/35 decoration-1 underline-offset-4 transition-colors hover:text-primary hover:decoration-current active:text-primary'

/**
 * The featured project in a framed card: its cover fills the stage, then the name, one line, my part, the tools and
 * the links. Without a cover it falls back to the whole screenshot on a tinted stage.
 */
function FeaturedWork() {
  const project = featuredProject
  const cover = project.cover
  const shot = project.evidence ?? project.screenshots?.[0]
  const source = project.github ?? project.teamRepo
  const liveLabel = project.access?.cta ?? (project.access?.kind === 'account' ? project.access.note : 'Live app')
  const liveName =
    project.access?.note && project.access.note !== liveLabel
      ? `${liveLabel} (${project.name} live app: ${project.access.note})`
      : `${liveLabel} (${project.name} live app)`
  return (
    <div className="group relative grid grid-cols-1 overflow-hidden rounded-md border border-border text-foreground min-[1240px]:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
      <div
        className={cn(
          'overflow-hidden bg-stage-1',
          cover ? 'relative aspect-[16/9] bg-stage-1' : 'flex items-center justify-center p-[clamp(16px,2.5vw,32px)]',
        )}
      >
        {cover ? (
          <ResponsiveImage
            src={cover.src}
            alt={cover.alt}
            sizes="(min-width: 1240px) 720px, 92vw"
            className="absolute inset-0 size-full object-contain"
          />
        ) : (
          shot && (
            <ResponsiveImage
              src={shot.src}
              alt={shot.alt}
              sizes="(min-width: 1240px) 720px, 92vw"
              className="h-auto w-full rounded-md shadow-[0_30px_60px_-30px_rgb(27_26_24/0.45)]"
            />
          )
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-4 bg-card p-[clamp(24px,3vw,44px)] min-[1240px]:gap-2 min-[1240px]:p-[clamp(20px,1.6vw,28px)]">
        <p className="m-0 font-mono text-label text-muted-foreground">
          {project.featured} · {project.date}
        </p>
        <h3 className="m-0 text-[clamp(2rem,3vw,2.375rem)] leading-[1.05] tracking-[-0.04em]">
          <Link
            to={`/work/${project.slug}`}
            data-cursor="view"
            className="text-foreground no-underline transition-colors group-hover:text-primary after:absolute after:inset-0 after:z-[1] after:content-[''] hover:text-primary focus-visible:text-primary focus-visible:outline-none focus-visible:after:rounded-md focus-visible:after:outline-2 focus-visible:after:outline-offset-[-2px] focus-visible:after:outline-focus-ring active:text-primary"
          >
            {project.name}
          </Link>
        </h3>
        <p className="m-0 max-w-[46ch] text-body leading-normal text-foreground">{project.tagline}</p>
        {project.cardPart && (
          <p className="m-0 max-w-[52ch] text-control leading-normal text-text-body">
            <span className="font-semibold text-foreground">My part:</span> {project.cardPart}
          </p>
        )}
        <WorkAccomplishments project={project} className="mt-1" />
        <div className="border-t border-dashed border-border pt-4 font-mono min-[1240px]:pt-2 [&_ul]:text-label">
          <WorkTools project={project} />
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-x-5 pt-4 min-[1240px]:pt-0">
          <Link to={`/work/${project.slug}`} aria-label={`${project.name} case study`} className={featuredLink}>
            Case study <span aria-hidden="true">→</span>
          </Link>
          {project.cardLink && (
            <Link to={project.cardLink.href} className={featuredLink}>
              {project.cardLink.label}
              <span className="sr-only"> for {project.name}</span>
            </Link>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" aria-label={liveName} className={featuredLink}>
              {liveLabel}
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
        large
        aside={
          <Link to="/projects" className={allLink}>
            All {projects.length} projects <span aria-hidden="true">→</span>
          </Link>
        }
      />
      <Reveal>
        <FeaturedWork />
      </Reveal>
      <div className="mt-[clamp(56px,6vw,88px)] grid grid-cols-1 gap-x-[clamp(20px,2.4vw,32px)] gap-y-[clamp(44px,4.5vw,64px)] min-[720px]:grid-cols-2">
        {others.map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.1}>
            <div className="h-full min-w-0">
              <WorkCard project={project} index={index} brief />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default WorkSection
