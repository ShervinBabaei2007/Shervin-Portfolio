import { availabilityLine, site } from './site'
import { facts } from './facts'

/** A labelled link on the resume. */
export type ResumeLink = { label: string; href: string }

/** One project entry in the resume's projects section. */
export type ResumeProject = {
  name: string
  detail?: string
  links?: ResumeLink[]
  date: string
  stack: string
  role?: string
  bullets: string[]
}

/*
 * Source for both the /resume page and the downloadable PDF
 * (`npm run resume:pdf` prints the page to public/Shervin-Babaei-Resume.pdf).
 * Every bullet matches the code and commit history of the linked repo.
 * Only list a skill if you can point to a project that uses it.
 */
export const resume = {
  name: site.name,
  title: 'Full-Stack Software Developer',
  links: [
    { label: site.email, href: `mailto:${site.email}` },
    { label: 'Portfolio', href: site.url },
    { label: 'GitHub', href: site.github },
    { label: 'LinkedIn', href: site.linkedin },
  ] satisfies ResumeLink[],
  summary: `Full-stack developer and BCIT student (${facts.gpa} GPA, graduating ${site.graduation}). ${availabilityLine()} Also open to co-op and internship roles. Builds, tests, and deploys web applications with REST APIs, PostgreSQL and MongoDB, sign-in flows, Docker, and CI pipelines. Top 6 of 36 teams at ${facts.hackathon.name}.`,
  education: {
    school: 'British Columbia Institute of Technology (BCIT)',
    gpa: `GPA: ${facts.gpa}`,
    date: `Expected ${site.graduation}`,
    program: site.program,
    coursework:
      'Data Structures & Algorithms, Object-Oriented Programming, Web Database Technologies, JavaScript Frameworks & Server, C# & ASP.NET Web Application Development, Agile Software Development, UI/UX Development',
  },
  skills: [
    ['Languages & Core', 'TypeScript, JavaScript (ES6+), Python, SQL, C++, HTML5, CSS3'],
    ['Frontend', 'React, Next.js, Vite, Tailwind CSS, shadcn/ui, Chakra UI'],
    ['Backend & Cloud', 'Node.js, Express.js, FastAPI, RESTful APIs, WebSockets, Python asyncio'],
    ['Databases', 'PostgreSQL, MongoDB, Supabase, Redis, SQLite, Mongoose'],
    ['DevOps & Security', 'Docker, Git, GitHub Actions, Azure, Vercel, Nginx, OAuth 2.0/JWT, RBAC'],
    [
      'Testing & Applied AI',
      'Vitest, Playwright, axe-core, pytest, Integration Testing, Claude Code, OpenRouter, Ollama, LangChain',
    ],
  ] as [string, string][],
  projects: [
    {
      name: 'Tu-Do',
      detail: 'Sponsorship Tracker for the Tri-Cities Chamber of Commerce',
      links: [
        { label: 'Team Repo', href: 'https://github.com/Tinabcit/IDSP-3380-Group-6' },
        { label: 'Case Study', href: `${site.url}/work/tu-do` },
      ],
      date: 'Sep 2026 – Dec 2026',
      stack: 'Next.js, React, TypeScript, Tailwind CSS, Vitest',
      role: 'Lead Developer & Technical Lead',
      bullets: [
        'Led development for a team of three developers and three designers: planned the work, reviewed pull requests, and was the top contributor (96 commits) through the handoff to the client.',
        'Connected contract upload to a staff review step, and made each contract payment a calendar task that stays in sync both ways, covered by unit tests.',
        'Fixed all seven issues from client testing, including a theme that switched at random because two screens saved it under different storage keys; unified the key and migrated saved values.',
      ],
    },
    {
      name: 'SignalDesk',
      detail: 'AI News Intelligence & Cross-Source Analysis Platform',
      links: [
        { label: 'Live App', href: 'https://signaldesk-lemon.vercel.app' },
        { label: 'Repo', href: 'https://github.com/ShervinBabaei2007/SignalDesk' },
        { label: 'Case Study', href: `${site.url}/work/signaldesk` },
      ],
      date: 'Oct 2026 – Nov 2026',
      stack: 'Python, FastAPI, React, TypeScript, PostgreSQL, SQLite, Docker, GitHub Actions',
      role: 'Solo Developer',
      bullets: [
        'Architected an automated news analysis system combining text matching with smart semantic search to group coverage and compare conflicting story claims across outlets.',
        'Built private workspaces with signed session tokens, per-IP limits on workspace creation, and an SSRF guard that resolves every user-added feed URL and refuses private addresses and redirects to them.',
        'Created a comprehensive system health dashboard tracking response speeds and feed uptime, backed by containerized workflows and automated code testing.',
      ],
    },
    {
      name: 'Network Growth Assistant',
      detail: 'Full-Stack Networking Platform',
      links: [
        { label: 'Live App', href: 'https://linkedin-network-growth-assistance.vercel.app' },
        { label: 'Repo', href: 'https://github.com/ShervinBabaei2007/Network-Growth-Assistance' },
        { label: 'Case Study', href: `${site.url}/work/network-growth-assistant` },
      ],
      date: 'Oct 2026 – Present',
      stack: 'Next.js, React, TypeScript, PostgreSQL, Supabase, Vercel, Vitest, Playwright',
      role: 'Solo Developer',
      bullets: [
        'Built a full-stack outreach and job-application tracker featuring verified contact discovery, live link health checks, and detailed networking metrics.',
        'Enforced tenant data isolation via PostgreSQL RLS and maintained production reliability with 1,500+ automated unit and E2E tests.',
        'Built a background alert pipeline that retries failed deliveries with growing delays (15 minutes, 1 hour, 6 hours) before marking them failed, and shipped every signed-in page in English and Canadian French.',
      ],
    },
    {
      name: 'SkillMatch',
      detail: 'Workshop Discovery Marketplace',
      links: [
        { label: 'Live App', href: 'https://skillmatch-web.vercel.app/' },
        { label: 'Team Repo', href: 'https://github.com/ClaisaZ/IDSP-MarketPlace-FSWD' },
        { label: 'Case Study', href: `${site.url}/work/skillmatch` },
      ],
      date: 'Mar 2026 – May 2026',
      stack: 'React, TypeScript, Node.js, Express, MongoDB, Mongoose, JWT',
      role: 'Backend & DevOps Lead',
      bullets: [
        'Delivered end-to-end workshop registration, QR ticketing, and review systems equipped with secure login and role-based access for students and instructors.',
        'Sped up first load by preloading key routes, splitting React and UI libraries into separately cached chunks, and keeping the MongoDB Atlas connection warm with a scheduled ping.',
        'Wrote the Express routes for attending, reviewing, and hosting a workshop, behind the JWT middleware that protects them.',
      ],
    },
  ] as ResumeProject[],
}
