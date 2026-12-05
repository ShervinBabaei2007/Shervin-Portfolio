import { site } from './site'
import { facts } from './facts'

/** A labelled link on the resume. */
export type ResumeLink = { label: string; href: string }

/** One project entry in the resume's projects section. */
export type ResumeProject = {
  name: string
  detail?: string
  links?: ResumeLink[]
  date: string
  /** The main tools, shown after the role on one quiet line. */
  stack: string
  role?: string
  bullets: string[]
}

/*
 * The /resume page. Keep it word for word with public/Shervin-Babaei-Resume.pdf, which is now made
 * outside this repo (`npm run resume:pdf` would overwrite it with a print of this page).
 * Every bullet matches the code and commit history of the linked repo.
 * Only list a skill if you can point to a project that uses it, and label coursework as coursework.
 */
export const resume = {
  name: site.name,
  title: 'Full-Stack Developer',
  location: site.location,
  links: [
    { label: 'Email', href: `mailto:${site.email}` },
    { label: 'Portfolio', href: site.url },
    { label: 'GitHub', href: site.github },
    { label: 'LinkedIn', href: site.linkedin },
  ] satisfies ResumeLink[],
  projects: [
    {
      name: 'Tu-Do',
      detail: 'Sponsorship tracker for the Tri-Cities Chamber of Commerce',
      links: [
        { label: 'Code', href: 'https://github.com/Tinabcit/IDSP-3380-Group-6' },
        { label: 'Case study', href: `${site.url}/work/tu-do` },
      ],
      date: 'Sep – Dec 2026',
      stack: 'Next.js, React, TypeScript, Vitest',
      role: 'Lead Developer, BCIT client project',
      bullets: [
        'Led development on a six-person team, organizing work into phases and coordinating changes through Git branches and pull requests.',
        'Reworked the React task review dialog to open after contract uploads so staff could edit, accept or dismiss suggestions before adding tasks to the calendar.',
        'Wrote Vitest unit tests to verify that completing a payment or its calendar task keeps both records in sync.',
        'Unified theme settings across screens and added regression tests to preserve preferences saved under the previous browser storage key.',
      ],
    },
    {
      name: 'SignalDesk',
      detail: 'News coverage comparison dashboard',
      links: [
        { label: 'Live app', href: 'https://signaldesk-lemon.vercel.app' },
        { label: 'Code', href: 'https://github.com/ShervinBabaei2007/SignalDesk' },
        { label: 'Case study', href: `${site.url}/work/signaldesk` },
      ],
      date: 'Nov 2026',
      stack: 'Python, FastAPI, React, TypeScript, PostgreSQL, Docker',
      role: 'Solo Developer',
      bullets: [
        'Built a Python and FastAPI pipeline that groups RSS articles by event so readers can compare coverage across outlets in a React dashboard.',
        'Added a rule-based comparison that flags conflicting figures only when at least two outlets report values more than 5% apart.',
        'Validated feed URLs to block requests to private networks and mitigate server-side request forgery (SSRF).',
        'Automated FastAPI integration tests with pytest and GitHub Actions.',
      ],
    },
    {
      name: 'Network Growth Assistant',
      detail: 'Networking and job-search tracker',
      links: [
        { label: 'Live app', href: 'https://linkedin-network-growth-assistance.vercel.app' },
        { label: 'Code', href: 'https://github.com/ShervinBabaei2007/Network-Growth-Assistance' },
        { label: 'Case study', href: `${site.url}/work/network-growth-assistant` },
      ],
      date: 'Oct 2026 – Present',
      stack: 'Next.js, TypeScript, PostgreSQL, Supabase',
      role: 'Solo Developer',
      bullets: [
        'Designed a relational schema in PostgreSQL with composite foreign keys so invitations can only reference candidates belonging to the same user.',
        'Applied row-level security (RLS) in Supabase and wrote pgTAP tests to check that users cannot read or modify each other’s records.',
        'Added unit tests to keep pending, declined and withdrawn invitations out of connection counts. Integrated axe accessibility checks into Playwright end-to-end tests.',
      ],
    },
    {
      name: 'SkillMatch',
      detail: 'Workshop marketplace',
      links: [
        { label: 'Live app', href: 'https://skillmatch-web.vercel.app/' },
        { label: 'Code', href: 'https://github.com/ClaisaZ/IDSP-MarketPlace-FSWD' },
        { label: 'Case study', href: `${site.url}/work/skillmatch` },
      ],
      date: 'Mar – May 2026',
      stack: 'Node.js, Express, MongoDB',
      role: 'Backend & DevOps Lead, BCIT team project',
      bullets: [
        'Built RESTful APIs in Node.js and Express with JWT authentication and MongoDB storage for publishing workshops, registering attendees and submitting reviews.',
        'Passed the workshop price through checkout so receipt totals reflect the price and number of tickets.',
      ],
    },
  ] as ResumeProject[],
  skills: [
    ['Languages & frontend', 'TypeScript, JavaScript, Python, SQL, HTML, CSS, React, Next.js'],
    ['Backend & data', 'Node.js, Express, FastAPI, RESTful APIs, JWT, PostgreSQL, Supabase, MongoDB'],
    ['Testing & delivery', 'Vitest, pytest, pgTAP, Playwright, axe, Git, GitHub Actions (CI), Docker'],
  ] as [string, string][],
  education: {
    school: 'British Columbia Institute of Technology (BCIT)',
    gpa: `${facts.gpa} average`,
    date: `Expected ${site.graduation}`,
    program: site.program,
    coursework: 'Data Structures & Algorithms, Object-Oriented Programming and Agile Software Development',
    award: `${facts.hackathon.name}, ${facts.hackathon.placement.toLowerCase()} teams`,
  },
}
