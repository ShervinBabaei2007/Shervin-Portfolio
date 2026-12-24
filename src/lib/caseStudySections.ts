import type { Project } from '@/data/projects'

/** Every section a case study can have; each is also the section's HTML id. */
export type SectionId =
  | 'what'
  | 'why'
  | 'example'
  | 'walkthrough'
  | 'decisions'
  | 'works'
  | 'built'
  | 'code'
  | 'run'
  | 'feedback'
  | 'tests'
  | 'benchmarks'
  | 'media'
  | 'outcome'

export type CaseStudySection = {
  id: SectionId
  /** The table-of-contents entry. */
  label: string
}

/** The three acts a case study reads as, so the reader always knows which question is being answered. */
export type CaseStudyGroup = {
  id: 'orientation' | 'build' | 'proof'
  /** Shown above the group in the contents list and at the start of the group on the page. */
  label: string
  /** The short version for the phone nav. */
  shortLabel: string
  /** The question this group of sections answers. */
  question: string
  sections: CaseStudySection[]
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
    { id: 'decisions', label: 'Key engineering decisions', show: Boolean(project.decisions?.length) },
    { id: 'works', label: 'Architecture and implementation', show: true },
    { id: 'built', label: 'What I built', show: true },
    { id: 'code', label: 'The code', show: Boolean(project.snippet) },
    { id: 'run', label: 'See it run', show: Boolean(project.terminal) },
    { id: 'feedback', label: 'After testing', show: Boolean(project.feedback) },
    { id: 'tests', label: 'Testing and results', show: Boolean(project.testsProve) },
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

/** The sections grouped into the three acts of a case study; a group with no sections for this project is left out. */
export function caseStudyGroups(project: Project): CaseStudyGroup[] {
  const sections = caseStudySections(project)
  const find = (id: SectionId) => sections.find((section) => section.id === id)
  const pick = (ids: SectionId[]) =>
    ids.map((id) => find(id)).filter((section): section is CaseStudySection => Boolean(section))
  const groups: CaseStudyGroup[] = [
    {
      id: 'orientation',
      label: 'Orientation',
      shortLabel: 'Overview',
      question: 'What is it, who is it for, and what problem does it solve?',
      sections: pick(['what', 'why', 'example', 'walkthrough']),
    },
    {
      id: 'build',
      label: 'Decisions and implementation',
      shortLabel: 'Build',
      question: 'What did I decide, how does it work, and what did I build?',
      sections: pick(['decisions', 'works', 'built', 'code', 'run']),
    },
    {
      id: 'proof',
      label: 'Proof and reflection',
      shortLabel: 'Proof',
      question: 'What shows it works, and what would I change?',
      sections: pick(['feedback', 'tests', 'benchmarks', 'media', 'outcome']),
    },
  ]
  return groups.filter((group) => group.sections.length > 0)
}

/** On a phone the reference-heavy sections fold behind one button; the story sections stay open. */
export const foldedOnPhone: ReadonlySet<SectionId> = new Set(['code', 'run', 'tests', 'benchmarks', 'media'])
