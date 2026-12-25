import { site } from './site'
import { facts } from './facts'
import { resumeVariantOptions, type ResumeVariantId } from './resumeOptions'

export type { ResumeVariantId } from './resumeOptions'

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
  availability: 'Vancouver, BC | Open to relocation | Authorized to work in Canada without sponsorship',
  /** The default full-stack PDF keeps the same file name that every link on the site already uses. */
  defaultFilename: site.resume.filename,
  links: [
    { label: phone, href: phoneHref },
    { label: site.email, href: `mailto:${site.email}` },
    { label: 'github.com/ShervinBabaei2007', href: site.github },
    { label: 'shervin-babaei.me', href: site.url },
    { label: 'linkedin.com/in/shervin-babaei', href: site.linkedin },
  ] satisfies ResumeLink[],
  openSource: {
    name: 'Crawlee (Apify)',
    action: 'Merged',
    link: { label: 'PR #4163', href: crawleePr },
    description: 'Corrected lifecycle documentation describing keepAlive and stop() behaviour',
  },
  education: {
    school: 'British Columbia Institute of Technology (BCIT)',
    programLine: `${site.program} | Expected ${site.graduation}`,
    gpaLine: `Academic Average: ${facts.gpa}`,
    award: `${facts.hackathon.name}: ${facts.hackathon.placement} teams`,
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
    ...resumeVariantOptions.fullstack,
    note: 'Best all-round version; use this unless a role asks for backend or frontend focus.',
    summary:
      'Developed web applications for an industry client and independent software projects using React, TypeScript, Next.js, Node.js, Python, FastAPI and PostgreSQL. Published a VS Code extension and contributed to open source. Experienced in REST APIs, database design, testing, CI/CD and cross-functional collaboration.',
    experience: {
      name: 'Tu-Do',
      detail: 'Sponsorship Platform — Tri-Cities Chamber of Commerce',
      links: tudoLinks,
      date: 'Sep 2026 – Dec 2026',
      role: 'Software Developer, BCIT Industry Client Project',
      stack: 'Next.js, React, TypeScript, Vitest',
      bullets: [
        'Automated contract-to-task workflows with staff review, edits and approval before scheduling.',
        'Established Git workflows and automated testing for a six-person team; authored 35 of 75 merged pull requests.',
        'Resolved seven client-reported issues with regression tests for payment sync and preferences.',
      ],
    },
    projects: [
      {
        name: 'Traceback',
        detail: 'Local-First Debugging Assistant',
        links: tracebackLinks,
        date: 'Dec 2026',
        stack: 'Python, FastAPI, React, TypeScript, SQLite',
        role: 'Independent Developer',
        bullets: [
          'Built a debugging assistant parsing Python and JavaScript stack traces, deduplicating errors and explaining them with a local LLM using background jobs, Pydantic validation and fallbacks.',
          'Published v1.2.0 on the VS Code Marketplace; 93.5% benchmark accuracy (174/186), zero false positives.',
        ],
      },
      {
        name: 'SignalDesk',
        detail: 'News Coverage Comparison Platform',
        links: signaldeskLinks,
        date: 'Nov 2026',
        stack: 'Python, FastAPI, React, TypeScript, PostgreSQL',
        role: 'Independent Developer',
        bullets: [
          'Developed an RSS platform with cross-source claim comparison and discrepancy detection.',
          'Built PostgreSQL storage, private workspaces and SSRF protection for redirects and DNS rebinding; added Docker/CI.',
        ],
      },
      {
        name: 'Network Growth Assistant',
        detail: 'Networking Platform',
        links: networkGrowthLinks,
        date: 'Oct 2026 – Present',
        stack: 'Next.js, React, TypeScript, PostgreSQL, Supabase',
        role: 'Independent Developer',
        bullets: [
          'Developed a job-search app with regression tests for invitation and connection rules.',
          'Designed a PostgreSQL schema with composite foreign keys, row-level security and pgTAP tests.',
        ],
      },
    ],
    skills: [
      ['Languages', 'TypeScript, JavaScript, Python, SQL, C++'],
      ['Frontend', 'React, Next.js, Tailwind CSS, shadcn/ui, HTML5, CSS3, Vite, Figma, VS Code Extension API'],
      ['Backend', 'Node.js, Express, FastAPI, SQLAlchemy, Pydantic, Supabase, WebSockets, JWT/OAuth'],
      ['Databases', 'PostgreSQL, MongoDB, SQLite, Redis'],
      [
        'Engineering & Testing',
        'REST APIs, Database Design, pytest, Git, Vitest, Playwright, Docker, GitHub Actions (CI/CD)',
      ],
    ],
  },
  {
    ...resumeVariantOptions.backend,
    note: 'APIs, databases, concurrency and reliability',
    summary:
      'Developed REST APIs, data pipelines and database-backed applications using Python, FastAPI, Node.js and PostgreSQL. Experienced in database design, authentication, API security, concurrency, testing and CI/CD. Contributed to an industry client project and published a VS Code extension.',
    experience: {
      name: 'Tu-Do',
      detail: 'Sponsorship Platform — Tri-Cities Chamber of Commerce',
      links: tudoLinks,
      date: 'Sep 2026 – Dec 2026',
      role: 'Software Developer, BCIT Industry Client Project',
      stack: 'Next.js, TypeScript, React, Vitest',
      bullets: [
        'Built workflows that save approved sponsorship tasks and sync unpaid payments to calendars.',
        'Established Git workflows and automated testing for a six-person team; authored 35 of 75 merged pull requests.',
        'Resolved seven client-reported issues with tests for payment sync, state and storage migration.',
      ],
    },
    projects: [
      {
        name: 'Traceback',
        detail: 'Local-First Debugging Assistant',
        links: tracebackLinks,
        date: 'Dec 2026',
        stack: 'Python, FastAPI, SQLAlchemy, SQLite',
        role: 'Independent Developer',
        bullets: [
          'Built a FastAPI backend that parses and deduplicates Python/JavaScript traces with SHA-256.',
          'Added background jobs, timeouts, Pydantic validation, fallbacks and prompt-injection tests.',
          'Published v1.2.0 on the VS Code Marketplace; 93.5% benchmark accuracy (174/186), zero false positives.',
        ],
      },
      {
        name: 'SkillMatch',
        detail: 'Workshop Marketplace',
        links: skillmatchLinks,
        date: 'Apr 2026 – May 2026',
        stack: 'Node.js, Express, MongoDB, React',
        role: 'Team Developer',
        bullets: [
          'Built JWT-protected REST APIs for workshops; authored 28 of 64 merged pull requests in a three-person team.',
          'Fixed a booking race in a fork with an atomic MongoDB operation; one of eight concurrent requests got the final seat.',
        ],
      },
      {
        name: 'SignalDesk',
        detail: 'News Coverage Comparison Platform',
        links: signaldeskLinks,
        date: 'Nov 2026',
        stack: 'Python, FastAPI, PostgreSQL',
        role: 'Independent Developer',
        bullets: [
          'Developed an RSS ingestion pipeline with cross-source claim comparison, feed monitoring and SSRF protection through destination-address and redirect validation.',
          'Containerized the app with Docker and added testing and GitHub Actions CI.',
        ],
      },
    ],
    skills: [
      ['Languages', 'Python, TypeScript, JavaScript, SQL, C++'],
      ['Backend', 'FastAPI, SQLAlchemy, Pydantic, Node.js, Express, REST APIs, Redis, WebSockets, JWT/OAuth'],
      ['Databases', 'PostgreSQL, MongoDB, SQLite, Redis, Supabase'],
      [
        'Engineering & Testing',
        'Database Design, Authentication, Authorization, Concurrency, API Security, pytest, Git, CI/CD',
      ],
    ],
  },
  {
    ...resumeVariantOptions.frontend,
    note: 'React, Next.js, accessibility and UX',
    summary:
      'Developed responsive, accessible web applications using React, Next.js, TypeScript and Tailwind CSS. Experienced in component-based development, API integration, accessibility testing, internationalization and automated frontend testing. Collaborated with developers and designers to deliver software for an industry client.',
    experience: {
      name: 'Tu-Do',
      detail: 'Sponsorship Platform — Tri-Cities Chamber of Commerce',
      links: tudoLinks,
      date: 'Sep 2026 – Dec 2026',
      role: 'Software Developer, BCIT Industry Client Project',
      stack: 'Next.js, React, TypeScript, Vitest',
      bullets: [
        'Developed an interactive sponsorship review workflow for staff edits and approval.',
        'Translated client requirements and usability feedback into workflows with designers and developers.',
        'Authored 35 of 75 merged pull requests, fixed seven client-reported issues, added tests for theme and payment sync.',
      ],
    },
    projects: [
      {
        name: 'Traceback',
        detail: 'Local-First Debugging Assistant',
        links: tracebackLinks,
        date: 'Dec 2026',
        stack: 'React, TypeScript, Vite, Tailwind CSS, shadcn/ui',
        role: 'Independent Developer',
        bullets: [
          'Developed a React app, VS Code sidebar and browser demo for a local-first debugger.',
          'Designed guided debugging workflows with beginner and advanced modes, progressive hints and exercises.',
          'Implemented frontend tests with Vitest and React Testing Library for inputs, errors and uploads.',
        ],
      },
      {
        name: 'Network Growth Assistant',
        detail: 'Networking Platform',
        links: networkGrowthLinks,
        date: 'Oct 2026 – Present',
        stack: 'Next.js, React, TypeScript, Tailwind CSS, shadcn/ui',
        role: 'Independent Developer',
        bullets: [
          'Developed responsive interfaces with Next.js App Router, persistent themes and mobile-adaptive layouts.',
          'Implemented English and Canadian French localization and Playwright/axe-core accessibility checks.',
        ],
      },
      {
        name: 'SignalDesk',
        detail: 'News Coverage Comparison Dashboard',
        links: signaldeskLinks,
        date: 'Nov 2026',
        stack: 'React, TypeScript, Tailwind CSS, shadcn/ui, FastAPI',
        role: 'Independent Developer',
        bullets: [
          'Developed data-driven dashboards for news summaries, claim comparisons and pipeline health.',
          'Added tests for API responses, insufficient-evidence states and private workspaces using simulated dependencies.',
        ],
      },
    ],
    skills: [
      ['Languages', 'TypeScript, JavaScript, SQL, HTML5, CSS3'],
      ['Frontend', 'React, Next.js, Tailwind CSS, shadcn/ui, VS Code Extension API'],
      [
        'Engineering & Testing',
        'Architecture, State Management, Responsive Design, Accessibility, Vitest, Playwright, axe-core',
      ],
      ['Tools', 'Git, GitHub Actions (CI/CD), Docker, Vercel, Vite, Figma, React Testing Library'],
      ['Backend & Integration', 'REST APIs, Node.js, FastAPI, PostgreSQL, Supabase, SQLAlchemy, Pydantic'],
    ],
  },
]
