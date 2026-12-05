import { site } from './site'
import { facts, tudoPrsLine } from './facts'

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
  location: `${site.location} · Open to Toronto`,
  // Written out so it still reads on paper; shown on its own line under the title, above the profile links.
  email: site.email,
  links: [
    { label: 'Portfolio', href: site.url },
    { label: 'GitHub', href: site.github },
    { label: 'LinkedIn', href: site.linkedin },
  ] satisfies ResumeLink[],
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
      role: 'Lead Developer',
      bullets: [
        `Led development on a six-person BCIT team, splitting the plan into phases with one branch per developer, and wrote ${tudoPrsLine} through handoff to the client.`,
        'Built the contract review workflow in React and TypeScript, where staff approve, edit, or dismiss suggested tasks before they reach the shared calendar.',
        'Unit-tested two-way sync between contract payments and calendar tasks, so completing either one updates the other.',
        'Traced a client-reported theme bug to conflicting browser storage keys, moved saved preferences to a single key without resetting them, and added regression tests.',
      ],
    },
    {
      name: 'SignalDesk',
      detail: 'Dashboard that compares how news outlets report the same story',
      links: [
        { label: 'Live App', href: 'https://signaldesk-lemon.vercel.app' },
        { label: 'Repo', href: 'https://github.com/ShervinBabaei2007/SignalDesk' },
        { label: 'Case Study', href: `${site.url}/work/signaldesk` },
      ],
      date: 'Nov 2026',
      stack: 'Python, FastAPI, React, TypeScript, PostgreSQL, Docker',
      role: 'Solo Developer',
      bullets: [
        'Built a Python and FastAPI pipeline that groups RSS reports about the same event, and a React dashboard for comparing coverage across outlets.',
        'Separated figures reported by only one outlet from real conflicts: a claim is flagged as disputed only when two or more outlets report values more than 5% apart.',
        'Added private workspaces with feed URL validation that blocks private network addresses to mitigate server-side request forgery (SSRF), and ran FastAPI integration tests in GitHub Actions CI.',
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
        'Designed a relational schema in PostgreSQL with composite foreign keys so invitations can only reference candidates belonging to the same user.',
        'Implemented PostgreSQL row-level security and wrote pgTAP tests confirming authenticated users can access only their own records.',
        'Unit-tested the rule that pending, declined, or withdrawn invitations never count as connections, and wrote Playwright end-to-end tests with axe accessibility checks.',
      ],
    },
    {
      name: 'SkillMatch',
      detail: 'Workshop marketplace (BCIT team project, three developers)',
      links: [
        { label: 'Live App', href: 'https://skillmatch-web.vercel.app/' },
        { label: 'Team Repo', href: 'https://github.com/ClaisaZ/IDSP-MarketPlace-FSWD' },
        { label: 'Case Study', href: `${site.url}/work/skillmatch` },
      ],
      date: 'Mar 2026 – May 2026',
      stack: 'React, Node.js, Express, MongoDB, JWT',
      role: 'Backend & DevOps Lead',
      bullets: [
        'Built Express REST API endpoints with JWT authentication for workshop registration, reviews, and publishing workshops to MongoDB.',
        'Debugged a receipt calculation that produced NaN prices, so each ticket showed its workshop’s correct price.',
      ],
    },
  ] as ResumeProject[],
  skills: [
    ['Languages', 'TypeScript, JavaScript, Python, SQL, HTML, CSS'],
    ['Frontend', 'React, Next.js, Tailwind CSS'],
    ['Backend & APIs', 'Node.js, Express, FastAPI, REST APIs, JWT authentication'],
    ['Databases', 'PostgreSQL (row-level security), MongoDB, Supabase, SQLite, Redis'],
    [
      'Testing & Tools',
      'Unit, integration, and end-to-end testing; Vitest, pytest, Playwright, axe, pgTAP; Git, GitHub Actions (CI), Docker',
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
