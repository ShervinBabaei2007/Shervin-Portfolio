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
 * Source for both the /resume page and the downloadable PDF
 * (`npm run resume:pdf` prints the page to public/Shervin-Babaei-Resume.pdf).
 * Every bullet matches the code and commit history of the linked repo.
 * Only list a skill if you can point to a project that uses it, and label coursework as coursework.
 */
export const resume = {
  name: site.name,
  title: 'Full-Stack Developer',
  location: site.location,
  // Written out so it still reads on paper; shown on its own line under the title, above the profile links.
  email: site.email,
  links: [
    { label: 'Portfolio', href: site.url },
    { label: 'GitHub', href: site.github },
    { label: 'LinkedIn', href: site.linkedin },
  ] satisfies ResumeLink[],
  summary: `Vancouver-based full-stack developer seeking a full-time junior developer role in Vancouver or Toronto, graduating from BCIT in ${site.graduation}. Technical lead on Tu-Do, a sponsorship tracker our six-person BCIT team built for the Tri-Cities Chamber of Commerce, and solo developer of SignalDesk, a Python and React app that compares how outlets report the same event.`,
  projects: [
    {
      name: 'Tu-Do',
      detail: 'Sponsorship tracker for the Tri-Cities Chamber of Commerce (BCIT client project)',
      links: [
        { label: 'Team Repo', href: 'https://github.com/Tinabcit/IDSP-3380-Group-6' },
        { label: 'Case Study', href: `${site.url}/work/tu-do` },
      ],
      date: 'Sep 2026 – Dec 2026',
      stack: 'Next.js, React, TypeScript, Vitest',
      role: 'Lead Developer & Technical Lead',
      bullets: [
        'Led development for a team of three developers and three designers, planning the work and reviewing pull requests through the handoff to the client.',
        'Built the step after a contract upload where staff keep, edit or dismiss each suggested task before saving; saved tasks and every payment then land on a shared calendar, kept in sync both ways by unit-tested store logic. Teammates built the contract-reader prototype that fills it.',
        'Traced a client-reported theme that switched at random to two screens saving it under different browser storage keys; moved both to one key, migrated saved values and added tests.',
      ],
    },
    {
      name: 'SignalDesk',
      detail: 'News comparison dashboard',
      links: [
        { label: 'Live App', href: 'https://signaldesk-lemon.vercel.app' },
        { label: 'Repo', href: 'https://github.com/ShervinBabaei2007/SignalDesk' },
        { label: 'Case Study', href: `${site.url}/work/signaldesk` },
      ],
      date: 'Oct 2026 – Nov 2026',
      stack: 'Python, FastAPI, React, TypeScript, PostgreSQL, Docker',
      role: 'Solo Developer',
      bullets: [
        'Built a FastAPI pipeline that groups RSS reports of the same event into stories by headline wording (and by meaning when embeddings are on), and a React dashboard that compares claims across outlets.',
        'Kept a figure only one outlet reports separate from a real disagreement: a claim is marked disputed only when two or more outlets give figures more than 5% apart. A dead feed is recorded as a failure, not as zero new articles.',
        'Added private workspaces behind an SSRF guard that refuses private addresses, and 310 tests, including FastAPI integration tests, that run in GitHub Actions CI.',
      ],
    },
    {
      name: 'Network Growth Assistant',
      detail: 'Networking and job-search tracker',
      links: [
        { label: 'Live App', href: 'https://linkedin-network-growth-assistance.vercel.app' },
        { label: 'Repo', href: 'https://github.com/ShervinBabaei2007/Network-Growth-Assistance' },
        { label: 'Case Study', href: `${site.url}/work/network-growth-assistant` },
      ],
      date: 'Oct 2026 – Present',
      stack: 'Next.js, TypeScript, PostgreSQL, Supabase, Playwright',
      role: 'Solo Developer',
      bullets: [
        'Scoped each table to its owner with Postgres row-level security, checked by 305 pgTAP tests run as an authenticated user.',
        'Wrote 1,564 unit tests, including the rule that a pending, declined or withdrawn invitation never counts as a connection, plus Playwright end-to-end tests with axe accessibility scans.',
      ],
    },
    {
      name: 'SkillMatch',
      detail: 'Workshop marketplace (BCIT team project)',
      links: [
        { label: 'Live App', href: 'https://skillmatch-web.vercel.app/' },
        { label: 'Team Repo', href: 'https://github.com/ClaisaZ/IDSP-MarketPlace-FSWD' },
        { label: 'Case Study', href: `${site.url}/work/skillmatch` },
      ],
      date: 'Mar 2026 – May 2026',
      stack: 'React, Node.js, Express, MongoDB, JWT',
      role: 'Backend & DevOps Lead',
      bullets: [
        'Built JWT-protected Express routes for attending a workshop, reviewing it after attending and publishing a new one to MongoDB.',
        'Fixed NaN errors in the receipt’s price calculation so each ticket matches its workshop’s price, and added a scheduled ping that keeps the MongoDB Atlas connection warm.',
      ],
    },
  ] as ResumeProject[],
  skills: [
    ['Languages', 'TypeScript, JavaScript, Python, SQL, HTML/CSS'],
    ['Web & APIs', 'React, Next.js, Node.js, Express, FastAPI, REST APIs, JWT auth, Tailwind CSS'],
    ['Databases', 'PostgreSQL (row-level security), MongoDB, Supabase, Redis, SQLite'],
    [
      'Testing & Delivery',
      'Git, GitHub Actions (CI), Docker, Vitest, pytest, Playwright, unit, integration and end-to-end testing',
    ],
  ] as [string, string][],
  education: {
    school: 'British Columbia Institute of Technology (BCIT)',
    gpa: `${facts.gpa} average`,
    date: `Expected ${site.graduation}`,
    program: site.program,
    coursework: 'Data Structures & Algorithms, Object-Oriented Programming, C# & ASP.NET, Agile Software Development',
    award: `${facts.hackathon.placement} teams at ${facts.hackathon.name}`,
  },
}
