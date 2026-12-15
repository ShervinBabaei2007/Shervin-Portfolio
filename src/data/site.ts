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
   * Exact availability is what recruiters filter on. Leave `from` empty until a start date is confirmed; when it
   * is, fill in the first month (for example 'June 2027') and, if it applies, `term`. The role and location wording
   * stays the same either way; the start date is added after it.
   */
  availability: {
    from: '' as string,
    term: '' as string,
    home: 'Vancouver',
    roles: 'full-time developer roles',
    area: 'relocation across Canada',
  },
}

/** The one-line availability sentence shown on the site. */
export function availabilityLine(availability = site.availability): string {
  const { from, term, home, roles, area } = availability
  const start = from ? ` Available from ${from}${term ? ` for ${term}` : ''}.` : ''
  return `Based in ${home}. Seeking ${roles}. Open to ${area}.${start}`
}
