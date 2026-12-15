import { ArrowRight, ArrowUpRight, Github } from 'lucide-react'
import { Link } from 'react-router'
import { projectApplications } from '@/data/ai-workflow/benchmarks'
import { findProject } from '@/data/projects'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

/** Traceback and Tu-Do: the two main project examples, with links to case studies, writeups and code. */
function ProjectApplications() {
  const examples = projectApplications.filter(({ slug }) => ['traceback', 'tu-do'].includes(slug))
  return (
    <ul className="m-0 mt-8 grid list-none gap-4 p-0 min-[820px]:grid-cols-2">
      {examples.map((application) => {
        const project = findProject(application.slug)
        const repo = project?.github ?? project?.teamRepo
        const external = !application.extra.href.startsWith('/')
        return (
          <li key={application.slug} className="min-w-0">
            <Card className="flex h-full flex-col gap-4 border-foreground/15 bg-surface py-5 shadow-none">
              <CardHeader className="gap-1.5 px-5">
                <CardTitle>
                  <h3 className="m-0 font-display text-[clamp(1.35rem,2vw,1.6rem)] leading-tight font-semibold tracking-[-0.025em]">
                    {project?.name ?? application.slug}
                  </h3>
                </CardTitle>
                <CardDescription className="font-mono text-[13px] leading-[1.5] text-primary">
                  {application.role}
                </CardDescription>
              </CardHeader>
              <CardContent className="px-5">
                <ul className="m-0 grid list-disc gap-1.5 pl-5 text-[15px] leading-[1.6] text-text-body">
                  {application.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="mt-auto flex flex-wrap items-center gap-2 border-t border-foreground/10 px-5 pt-4">
                <Button asChild className="min-h-10 rounded-full">
                  <Link to={`/work/${application.slug}`}>
                    Case study <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="min-h-10 rounded-full">
                  <a href={application.extra.href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                    {application.extra.label}
                    {external ? <ArrowUpRight aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
                    {external && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </Button>
                {repo && (
                  <Button asChild variant="outline" className="min-h-10 rounded-full">
                    <a
                      href={repo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project?.name ?? application.slug} repository on GitHub`}
                    >
                      <Github aria-hidden="true" /> Code
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </Button>
                )}
              </CardFooter>
            </Card>
          </li>
        )
      })}
    </ul>
  )
}

export default ProjectApplications
