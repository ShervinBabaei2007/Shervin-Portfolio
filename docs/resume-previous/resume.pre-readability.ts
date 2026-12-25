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
      'Developed web applications for an industry client and independent software projects using React, TypeScript, Next.js, Node.js, Python, FastAPI and PostgreSQL. Published a VS Code extension and contributed to open-source software. Experienced in REST API development, database design, automated testing, CI/CD and cross-functional collaboration.',
    experience: {
      name: 'Tu-Do',
      detail: 'Sponsorship Management Platform — Tri-Cities Chamber of Commerce',
      links: tudoLinks,
      date: 'Sep 2026 – Dec 2026',
      role: 'Software Developer, BCIT Industry Client Project',
      stack: 'Next.js, React, TypeScript, Vitest',
      bullets: [
        'Developed a contract-to-task workflow that automates sponsorship task creation while allowing Chamber staff to review, edit and approve suggestions before scheduling.',
        'Established Git workflows, pull request templates and automated testing within a six-person multidisciplinary team; authored 35 of 75 merged pull requests.',
        'Resolved all seven client-reported issues and implemented regression tests covering bidirectional payment-task synchronization and persistent user preferences.',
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
          'Developed a full-stack debugging assistant that parses Python and JavaScript stack traces, identifies duplicate errors and generates explanations using a local LLM.',
          'Implemented background analysis jobs, Pydantic response validation and fallback mechanisms to handle invalid model responses.',
          'Published v1.2.0 on the VS Code Marketplace. Achieved 93.5% benchmark accuracy (174/186), with zero false positives in the evaluated test set.',
        ],
      },
      {
        name: 'SignalDesk',
        detail: 'News Coverage Comparison Platform',
        links: signaldeskLinks,
        date: 'Nov 2026',
        stack: 'Python, FastAPI, React, TypeScript, PostgreSQL, Docker',
        role: 'Independent Developer',
        bullets: [
          'Developed a full-stack platform integrating RSS ingestion, cross-source claim comparison and evidence-based discrepancy detection.',
          'Implemented PostgreSQL storage, private workspaces and SSRF protection for feed URLs, redirects and DNS rebinding.',
          'Automated testing using simulated network and model dependencies; integrated Docker and GitHub Actions CI.',
        ],
      },
      {
        name: 'Network Growth Assistant',
        detail: 'Professional Networking Platform',
        links: networkGrowthLinks,
        date: 'Oct 2026 – Present',
        stack: 'Next.js, React, TypeScript, PostgreSQL, Supabase',
        role: 'Independent Developer',
        bullets: [
          'Developed a networking and job-search application with automated regression tests enforcing invitation status and connection-counting rules.',
          'Designed a PostgreSQL schema with composite foreign keys and row-level security, using pgTAP tests to verify data integrity and workspace access controls.',
        ],
      },
    ],
    skills: [
      ['Languages', 'TypeScript, JavaScript, Python, SQL'],
      ['Frontend', 'React, Next.js, HTML5, CSS3, Tailwind CSS, shadcn/ui'],
      ['Backend', 'Node.js, Express, FastAPI, REST APIs, Pydantic, SQLAlchemy'],
      ['Databases', 'PostgreSQL, MongoDB, SQLite, Redis, Supabase'],
      ['Engineering', 'REST API Development, Software Architecture, Database Design, State Management, Code Review'],
      ['Testing & DevOps', 'Vitest, pytest, Playwright, Docker, Git, GitHub Actions (CI/CD), Vercel'],
    ],
  },
  {
    ...resumeVariantOptions.backend,
    note: 'APIs, databases, concurrency and reliability',
    summary:
      'Developed REST APIs, data processing pipelines and database-backed applications using Python, FastAPI, Node.js and PostgreSQL. Experienced in database design, authentication, API security, concurrency, automated testing and CI/CD. Contributed to an industry client project and published a VS Code extension.',
    experience: {
      name: 'Tu-Do',
      detail: 'Sponsorship Management Platform — Tri-Cities Chamber of Commerce',
      links: tudoLinks,
      date: 'Sep 2026 – Dec 2026',
      role: 'Software Developer, BCIT Industry Client Project',
      stack: 'Next.js, TypeScript, React, Vitest',
      bullets: [
        'Implemented contract-processing workflows that save only approved sponsorship tasks and synchronize unpaid contract payments with calendar tasks.',
        'Established Git workflows and automated testing for a six-person development and design team; authored 35 of 75 merged pull requests.',
        'Resolved all seven client-reported issues and developed regression tests for payment-task synchronization, persistent state and storage-key migration.',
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
          'Designed a FastAPI backend that parses Python and JavaScript stack traces and deduplicates errors using SHA-256 fingerprints.',
          'Implemented background processing, request timeouts, Pydantic response validation and fallback mechanisms; added tests for invalid model responses and prompt injection.',
          'Published v1.2.0 on the VS Code Marketplace. Achieved 93.5% benchmark accuracy (174/186), with zero false positives in the evaluated test set.',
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
          'Developed JWT-protected REST API endpoints for workshop management, attendance and reviews; authored 28 of 64 merged pull requests within a three-person team.',
          'Eliminated a booking race condition in a personal fork using an atomic MongoDB operation, verifying that only one of eight concurrent requests could reserve the final available seat.',
        ],
      },
      {
        name: 'SignalDesk',
        detail: 'News Coverage Comparison Platform',
        links: signaldeskLinks,
        date: 'Nov 2026',
        stack: 'Python, FastAPI, PostgreSQL, Docker',
        role: 'Independent Developer',
        bullets: [
          'Developed an RSS ingestion and data processing pipeline with cross-source claim comparison, feed failure monitoring and response-time tracking.',
          'Implemented SSRF protection through destination-address and redirect validation to prevent feed requests from accessing restricted network resources.',
          'Containerized the application with Docker and integrated automated testing and continuous integration through GitHub Actions.',
        ],
      },
    ],
    skills: [
      ['Languages', 'Python, TypeScript, JavaScript, SQL'],
      ['Backend', 'FastAPI, Node.js, Express, REST APIs, JWT, Pydantic, SQLAlchemy'],
      ['Databases', 'PostgreSQL, MongoDB, SQLite, Redis, Supabase'],
      ['Engineering', 'Database Design, Authentication, Authorization, Concurrency, Data Validation, API Security'],
      ['Testing & DevOps', 'pytest, Vitest, Docker, Git, GitHub Actions (CI/CD), Playwright, Vercel'],
    ],
  },
  {
    ...resumeVariantOptions.frontend,
    note: 'React, Next.js, accessibility and UX',
    summary:
      'Developed responsive, accessible web applications using React, Next.js, TypeScript and Tailwind CSS. Experienced in component-based development, API integration, accessibility testing, internationalization and automated frontend testing. Collaborated with developers and designers to deliver software for an industry client.',
    experience: {
      name: 'Tu-Do',
      detail: 'Sponsorship Management Platform — Tri-Cities Chamber of Commerce',
      links: tudoLinks,
      date: 'Sep 2026 – Dec 2026',
      role: 'Software Developer, BCIT Industry Client Project',
      stack: 'Next.js, React, TypeScript, Vitest',
      bullets: [
        'Developed an interactive contract-review workflow enabling Chamber staff to review, modify and approve sponsorship tasks before adding them to the calendar.',
        'Translated client requirements and usability feedback into interactive sponsorship management workflows while collaborating with a multidisciplinary team of developers and designers.',
        'Authored 35 of 75 merged pull requests, resolved all seven client-reported issues and implemented regression tests for theme persistence and payment-task synchronization.',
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
          'Developed a React web application, published VS Code extension sidebar and browser-based interactive demo for a local-first debugging assistant.',
          'Designed guided debugging workflows with beginner and advanced modes, progressive hints and interactive learning exercises.',
          'Implemented frontend tests using Vitest and React Testing Library to validate user inputs, server error handling and file-upload restrictions.',
        ],
      },
      {
        name: 'Network Growth Assistant',
        detail: 'Professional Networking Platform',
        links: networkGrowthLinks,
        date: 'Oct 2026 – Present',
        stack: 'Next.js, React, TypeScript, Tailwind CSS, shadcn/ui',
        role: 'Independent Developer',
        bullets: [
          'Developed responsive application interfaces using Next.js App Router, including persistent themes and mobile-adaptive list and card layouts.',
          'Implemented responsive layouts, English and Canadian French localization, and automated accessibility checks using Playwright and axe-core.',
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
          'Developed data-driven dashboard interfaces presenting news summaries, claim comparisons, source profiles and pipeline health information.',
          'Implemented automated frontend tests for API responses, insufficient-evidence states and private workspace behaviour using simulated dependencies.',
        ],
      },
    ],
    skills: [
      ['Languages', 'TypeScript, JavaScript, HTML5, CSS3, SQL'],
      ['Frontend', 'React, Next.js, Tailwind CSS, shadcn/ui'],
      [
        'Engineering',
        'Component-Based Architecture, State Management, Responsive Design, Accessibility, Internationalization',
      ],
      ['Testing', 'Vitest, React Testing Library, Playwright, axe-core, End-to-End Testing'],
      ['Tools', 'Git, GitHub Actions (CI/CD), Vite, Vercel, Figma'],
      ['Backend & Integration', 'REST APIs, Node.js, Express, FastAPI, PostgreSQL, Supabase'],
    ],
  },
]
