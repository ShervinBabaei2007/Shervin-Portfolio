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
 * The /resume page. Keep it word for word with public/Shervin-Babaei-Resume.pdf, which is a print of this
 * page (`npm run build && npm run resume:pdf`).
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
  summary:
    'Vancouver-based full-stack developer studying Full-Stack Web Development at BCIT and graduating in May 2027. Experienced with React, TypeScript, Node.js, Python and PostgreSQL, with a focus on backend systems, REST APIs, testing and local AI.',
  projects: [
    {
      name: 'Traceback',
      detail: 'Local-first debugging assistant and learning platform',
      links: [
        { label: 'Live demo', href: 'https://shervinbabaei2007.github.io/Traceback/' },
        { label: 'Code', href: 'https://github.com/ShervinBabaei2007/Traceback' },
        { label: 'Case study', href: `${site.url}/work/traceback` },
      ],
      date: '2026',
      stack: 'Python, FastAPI, React, TypeScript, SQLite, VS Code Extension',
      role: 'Solo Developer',
      bullets: [
        'Built a local-first debugger (FastAPI, React, TypeScript) and shipped a VS Code extension.',
        'Added local Qwen4 explanations with schema validation, a baseline fallback and 180 tests.',
        'Ran a 186-case benchmark (174/186 detection, 0.06 ms) and a 40-case model evaluation.',
      ],
    },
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
        'Led development on a six-person team, merging 35 of the team’s 74 pull requests and setting up one Git branch per developer, a PR template, and a Vitest suite so four developers built in parallel.',
        'Built a React and TypeScript review dialog in Next.js that opens after each contract upload, so staff can edit, keep, or dismiss suggested tasks before they reach the shared sponsorship calendar.',
        'Resolved all 7 client-reported issues in one pull request, and wrote Vitest unit tests that keep every contract payment and its calendar task in sync, plus regression tests for saved theme settings.',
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
        'Engineered a Python and FastAPI pipeline that clusters RSS articles into stories by headline wording, so readers can compare one event’s coverage across outlets in a React and TypeScript dashboard.',
        'Implemented a rule-based claim comparison in Python that flags conflicting figures only when two or more outlets differ by over 5%, showing each outlet’s figure as evidence instead of a single verdict.',
        'Blocked server-side request forgery (SSRF) by validating every feed URL against private IP ranges, and automated 233 backend pytest tests and 99 frontend tests that run in a GitHub Actions CI workflow.',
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
        'Designed a PostgreSQL schema with composite foreign keys so an invitation can only reference candidates owned by the same user, enforcing data ownership in the database layer instead of in app code.',
        'Enabled Supabase row-level security (RLS) on every table and wrote 305 SQL database tests that prove one signed-in user cannot read, edit, or delete another user’s rows in shared PostgreSQL tables.',
        'Wrote Vitest unit tests that keep pending, declined, and withdrawn invitations out of connection counts, and added automated axe-core accessibility checks to the Playwright end-to-end (E2E) test suite.',
      ],
    },
  ] as ResumeProject[],
  skills: [
    ['Languages & frontend', 'JavaScript, TypeScript, Python, SQL, React, Next.js, HTML5, CSS3, Tailwind CSS'],
    ['Backend & databases', 'Node.js, REST APIs, PostgreSQL, Express, MongoDB, FastAPI, Redis, Supabase'],
    ['Tools & testing', 'Git, GitHub, Docker, GitHub Actions (CI), Playwright, pytest, Vitest, Vercel, Figma'],
  ] as [string, string][],
  education: {
    school: 'British Columbia Institute of Technology (BCIT)',
    gpa: `${facts.gpa} average`,
    date: `Expected ${site.graduation}`,
    program: site.program,
    coursework: 'Agile Software Development (Scrum), Web Databases (MySQL), Object-Oriented Programming',
    award: `${facts.hackathon.name} hackathon, ${facts.hackathon.placement.toLowerCase()} teams`,
  },
}
