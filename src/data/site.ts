/**
 * One place for every fact about the site that changes over time.
 * Update these before each application season.
 */
export const site = {
  /**
   * Canonical origin, no trailing slash. Used for canonical links, Open Graph
   * images, JSON-LD and the sitemap. Change this the day you connect a custom
   * domain in Vercel (currently https://shervin-babaei.me) and redeploy.
   */
  url: 'https://shervin-babaei.me',
  name: 'Shervin Babaei',
  role: 'Full-stack developer',
  location: 'Vancouver, BC',
  email: 'shervinb22@gmail.com',
  github: 'https://github.com/ShervinBabaei2007',
  /** This site's own repository (`owner/repo`). Its commits are counted but not listed under "Recent work". */
  siteRepo: 'ShervinBabaei2007/Shervin-Portfolio',
  linkedin: 'https://www.linkedin.com/in/shervin-babaei/',
  /** The PDF in public/, and the name it saves under. vercel.json sets the same name in Content-Disposition. */
  resume: { href: '/Shervin-Babaei-Resume.pdf', filename: 'Shervin-Babaei-Resume.pdf' },
  school: 'BCIT',
  program: 'Diploma in Full-Stack Web Development',
  graduation: 'May 2027',

  /**
   * The hiring facts shown on the site, resume and README. Leave `from` empty until a start date is confirmed; when
   * it is, fill in the first month (for example 'June 2027') and, if it applies, `term`. The role, level, location,
   * relocation and authorization wording stays the same either way.
   */
  availability: {
    from: '' as string,
    term: '' as string,
    home: 'Vancouver',
    employment: 'full-time',
    level: 'new-grad',
    focus: 'software engineering roles, full-stack or backend',
    area: 'relocations',
    workAuthorization: 'Legally authorized to work in Canada without sponsorship',
  },
}

/** The one-line availability sentence shown on the site. */
export function availabilityLine(availability = site.availability): string {
  const { from, term, home, employment, level, focus, area, workAuthorization } = availability
  const start = from ? ` Available from ${from}${term ? ` for ${term}` : ''}.` : ''
  return `Based in ${home}. Seeking ${employment} ${level} ${focus}. Open to ${area}. ${workAuthorization}.${start}`
}

/** The compact status line above the home-page name. */
export function heroAvailabilityLine(availability = site.availability): string {
  const { from, term, employment, level, area } = availability
  const timing = from ? `Available ${from}${term ? ` for ${term}` : ''}` : `Graduating ${site.graduation}`
  return `Seeking ${employment} ${level} roles · ${timing} · Open to ${area}`
}

/** The phone-width status line; the month is graduation, not an available-from date. */
export function heroAvailabilityShortLine(availability = site.availability): string {
  const { from, term, employment, level } = availability
  const timing = from ? `Available ${from}${term ? ` for ${term}` : ''}` : `Graduating ${site.graduation}`
  return `${employment} ${level} · ${timing}`
}

/** The compact status line in the footer contact band. */
export function footerAvailabilityLine(availability = site.availability): string {
  const { from, term, area } = availability
  const timing = from ? `Available ${from}${term ? ` for ${term}` : ''}` : `Graduating ${site.graduation}`
  return `${timing} · Open to ${area}`
}

/** The one-line location, relocation and authorization row at the top of the resume. */
export function resumeAvailabilityLine(availability = site.availability): string {
  const { from, term, area, workAuthorization } = availability
  const start = from ? [`Available ${from}${term ? ` for ${term}` : ''}`] : []
  return [site.location, `Open to ${area}`, ...start, workAuthorization].join(' | ')
}
