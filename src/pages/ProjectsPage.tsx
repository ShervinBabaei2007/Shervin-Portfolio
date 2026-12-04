import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import PageHero from '@/components/shared/PageHero'
import Reveal from '@/components/shared/Reveal'
import WorkCard from '@/components/shared/WorkCard'
import { facts } from '@/data/facts'
import { earlierProjects, featuredProject, flagshipProjects, listedProjects, type Project } from '@/data/projects'
import { site } from '@/data/site'
import { outlinePill } from '@/lib/surfaces'

// The featured project leads, then the other flagships in the order of projects.ts.
const cards = [featuredProject, ...flagshipProjects.filter((project) => project !== featuredProject)]

const tierLabel = 'm-0 font-mono text-[13px] font-normal tracking-normal text-muted-foreground'
const rowLink =
  'inline-flex min-h-11 items-center gap-1 text-[15px] text-foreground underline decoration-foreground/35 decoration-1 underline-offset-4 transition-colors hover:text-primary hover:decoration-current'

// "March – April 2026" reads as "Mar – Apr 2026" in a short line.
const shortDate = (date: string) =>
  date.replace(/\b(January|February|March|April|June|July|August|September|October|November|December)\b/g, (month) =>
    month.slice(0, 3),
  )

/** Who built it and when, for example "Solo · Mar – Apr 2026" or "Hackathon · Mar 2026 · Top 6 of 36". */
function byline(project: Project) {
  if (project.category === 'Hackathon') return `Hackathon · ${shortDate(project.date)} · ${facts.hackathon.placement}`
  const who = /^solo/i.test(project.role) ? 'Solo' : /^course/i.test(project.role) ? 'Course project' : 'Team'
  return `${who} · ${shortDate(project.date)}`
}

/** One project in the list: its name and byline, what it does and why to look, then the links. */
function ProjectRow({ project }: { project: Project }) {
  const source = project.github ?? project.teamRepo
  return (
    <li
      data-project-card
      className="grid grid-cols-1 gap-x-[clamp(24px,4vw,56px)] gap-y-3 border-t border-foreground/15 py-6 min-[900px]:grid-cols-[minmax(0,17rem)_minmax(0,1fr)_auto]"
    >
      <div>
        <h3 className="m-0 text-[1.25rem] leading-[1.2] tracking-[-0.025em]">{project.name}</h3>
        <p className="mt-1.5 mb-0 font-mono text-[13px] text-muted-foreground">{byline(project)}</p>
      </div>
      <div className="flex min-w-0 flex-col gap-2">
        <p className="m-0 text-base leading-normal text-text-body">{project.tagline}</p>
        {project.worthALook && (
          <p className="m-0 text-[15px] leading-normal text-foreground">
            <span className="font-semibold">Worth a look:</span> {project.worthALook}
          </p>
        )}
        <ul
          className="m-0 flex list-none flex-wrap p-0 text-[14px] text-muted-foreground [&>li:not(:last-child)]:after:px-1.5 [&>li:not(:last-child)]:after:content-['·']"
          aria-label={`${project.name} main tools`}
        >
          {project.mainStack.slice(0, 5).map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </div>
      <div className="flex items-start gap-x-5 max-[899px]:-mt-1">
        <Link to={`/work/${project.slug}`} aria-label={`${project.name} case study`} className={rowLink}>
          Case study <ArrowRight size={15} aria-hidden="true" />
        </Link>
        {source && (
          <a
            href={source}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.name} source code on GitHub`}
            className={rowLink}
          >
            Code <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        )}
      </div>
    </li>
  )
}

/** The Work page: the flagships as picture cards, a list of more projects, then earlier course and practice work. */
function ProjectsPage() {
  return (
    <>
      <PageHero
        id="projects-title"
        command="ls ./work"
        title="Everything I've built"
        lead="The full set, from a client app for the Tri-Cities Chamber of Commerce to a Discord bot. Each one has a case study on what I built, what broke and what I would change."
      />
      <div className="section-wrap pb-[clamp(88px,10vw,144px)]">
        <section aria-label="Main projects" className="border-t border-foreground/15 pt-[clamp(32px,4vw,48px)]">
          <ul className="m-0 grid list-none grid-cols-1 gap-x-[clamp(20px,2.4vw,32px)] gap-y-[clamp(44px,4.5vw,64px)] p-0 min-[1030px]:grid-cols-2">
            {cards.map((project, index) => (
              <li key={project.slug} data-project-card className="min-w-0">
                <WorkCard project={project} index={index} headingLevel="h2" />
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="more-projects-title" className="mt-[clamp(64px,8vw,104px)]">
          <h2 id="more-projects-title" className={tierLabel}>
            More projects · {listedProjects.length}
          </h2>
          <ul className="m-0 mt-4 list-none border-b border-foreground/15 p-0">
            {listedProjects.map((project) => (
              <ProjectRow key={project.slug} project={project} />
            ))}
          </ul>
        </section>

        <section aria-labelledby="earlier-projects-title" className="mt-[clamp(56px,7vw,88px)]">
          <h2 id="earlier-projects-title" className={tierLabel}>
            Earlier projects
          </h2>
          <p className="mt-2 mb-0 text-[15px] text-text-body">Course and practice projects, kept for the record.</p>
          <ul className="m-0 mt-5 grid list-none grid-cols-1 gap-x-[clamp(20px,3vw,40px)] p-0 min-[720px]:grid-cols-2 min-[1030px]:grid-cols-3">
            {earlierProjects.map((project) => (
              <li key={project.slug} data-project-card className="border-b border-foreground/15">
                <Link
                  to={`/work/${project.slug}`}
                  className="group flex min-h-11 items-start justify-between gap-4 py-4 text-[15px] leading-normal text-text-body no-underline"
                >
                  <span>
                    <b className="font-semibold text-foreground transition-colors group-hover:text-primary">
                      {project.name}
                    </b>{' '}
                    · {project.earlierLine}
                  </span>
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="mt-1 flex-none text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <Reveal>
          <div className="mt-[clamp(56px,7vw,88px)] flex flex-wrap items-center justify-between gap-x-6 gap-y-4 rounded-lg bg-surface-hover px-[clamp(20px,3vw,32px)] py-[clamp(20px,2.6vw,28px)]">
            <p className="m-0 text-base text-text-body">Smaller experiments and older repositories live on GitHub.</p>
            <a href={site.github} target="_blank" rel="noreferrer" className={outlinePill}>
              View more on GitHub <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </>
  )
}

export default ProjectsPage
