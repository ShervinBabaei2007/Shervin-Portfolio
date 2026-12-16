import { site } from './site'
import { facts } from './facts'

/** A labelled link on the resume, shown by its short label (Email, Portfolio, GitHub, LinkedIn, Code). */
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

const tudoRepo = 'https://github.com/Tinabcit/IDSP-3380-Group-6'
const tracebackRepo = 'https://github.com/ShervinBabaei2007/Traceback'
const tracebackMarketplace = 'https://marketplace.visualstudio.com/items?itemName=ShervinBabaei2007.traceback-debugger'
const signaldeskRepo = 'https://github.com/ShervinBabaei2007/SignalDesk'
const networkGrowthRepo = 'https://github.com/ShervinBabaei2007/Network-Growth-Assistance'
const skillmatchRepo = 'https://github.com/ClaisaZ/IDSP-MarketPlace-FSWD'
const crawleePr = 'https://github.com/apify/crawlee/pull/4163'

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
    { label: site.email, href: `mailto:${site.email}` },
    { label: 'Portfolio', href: site.url },
    { label: 'GitHub', href: site.github },
    { label: 'LinkedIn', href: site.linkedin },
  ] satisfies ResumeLink[],
  openSource: {
    name: 'Crawlee (Apify)',
    link: { label: 'PR #4163', href: crawleePr },
    text: 'Fixed the keepAlive stop() draining docs; merged by maintainers.',
  },
  education: {
    school: 'British Columbia Institute of Technology (BCIT)',
    gpa: `${facts.gpa} average`,
    date: `Expected ${site.graduation}`,
    program: site.program,
    award: `${facts.hackathon.name} hackathon, ${facts.hackathon.placement.toLowerCase()} teams`,
  },
}

const tudoLinks = [{ label: 'Code', href: tudoRepo }, caseStudy('tu-do')]

export const resumeVariants: ResumeVariant[] = [
  {
    id: 'fullstack',
    label: 'Full-Stack Developer',
    note: 'Best all-round version; use this unless a role asks for backend or frontend focus.',
    filename: 'Shervin-Babaei-Full-Stack-Developer.pdf',
    href: '/Shervin-Babaei-Full-Stack-Developer.pdf',
    summary:
      'Full-stack developer with hands-on experience in React, TypeScript, Python and PostgreSQL. Development Lead on a six-person client project, published a VS Code debugging extension, and contributed a merged documentation fix to Crawlee. Graduating from BCIT in May 2027.',
    experience: {
      name: 'Tu-Do',
      detail: 'Sponsorship tracker for the Tri-Cities Chamber of Commerce',
      links: tudoLinks,
      date: 'Sep – Dec 2026',
      role: 'Development Lead, BCIT client project',
      stack: 'Next.js, React, TypeScript, Vitest',
      bullets: [
        'Development Lead on a six-person BCIT client team for the Tri-Cities Chamber of Commerce, setting up the Git workflow, PR template and first Vitest unit tests; authored 35 of 75 merged pull requests.',
        'Built a Next.js and TypeScript Review tasks dialog so Chamber staff can keep, edit or dismiss sponsorship tasks suggested by uploaded agreements before saving them to the calendar.',
        'Resolved all seven client-reported issues in one pull request and wrote Vitest regression tests that keep every contract payment and its calendar task in sync.',
      ],
    },
    projects: [
      {
        name: 'Traceback',
        detail: 'Local-first debugging assistant',
        links: [
          { label: 'Marketplace', href: tracebackMarketplace },
          { label: 'Code', href: tracebackRepo },
          caseStudy('traceback'),
        ],
        date: '2026',
        stack: 'Python, FastAPI, React, TypeScript, SQLite',
        role: 'Solo Developer',
        bullets: [
          'Developed a local-first debugging platform with a FastAPI and SQLite backend, a React and TypeScript web app, and a published VS Code extension.',
          'Designed a deterministic parsing and SHA-256 fingerprinting pipeline, with Pydantic schema validation and a labelled baseline fallback for local AI explanations.',
          'Wrote 180 automated tests with pytest, Vitest and node:test, and ran a 186-case benchmark detecting 174 errors with 0 false positives and 0.06 ms median deterministic latency.',
        ],
      },
      {
        name: 'SignalDesk',
        detail: 'News coverage comparison dashboard',
        links: [{ label: 'Code', href: signaldeskRepo }, caseStudy('signaldesk')],
        date: 'Nov 2026',
        stack: 'Python, FastAPI, React, TypeScript, PostgreSQL, Docker',
        role: 'Solo Developer',
        bullets: [
          'Created a FastAPI, PostgreSQL and React dashboard that ingests RSS feeds, clusters reports into stories, compares claims across outlets and shows the supporting evidence.',
          'Blocked server-side request forgery (SSRF) on every feed URL and redirect, added private workspaces, and set up 233 backend pytest and 99 frontend tests in GitHub Actions CI.',
        ],
      },
      {
        name: 'Network Growth Assistant',
        detail: 'Networking and job-search tracker',
        links: [{ label: 'Code', href: networkGrowthRepo }, caseStudy('network-growth-assistant')],
        date: 'Oct 2026 – Present',
        stack: 'Next.js, React, TypeScript, PostgreSQL, Supabase',
        role: 'Solo Developer',
        bullets: [
          'Built a Next.js, React and Supabase workspace for networking and job tracking, where a connection counts only after an invitation is accepted.',
          'Designed a PostgreSQL schema with composite foreign keys, row-level security on every table, and 305 SQL database tests plus 1,564 unit tests.',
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
      'Backend-focused full-stack developer working with Python, FastAPI, Node.js and PostgreSQL. Built REST APIs, database security and CI-tested services, and was Development Lead on a six-person client project. Graduating from BCIT in May 2027.',
    experience: {
      name: 'Tu-Do',
      detail: 'Sponsorship tracker for the Tri-Cities Chamber of Commerce',
      links: tudoLinks,
      date: 'Sep – Dec 2026',
      role: 'Development Lead, BCIT client project',
      stack: 'Next.js, React, TypeScript, Vitest',
      bullets: [
        'Development Lead on a six-person BCIT client team for the Tri-Cities Chamber of Commerce, setting up the Git workflow, PR template and first Vitest unit tests; authored 35 of 75 merged pull requests.',
        'Created the Review tasks workflow in Next.js and TypeScript so staff save only tasks they keep or edit.',
        'Fixed all seven client-reported issues in one pull request and added Vitest tests for payment-task sync.',
      ],
    },
    projects: [
      {
        name: 'Traceback',
        detail: 'Local-first debugging assistant',
        links: [
          { label: 'Marketplace', href: tracebackMarketplace },
          { label: 'Code', href: tracebackRepo },
          caseStudy('traceback'),
        ],
        date: '2026',
        stack: 'Python, FastAPI, SQLite, React, TypeScript',
        role: 'Solo Developer',
        bullets: [
          'Developed a FastAPI and SQLite backend with SQLAlchemy models that parses Python and JavaScript stack traces deterministically and groups duplicates by SHA-256 fingerprint.',
          'Implemented background analysis jobs with Pydantic schema validation, timeouts and a labelled fallback for local model responses; added prompt-injection tests and 76 backend pytest tests.',
          'Published v1.2.0 to the VS Code Marketplace; benchmarked 186 cases with 174 errors detected, 0 false positives and 0.06 ms median deterministic latency.',
        ],
      },
      {
        name: 'SignalDesk',
        detail: 'News coverage comparison dashboard',
        links: [{ label: 'Code', href: signaldeskRepo }, caseStudy('signaldesk')],
        date: 'Nov 2026',
        stack: 'Python, FastAPI, PostgreSQL, Docker, React, TypeScript',
        role: 'Solo Developer',
        bullets: [
          'Created a FastAPI pipeline that ingests RSS feeds, clusters stories, compares claims across outlets and tracks pipeline health.',
          'Implemented a server-side request forgery (SSRF) guard covering feed URLs, redirects and DNS rebinding, and wrote 233 backend pytest tests in GitHub Actions CI.',
        ],
      },
      {
        name: 'SkillMatch',
        detail: 'Workshop marketplace',
        links: [{ label: 'Code', href: skillmatchRepo }, caseStudy('skillmatch')],
        date: 'Apr – May 2026',
        stack: 'Node.js, Express, MongoDB, React',
        role: 'Team Developer',
        bullets: [
          'Fixed an overbooking race condition in the Express attend route with one atomic MongoDB findOneAndUpdate; eight concurrent requests return one 200 and seven 409 responses.',
          'Built JWT-protected Express routes for workshop publishing and receipts; authored 28 of 64 merged PRs.',
        ],
      },
      {
        name: 'Network Growth Assistant',
        detail: 'Networking and job-search tracker',
        links: [{ label: 'Code', href: networkGrowthRepo }, caseStudy('network-growth-assistant')],
        date: 'Oct 2026 – Present',
        stack: 'Next.js, TypeScript, PostgreSQL, Supabase',
        role: 'Solo Developer',
        bullets: [
          'Designed a PostgreSQL schema with composite foreign keys and row-level security on every table, pinned by 305 SQL database tests.',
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
      'Frontend-focused full-stack developer building accessible React and Next.js user interfaces with TypeScript and Tailwind CSS. Shipped a VS Code extension and responsive dashboards, and was Development Lead on a six-person client project. Graduating from BCIT in May 2027.',
    experience: {
      name: 'Tu-Do',
      detail: 'Sponsorship tracker for the Tri-Cities Chamber of Commerce',
      links: tudoLinks,
      date: 'Sep – Dec 2026',
      role: 'Development Lead, BCIT client project',
      stack: 'Next.js, React, TypeScript, Vitest',
      bullets: [
        'Created the Review tasks dialog in Next.js, React and TypeScript, turning uploaded agreement suggestions into a clear keep, edit or dismiss step before saving.',
        'Development Lead on a six-person BCIT client team for the Tri-Cities Chamber of Commerce, applying usability testing and client feedback and resolving all seven client-reported issues.',
        'Wrote Vitest tests for saved theme preferences and contract payment sync, and authored 35 of 75 merged pull requests on the project.',
      ],
    },
    projects: [
      {
        name: 'Traceback',
        detail: 'Local-first debugging assistant',
        links: [
          { label: 'Marketplace', href: tracebackMarketplace },
          { label: 'Code', href: tracebackRepo },
          caseStudy('traceback'),
        ],
        date: '2026',
        stack: 'React, TypeScript, Vite, Tailwind CSS, shadcn/ui',
        role: 'Solo Developer',
        bullets: [
          'Developed the React and TypeScript web app and VS Code extension sidebar, with a backend-free public demo generated by the real backend pipeline.',
          'Designed a six-question analysis flow with beginner and advanced modes and guided practice hints, and wrote 49 frontend Vitest tests and 55 extension tests.',
        ],
      },
      {
        name: 'SignalDesk',
        detail: 'News coverage comparison dashboard',
        links: [{ label: 'Code', href: signaldeskRepo }, caseStudy('signaldesk')],
        date: 'Nov 2026',
        stack: 'React, TypeScript, Tailwind CSS, shadcn/ui, FastAPI',
        role: 'Solo Developer',
        bullets: [
          'Created the React 19, TypeScript, Tailwind CSS and shadcn/ui dashboard with story briefs, claim comparisons, outlet profiles and pipeline health views.',
          'Wrote 99 frontend tests with fakes for network and model calls, including checks that thin evidence withholds a source score.',
        ],
      },
      {
        name: 'Network Growth Assistant',
        detail: 'Networking and job-search tracker',
        links: [{ label: 'Code', href: networkGrowthRepo }, caseStudy('network-growth-assistant')],
        date: 'Oct 2026 – Present',
        stack: 'Next.js, React, TypeScript, Tailwind CSS, shadcn/ui',
        role: 'Solo Developer',
        bullets: [
          'Built the Next.js 16 App Router interface with React 19, Tailwind CSS 4 and shadcn/ui, with light and dark themes and responsive card layouts for phones.',
          'Added axe-core accessibility checks to the Playwright end-to-end suite and translated every signed-in page into Canadian French with a key-parity build check.',
        ],
      },
    ],
    skills: [
      ['Languages', 'TypeScript, JavaScript, HTML5, CSS3, SQL'],
      ['Frontend', 'React, Next.js, Tailwind CSS, shadcn/ui, Responsive Design, Accessibility'],
      ['Testing & tools', 'Vitest, Playwright, axe-core, GitHub Actions, Git, Vite, Vercel'],
      ['Backend & data', 'Node.js, Express, FastAPI, PostgreSQL, Supabase'],
    ],
  },
]
