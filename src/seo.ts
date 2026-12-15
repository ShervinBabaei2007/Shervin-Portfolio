import { findNote, notes } from './data/notes'
import { findProject, projects } from './data/projects'
import { site } from './data/site'

/** Everything a page needs in its <head>: title, share card and structured data. */
export type PageMeta = {
  title: string
  description: string
  path: string
  /** Absolute URL of a 1200×630 PNG. SVG previews are ignored by LinkedIn, Slack and iMessage. */
  image: string
  type: 'website' | 'article' | 'profile'
  jsonLd: Record<string, unknown>[]
  noindex?: boolean
}

// Structured data describing the site owner, for search engines.
const person = {
  '@type': 'Person',
  '@id': `${site.url}/#person`,
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: `mailto:${site.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Vancouver', addressRegion: 'BC', addressCountry: 'CA' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'British Columbia Institute of Technology' },
  image: `${site.url}/about/portrait-sunlit-480.jpg`,
  sameAs: [site.github, site.linkedin],
  knowsAbout: [
    'React',
    'TypeScript',
    'Node.js',
    'Express',
    'MongoDB',
    'Redis',
    'Python',
    'FastAPI',
    'SQLite',
    'Local LLMs',
  ],
}

// Adds the schema.org header every standalone JSON-LD block needs.
const withContext = (node: Record<string, unknown>) => ({ '@context': 'https://schema.org', ...node })

/** Home, then each crumb in order, as the breadcrumb trail search results show under the title. */
const breadcrumbs = (...crumbs: { name: string; path: string }[]) =>
  withContext({
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...crumbs].map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: `${site.url}${crumb.path === '/' ? '' : crumb.path}`,
    })),
  })

/** Search results cut descriptions at about 160 characters, so longer ones end at a word, with an ellipsis. */
export const DESCRIPTION_MAX = 160
const clip = (text: string) =>
  text.length <= DESCRIPTION_MAX ? text : `${text.slice(0, DESCRIPTION_MAX - 1).replace(/[\s,;:.]+\S*$/, '')}…`

/** Every URL that gets prerendered and listed in the sitemap. */
export const staticRoutes = [
  '/',
  '/about',
  '/contact',
  '/resume',
  '/how-its-built',
  '/projects',
  '/ai-workflow',
  '/writeups',
  '/lab',
  ...projects.map((project) => `/work/${project.slug}`),
  ...notes.map((note) => `/writeups/${note.slug}`),
]

/** The title, description, share image and structured data for a URL (unknown URLs get the 404 meta). */
export function getPageMeta(pathname: string): PageMeta {
  const meta = pageMeta(pathname)
  return { ...meta, description: clip(meta.description) }
}

function pageMeta(pathname: string): PageMeta {
  // Drop trailing slashes so /resume/ and /resume share one entry; the home page stays '/'.
  const path = pathname.replace(/\/+$/, '') || '/'
  // Share images are generated into public/og by `npm run og:images`.
  const image = (name: string) => `${site.url}/og/${name}.png`

  if (path === '/') {
    return {
      title: `${site.name} · Full-Stack Developer in Vancouver`,
      description: `${site.name} is a full-stack developer and BCIT student based in Vancouver, open to full-stack developer roles in Vancouver and Toronto. Top 6 of 36 at Hack the Break 2026.`,
      path,
      image: image('home'),
      type: 'profile',
      jsonLd: [withContext(person), withContext({ '@type': 'WebSite', name: site.name, url: site.url })],
    }
  }

  if (path === '/about') {
    return {
      title: `About | ${site.name}`,
      description: `About ${site.name}: how I got into software, how I debug and work on a team, the tools I have shipped with, and quick answers for employers.`,
      path,
      image: image('home'),
      type: 'profile',
      jsonLd: [withContext({ '@type': 'ProfilePage', url: `${site.url}${path}`, mainEntity: person })],
    }
  }

  if (path === '/contact') {
    return {
      title: `Contact | ${site.name}`,
      description: `Get in touch with ${site.name}, based in Vancouver and open to full-stack developer roles in Vancouver and Toronto.`,
      path,
      image: image('home'),
      type: 'website',
      jsonLd: [withContext(person)],
    }
  }

  if (path === '/resume') {
    return {
      title: `Resume | ${site.name}`,
      description: `Resume of ${site.name}, full-stack developer and BCIT Full-Stack Web Development student based in Vancouver, open to full-stack developer roles in Vancouver and Toronto.`,
      path,
      image: image('home'),
      type: 'profile',
      jsonLd: [withContext(person)],
    }
  }

  if (path === '/how-its-built') {
    return {
      title: `How this site is built | ${site.name}`,
      description: 'The stack, tests, accessibility checks, and performance decisions behind this portfolio.',
      path,
      image: image('home'),
      type: 'article',
      jsonLd: [withContext(person)],
    }
  }

  if (path === '/ai-workflow') {
    return {
      title: `How I build with AI | ${site.name}`,
      description:
        'How I use AI as an engineering tool: repository context, skills and agents, documented corrections, verification, security boundaries, and benchmarks.',
      path,
      image: image('home'),
      type: 'article',
      jsonLd: [
        withContext({
          '@type': 'WebPage',
          name: 'How I Build with AI',
          description:
            'How I use AI as an engineering tool: repository context, skills and agents, documented corrections, verification, security boundaries, and benchmarks.',
          url: `${site.url}${path}`,
          author: { '@id': `${site.url}/#person`, '@type': 'Person', name: site.name },
        }),
        breadcrumbs({ name: 'AI Workflow', path }),
        withContext(person),
      ],
    }
  }

  if (path === '/lab') {
    return {
      title: `Rate-limiter lab | ${site.name}`,
      description:
        'An interactive rate-limiter demo that reproduces a real bug from my ThinkBoard project: one shared key let one visitor use up the whole request budget, and the per-visitor fix.',
      path,
      image: image('home'),
      type: 'website',
      jsonLd: [withContext(person)],
    }
  }

  if (path === '/projects') {
    return {
      title: `Projects | ${site.name}`,
      description:
        'Every project I have built, from full-stack apps to a Discord bot, with the stack and what each taught me.',
      path,
      image: image('projects'),
      type: 'website',
      jsonLd: [withContext(person)],
    }
  }

  if (path === '/writeups') {
    return {
      title: `Writing | ${site.name}`,
      description:
        'Short writeups on bugs I found in my own projects, how the underlying systems work, and what I changed.',
      path,
      image: image('writeups'),
      type: 'website',
      jsonLd: [withContext(person)],
    }
  }

  const note = path.startsWith('/writeups/') ? findNote(path.slice('/writeups/'.length)) : undefined
  if (note) {
    return {
      title: `${note.title} | ${site.name}`,
      description: note.summary,
      path,
      image: image(`writeup-${note.slug}`),
      type: 'article',
      jsonLd: [
        withContext({
          '@type': 'TechArticle',
          headline: note.title,
          description: note.summary,
          datePublished: note.date,
          dateModified: note.date,
          image: image(`writeup-${note.slug}`),
          url: `${site.url}${path}`,
          author: { '@id': `${site.url}/#person`, '@type': 'Person', name: site.name },
        }),
        breadcrumbs({ name: 'Writing', path: '/writeups' }, { name: note.title, path }),
      ],
    }
  }

  const slug = path.startsWith('/work/') ? path.slice('/work/'.length) : undefined
  const project = findProject(slug)
  if (project) {
    const repository = project.github ?? project.teamRepo
    return {
      title: `${project.name} case study | ${site.name}`,
      description: `${project.subtitle} ${project.highlight}.`,
      path,
      image: image(project.slug),
      type: 'article',
      jsonLd: [
        withContext({
          '@type': repository ? 'SoftwareSourceCode' : 'CreativeWork',
          name: project.name,
          description: project.summary,
          url: `${site.url}${path}`,
          image: image(project.slug),
          author: { '@id': `${site.url}/#person` },
          keywords: project.stack.join(', '),
          ...(repository ? { codeRepository: repository } : {}),
          ...(project.live || project.links?.length
            ? { sameAs: [project.live, ...(project.links?.map((link) => link.href) ?? [])].filter(Boolean) }
            : {}),
        }),
        breadcrumbs({ name: 'Work', path: '/projects' }, { name: project.name, path }),
        withContext(person),
      ],
    }
  }

  return {
    title: `Page not found | ${site.name}`,
    description: 'This page does not exist.',
    path,
    image: image('home'),
    type: 'website',
    jsonLd: [],
    noindex: true,
  }
}

// Escapes text so it is safe inside an HTML attribute or the <title>.
const escapeAttr = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Serialised <head> tags, written into each prerendered HTML file. */
export function renderHeadTags(meta: PageMeta): string {
  const url = `${site.url}${meta.path}`
  const tags = [
    `<title>${escapeAttr(meta.title)}</title>`,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    meta.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${meta.type}" />`,
    `<meta property="og:site_name" content="${escapeAttr(site.name)}" />`,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${meta.image}" />`,
    '<meta property="og:image:type" content="image/png" />',
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${escapeAttr(meta.title)}" />`,
    '<meta property="og:locale" content="en_CA" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`,
    `<meta name="twitter:image" content="${meta.image}" />`,
    // Escaping `<` stops a "</script>" inside the data from closing the tag early.
    ...meta.jsonLd.map(
      (node) => `<script type="application/ld+json">${JSON.stringify(node).replace(/</g, '\\u003c')}</script>`,
    ),
  ]
  return tags.join('\n    ')
}
