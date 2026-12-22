import type { Project } from '@/data/projects'

/** Every section a case study can have; each is also the section's HTML id. */
export type SectionId =
  | 'what'
  | 'why'
  | 'example'
  | 'walkthrough'
  | 'works'
  | 'built'
  | 'feedback'
  | 'code'
  | 'run'
  | 'tests'
  | 'benchmarks'
  | 'media'
  | 'outcome'

export type CaseStudySection = {
  id: SectionId
  /** The table-of-contents entry. */
  label: string
}

/**
 * The sections a case study has, in reading order. A project only gets the sections it has content for, so this
 * is the one place that decides which exist: the table of contents and the page body both read this list, and the
 * page keeps one renderer per `SectionId`, so an id can neither be listed without a section nor rendered without a
 * table-of-contents entry.
 */
export function caseStudySections(project: Project): CaseStudySection[] {
  const hasMedia = Boolean(project.video || project.screenshots || project.illustration)
  const sections: (CaseStudySection & { show: boolean })[] = [
    { id: 'what', label: project.overviewTitle ?? 'What it is', show: Boolean(project.overview) },
    { id: 'why', label: 'Why I built it', show: Boolean(project.why) },
    { id: 'example', label: project.evidence?.title ?? '', show: Boolean(project.evidence) },
    // Behind a sign-in the walkthrough leads the page above this list instead.
    {
      id: 'walkthrough',
      label: project.walkthroughLabel ?? 'See it without an account',
      show: Boolean(project.walkthrough) && project.access?.kind !== 'account',
    },
    { id: 'works', label: 'How it works', show: true },
    { id: 'built', label: 'What I built', show: true },
    { id: 'feedback', label: 'After testing', show: Boolean(project.feedback) },
    { id: 'code', label: 'The code', show: Boolean(project.snippet) },
    { id: 'run', label: 'See it run', show: Boolean(project.terminal) },
    { id: 'tests', label: 'What the tests prove', show: Boolean(project.testsProve) },
    { id: 'benchmarks', label: project.benchmarks?.title ?? 'Benchmarks', show: Boolean(project.benchmarks) },
    {
      id: 'media',
      label: project.video
        ? project.screenshots
          ? 'Video and screens'
          : 'Video'
        : project.screenshots
          ? 'Screens'
          : 'Illustration',
      show: hasMedia,
    },
    { id: 'outcome', label: 'Outcome, limits and lessons', show: true },
  ]
  return sections.filter((section) => section.show).map(({ id, label }) => ({ id, label }))
}
