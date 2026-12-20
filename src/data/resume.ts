import { site } from './site'
import { facts } from './facts'

/** A labelled link on the resume, shown by its label and kept clickable in the PDF. */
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

/** One role in the resume's experience section. */
export type ResumeRole = {
  name: string
  detail: string
  links: ResumeLink[]
  date: string
  stack: string
  role: string
  bullets: string[]
}

export type ResumeVariantId = 'fullstack' | 'backend' | 'frontend'

export type ResumeVariant = {
  id: ResumeVariantId
  label: string
  note: string
  filename: string
  href: string
  summary: string
  experience: ResumeRole
  projects: ResumeProject[]
  skills: [string, string][]
}

const phone = '604-499-5673'
const phoneHref = 'tel:+16044995673'
const tudoRepo = 'https://github.com/Tinabcit/IDSP-3380-Group-6'
const tracebackRepo = 'https://github.com/ShervinBabaei2007/Traceback'
const tracebackMarketplace = 'https://marketplace.visualstudio.com/items?itemName=ShervinBabaei2007.traceback-debugger'
const signaldeskRepo = 'https://github.com/ShervinBabaei2007/SignalDesk'
const networkGrowthRepo = 'https://github.com/ShervinBabaei2007/Network-Growth-Assistance'
const skillmatchRepo = 'https://github.com/ShervinBabaei2007/SkillMatch'

const caseStudy = (slug: string): ResumeLink => ({ label: 'Case study', href: `${site.url}/work/${slug}` })

/*
 * The /resume page. Keep each version word for word with its PDF in public/, which is a print of this page
 * (`npm run build && npm run resume:pdf`).
 * Every bullet matches the code and commit history of the linked repo.
 * Only list a skill if you can point to a project that uses it, and label coursework as coursework.
 * All three versions use the same verified facts; only the emphasis changes.
 */
export const resume = {
  name: site.name,
  location: site.location,
  /** The default full-stack PDF keeps the same file name that every link on the site already uses. */
  defaultFilename: site.resume.filename,
  links: [
    { label: phone, href: phoneHref },
    { label: site.email, href: `mailto:${site.email}` },
    { label: 'GitHub', href: site.github },
    { label: 'Portfolio', href: site.url },
    { label: 'LinkedIn', href: site.linkedin },
  ] satisfies ResumeLink[],
  education: {
    school: 'British Columbia Institute of Technology (BCIT)',
    programLine: `${site.program} | Expected ${site.graduation}`,
    gpaLine: `Academic Average: ${facts.gpa}`,
    award: `${facts.hackathon.name} — ${facts.hackathon.placement} teams`,
  },
}

const tudoLinks = [{ label: 'Code', href: tudoRepo }, caseStudy('tu-do')]
const tracebackLinks = [
  { label: 'Marketplace', href: tracebackMarketplace },
  { label: 'Code', href: tracebackRepo },
  caseStudy('traceback'),
]
const signaldeskLinks = [{ label: 'Code', href: signaldeskRepo }, caseStudy('signaldesk')]
const networkGrowthLinks = [{ label: 'Code', href: networkGrowthRepo }, caseStudy('network-growth-assistant')]
const skillmatchLinks = [{ label: 'Code', href: skillmatchRepo }, caseStudy('skillmatch')]

export const resumeVariants: ResumeVariant[] = [
  {
    id: 'fullstack',
    label: 'Full-Stack Developer',
    note: 'Best all-round version; use this unless a role asks for backend or frontend focus.',
    filename: 'Shervin-Babaei-Full-Stack-Developer.pdf',
    href: '/Shervin-Babaei-Full-Stack-Developer.pdf',
    summary:
      'Full-stack developer building web applications and developer tools with React, TypeScript, Node.js, Python and PostgreSQL. Led development on a six-person client project for the Tri-Cities Chamber of Commerce, published a VS Code debugging extension, and built a FastAPI news comparison platform. Graduating from BCIT in May 2027.',
    experience: {
      name: 'Tu-Do',
      detail: 'Sponsorship tracker for the Tri-Cities Chamber of Commerce',
      links: tudoLinks,
      date: 'Sep – Dec 2026',
      role: 'Development Lead, BCIT industry client project',
      stack: 'Next.js, React, TypeScript, Vitest',
      bullets: [
        'Set up the Git workflow, pull request template and first Vitest unit tests for a six-person BCIT client team, and authored 35 of 75 merged pull requests.',
        'Connected agreement upload to a Next.js and TypeScript Review tasks dialog where Chamber staff keep, edit or dismiss suggested sponsorship tasks before saving them to the calendar.',
        'Resolved all seven client-reported issues in one pull request and wrote Vitest regression tests that keep every contract payment and its calendar task in sync.',
      ],
    },
    projects: [
      {
        name: 'Traceback',
        detail: 'Local-first debugging assistant',
        links: tracebackLinks,
        date: 'Dec 2026',
        stack: 'Python, FastAPI, React, TypeScript, SQLite',
        role: 'Solo Developer',
        bullets: [
          'Built a local-first debugging assistant that parses Python and JavaScript stack traces, groups duplicate errors by fingerprint, and explains them with a local model without sending code off the machine.',
          'Implemented a FastAPI and SQLite backend with deterministic parsers, background analysis jobs and model responses validated with Pydantic, with a labelled baseline fallback for invalid output.',
          'Published v1.2.0 to the VS Code Marketplace. On a 186-case benchmark, deterministic parsing detected 174 errors with 0 observed false positives and 0.06 ms median latency.',
        ],
      },
      {
        name: 'SignalDesk',
        detail: 'News coverage comparison dashboard',
        links: signaldeskLinks,
        date: 'Nov 2026',
        stack: 'Python, FastAPI, React, TypeScript, PostgreSQL, Docker',
        role: 'Solo Developer',
        bullets: [
          'Built a FastAPI and React dashboard that ingests RSS feeds, groups reports into stories, compares claims across outlets and shows supporting evidence so readers can compare coverage.',
          'Implemented PostgreSQL storage, private workspaces, pipeline health tracking and a server-side request forgery (SSRF) guard for feed URLs, redirects and DNS rebinding, with Docker and GitHub Actions CI.',
        ],
      },
      {
        name: 'Network Growth Assistant',
        detail: 'Networking and job-search tracker',
        links: networkGrowthLinks,
        date: 'Oct 2026 – Present',
        stack: 'Next.js, React, TypeScript, PostgreSQL, Supabase',
        role: 'Solo Developer',
        bullets: [
          'Built a Next.js, React and Supabase workspace for networking and job tracking, where a connection counts only after an invitation is accepted and pending invitations never inflate progress.',
          'Designed a PostgreSQL schema with composite foreign keys and row-level security on every table, and wrote a safe-fetch helper that refuses private addresses before fetching outside URLs.',
        ],
      },
    ],
    skills: [
      ['Languages', 'TypeScript, JavaScript, Python, SQL'],
      ['Frontend', 'React, Next.js, HTML5, CSS3, Tailwind CSS, shadcn/ui'],
      ['Backend', 'Node.js, Express, FastAPI, REST APIs, Pydantic, SQLAlchemy'],
      ['Databases', 'PostgreSQL, MongoDB, SQLite, Redis, Supabase'],
      ['Testing & DevOps', 'Vitest, pytest, Playwright, GitHub Actions, Docker, Git, Vercel'],
    ],
  },
  {
    id: 'backend',
    label: 'Backend Developer',
    note: 'APIs, databases, concurrency and reliability',
    filename: 'Shervin-Babaei-Backend-Developer.pdf',
    href: '/Shervin-Babaei-Backend-Developer.pdf',
    summary:
      'Backend developer building REST APIs, data pipelines and database-backed applications with Python, FastAPI, Node.js and PostgreSQL. Built a local-first debugging platform, led a six-person client project, and fixed a workshop booking race in a personal fork. Graduating from BCIT in May 2027.',
    experience: {
      name: 'Tu-Do',
      detail: 'Sponsorship tracker for the Tri-Cities Chamber of Commerce',
      links: tudoLinks,
      date: 'Sep – Dec 2026',
      role: 'Development Lead, BCIT industry client project',
      stack: 'Next.js, React, TypeScript, Vitest',
      bullets: [
        'Set up the Git workflow, pull request template and first Vitest unit tests for a six-person BCIT client team, and authored 35 of 75 merged pull requests.',
        'Connected contract upload to a Review tasks workflow so only approved suggestions are saved, and linked each unpaid contract payment to a calendar task kept in sync both ways.',
        'Resolved all seven client-reported issues in one pull request and added Vitest store tests that pin payment-task synchronization and saved theme preferences.',
      ],
    },
    projects: [
      {
        name: 'Traceback',
        detail: 'Local-first debugging assistant',
        links: tracebackLinks,
        date: 'Dec 2026',
        stack: 'Python, FastAPI, SQLAlchemy, SQLite, React, TypeScript',
        role: 'Solo Developer',
        bullets: [
          'Built a local-first debugging assistant whose FastAPI, SQLAlchemy and SQLite backend parses Python and JavaScript stack traces and groups duplicate errors by SHA-256 fingerprint.',
          'Implemented background analysis jobs with timeouts, Pydantic response validation and a labelled baseline fallback, with tests covering invalid model output and prompt injection.',
          'Published v1.2.0 to the VS Code Marketplace. On a 186-case benchmark, deterministic parsing detected 174 errors with 0 observed false positives and 0.06 ms median latency.',
        ],
      },
      {
        name: 'SkillMatch',
        detail: 'Workshop marketplace',
        links: skillmatchLinks,
        date: 'Apr – May 2026',
        stack: 'Node.js, Express, MongoDB, React',
        role: 'Team Developer',
        bullets: [
          'Fixed a last-seat overbooking race in a personal fork of the team’s Express workshop marketplace with one atomic MongoDB findOneAndUpdate, so only one of eight concurrent requests claims the seat.',
          'Built JWT-protected Express routes for workshop hosting, attendance and reviews, and contributed 28 of 64 merged pull requests on the three-person team.',
        ],
      },
      {
        name: 'SignalDesk',
        detail: 'News coverage comparison dashboard',
        links: signaldeskLinks,
        date: 'Nov 2026',
        stack: 'Python, FastAPI, PostgreSQL, Docker, React, TypeScript',
        role: 'Solo Developer',
        bullets: [
          'Built a FastAPI pipeline that ingests RSS feeds, clusters reports into stories, compares claims across outlets and tracks feed failures, response times and pipeline health.',
          'Added PostgreSQL persistence, Docker and GitHub Actions CI, plus a server-side request forgery (SSRF) guard that validates redirects and pins each outbound connection to the address it checked, closing a DNS rebinding gap.',
        ],
      },
    ],
    skills: [
      ['Languages', 'Python, TypeScript, JavaScript, SQL'],
      ['Backend', 'FastAPI, Node.js, Express, REST APIs, JWT, Pydantic, SQLAlchemy'],
      ['Databases', 'PostgreSQL, MongoDB, SQLite, Redis, Supabase'],
      ['Testing & DevOps', 'pytest, Vitest, Docker, GitHub Actions, Playwright, Git, Vercel'],
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend Developer',
    note: 'React, Next.js, accessibility and UX',
    filename: 'Shervin-Babaei-Frontend-Developer.pdf',
    href: '/Shervin-Babaei-Frontend-Developer.pdf',
    summary:
      'Frontend developer building accessible, responsive web interfaces with React, Next.js, TypeScript and Tailwind CSS. Built a sponsorship review workflow on a six-person client team, a React debugging interface, and a news comparison dashboard with frontend tests. Graduating from BCIT in May 2027.',
    experience: {
      name: 'Tu-Do',
      detail: 'Sponsorship tracker for the Tri-Cities Chamber of Commerce',
      links: tudoLinks,
      date: 'Sep – Dec 2026',
      role: 'Development Lead, BCIT industry client project',
      stack: 'Next.js, React, TypeScript, Vitest',
      bullets: [
        'Connected agreement upload to a Next.js and TypeScript Review tasks dialog where Chamber staff keep, edit or dismiss suggested sponsorship tasks before saving them to the calendar.',
        'Applied usability testing and client feedback on a six-person BCIT team, resolved all seven reported issues, and fixed a light/dark theme conflict caused by mismatched storage keys.',
        'Authored 35 of 75 merged pull requests and wrote Vitest tests for saved theme preferences and contract payment synchronization.',
      ],
    },
    projects: [
      {
        name: 'Traceback',
        detail: 'Local-first debugging assistant',
        links: tracebackLinks,
        date: 'Dec 2026',
        stack: 'React, TypeScript, Vite, Tailwind CSS, shadcn/ui',
        role: 'Solo Developer',
        bullets: [
          'Built the React and TypeScript web app and VS Code extension sidebar for a local-first debugging assistant, plus a backend-free demo that replays analyses from the real backend pipeline.',
          'Designed a six-question analysis flow with beginner and advanced modes and guided practice hints, and tested input validation, server errors and file-upload guards with Vitest and React Testing Library.',
        ],
      },
      {
        name: 'SignalDesk',
        detail: 'News coverage comparison dashboard',
        links: signaldeskLinks,
        date: 'Nov 2026',
        stack: 'React, TypeScript, Tailwind CSS, shadcn/ui, FastAPI',
        role: 'Solo Developer',
        bullets: [
          'Built the React 19, TypeScript, Tailwind CSS and shadcn/ui dashboard with story briefs, side-by-side claim comparisons, outlet profiles and pipeline health views.',
          'Wrote frontend tests with fakes for network and model calls, including checks that thin evidence withholds a source score and one visitor’s workspace stays hidden from another.',
        ],
      },
      {
        name: 'Network Growth Assistant',
        detail: 'Networking and job-search tracker',
        links: networkGrowthLinks,
        date: 'Oct 2026 – Present',
        stack: 'Next.js, React, TypeScript, Tailwind CSS, shadcn/ui',
        role: 'Solo Developer',
        bullets: [
          'Built the Next.js 16 App Router interface with React 19, Tailwind CSS 4 and shadcn/ui, including light and dark themes and responsive lists that switch to cards on phones.',
          'Added axe-core accessibility checks to the Playwright end-to-end suite and translated every signed-in page into Canadian French with a build check for key parity.',
        ],
      },
    ],
    skills: [
      ['Languages', 'TypeScript, JavaScript, HTML5, CSS3, SQL'],
      ['Frontend', 'React, Next.js, Tailwind CSS, shadcn/ui, Responsive Design, Accessibility'],
      ['Testing & Tools', 'Vitest, Playwright, axe-core, React Testing Library, GitHub Actions, Git, Vite, Vercel'],
      ['Backend', 'Node.js, Express, FastAPI, REST APIs, PostgreSQL, Supabase'],
    ],
  },
]
