import { Download } from 'lucide-react'
import { Fragment } from 'react'
import { Link } from 'react-router'
import { cn } from '@/lib/utils'
import { resume } from '../data/resume'
import { site } from '@/data/site'

/*
 * One plain, single-column document: no cards, icons or decoration, so it reads the same in a parser, on
 * screen and on paper. It copies public/Shervin-Babaei-Resume.pdf: print: sizes are the PDF's point sizes and
 * screen sizes are about 1.4x them. Colours and the font live on .resume-sheet in tailwind.css, next to the
 * @page margins. The page must print on one US Letter page; cut content rather than shrink it.
 */
// On phones, an invisible box around each link makes it big enough to tap.
const tapTarget =
  "max-[620px]:relative max-[620px]:after:absolute max-[620px]:after:inset-y-[-12px] max-[620px]:after:inset-x-[-4px] max-[620px]:after:content-['']"
const accent = 'text-[var(--resume-accent)]'
const ink = 'text-[var(--resume-ink)]'
const onwardLink =
  'inline-flex min-h-11 items-center text-[15px] text-foreground underline decoration-1 underline-offset-4 hover:text-primary'
const link = cn(accent, 'font-bold no-underline underline-offset-[3px] hover:underline', tapTarget)
const section = 'mt-7 print:mt-[9pt]'
// The light rule after the heading runs to the right edge, as in the PDF.
const sectionHeading = cn(
  accent,
  "mb-2.5 flex items-center gap-3.5 font-[family-name:inherit] text-[15px] leading-[normal] font-bold tracking-normal uppercase after:flex-1 after:border-t after:border-[var(--resume-rule)] after:content-[''] print:mb-[5pt] print:break-after-avoid print:gap-[10pt] print:text-[11pt]",
)
// Plain strings, not cn: tailwind-merge would drop the leading-* when a text-* size follows it.
const body = 'text-[15px] leading-[1.5] print:text-[10.5pt] print:leading-[1.2]'
const small = 'text-[14px] leading-[1.5] print:text-[10pt] print:leading-[1.2]'
const rowSplit = 'flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5'
const rowDate = `${small} whitespace-nowrap`

/** The /resume page, a copy of the downloadable PDF. */
function ResumePage() {
  return (
    <article
      className="section-wrap max-w-[880px] pt-[clamp(40px,6vw,72px)] pb-[clamp(88px,10vw,144px)] print:m-0 print:w-full print:max-w-none print:p-0"
      aria-labelledby="resume-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-3.5 print:hidden">
        <p className="m-0 font-mono text-[13px] text-muted-foreground">
          <span className="text-primary">~</span> $ cat resume.pdf
        </p>
        <a
          href={site.resume.href}
          download={site.resume.filename}
          className="inline-flex h-11 items-center gap-2.5 rounded-full bg-foreground px-5 text-[15px] text-background no-underline transition-colors hover:bg-primary-fill hover:text-primary-foreground"
        >
          Download PDF <Download size={16} aria-hidden="true" />
        </a>
      </div>

      <div className="resume-sheet mt-6 rounded-md border border-foreground/15 px-12 pt-9 pb-11 max-[620px]:px-[18px] max-[620px]:pt-[22px] max-[620px]:pb-[26px] print:m-0 print:rounded-none print:border-0 print:p-0 print:leading-[1.2]">
        <header className="text-center">
          <h1
            id="resume-title"
            className={cn(
              ink,
              'font-[family-name:inherit] text-[38px] leading-[1.1] font-bold tracking-normal print:text-[27pt]',
            )}
          >
            {resume.name}
          </h1>
          <p className="mt-1 text-[18px] font-bold print:mt-[2pt] print:text-[13pt]">{resume.title}</p>
          {/* The location leads the contact line, which keeps the summary on the same single page. On a phone it
              takes its own line, so no dot is left hanging where the line wraps. */}
          <p className="mt-1.5 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1 text-[15px] print:mt-[3pt] print:gap-x-[9pt] print:text-[10.5pt]">
            <span className="max-[620px]:basis-full">{resume.location}</span>
            {resume.links.map((item, index) => (
              <Fragment key={item.href}>
                <span
                  className={cn(
                    'rounded-full border-[1.5px] border-[var(--resume-dot)] print:border-[1pt]',
                    index === 0 && 'max-[620px]:hidden',
                  )}
                  aria-hidden="true"
                />
                <a
                  className={link}
                  href={item.href}
                  {...(item.href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noreferrer' })}
                >
                  {item.label}
                </a>
              </Fragment>
            ))}
          </p>
        </header>

        <section className={section} aria-labelledby="resume-summary">
          <h2 id="resume-summary" className={sectionHeading}>
            Professional Summary
          </h2>
          <p className={body}>{resume.summary}</p>
        </section>

        {/* Graduating in May 2027: education first says new grad before the projects show the work. */}
        <section className={section} aria-labelledby="resume-education">
          <h2 id="resume-education" className={sectionHeading}>
            Education
          </h2>
          <div className={rowSplit}>
            <strong className="text-[17px] font-bold print:text-[12pt]">{resume.education.school}</strong>
            <span className={rowDate}>{resume.education.date}</span>
          </div>
          {/* The program and average share a row like the school and date; the rest read as "Label: value" lines,
              the same pattern as the skills. */}
          <div className={cn(rowSplit, 'mt-0.5 print:mt-[1pt]')}>
            <span className={body}>{resume.education.program}</span>
            <span className={rowDate}>{resume.education.gpa}</span>
          </div>
          <p className={cn(small, 'mt-0.5 print:mt-[1pt]')}>
            <b className="font-bold">Relevant coursework:</b> {resume.education.coursework}
          </p>
          <p className={cn(small, 'mt-0.5 print:mt-[1pt]')}>
            <b className="font-bold">Award:</b> {resume.education.award}
          </p>
        </section>

        <section className={section} aria-labelledby="resume-projects">
          <h2 id="resume-projects" className={sectionHeading}>
            Selected Projects
          </h2>
          {resume.projects.map((project, index) => (
            <div className={cn(index > 0 && 'mt-5 print:mt-[6pt]', 'print:break-inside-avoid')} key={project.name}>
              {/* Title and date share the first row; role, tools and links share the second, so a long title can
                  never push the date down and the links always stay together on the right. */}
              <div className={rowSplit}>
                <p className="min-w-0">
                  <strong className="mr-3 text-[18px] font-bold print:mr-[9pt] print:text-[13pt]">
                    {project.name}
                  </strong>
                  {project.detail && <span className={small}>· {project.detail}</span>}
                </p>
                <span className={rowDate}>{project.date}</span>
              </div>
              <div className={cn(small, 'mt-0.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1')}>
                <p className="min-w-0 flex-1">
                  {project.role && <b className="mr-2 font-bold print:mr-[8pt]">{project.role}</b>}
                  {project.role && <span aria-hidden="true">· </span>}
                  {project.stack}
                </p>
                {project.links && (
                  <p className="flex flex-none flex-wrap gap-x-4 gap-y-1 whitespace-nowrap max-[620px]:basis-full print:gap-x-[12pt]">
                    {project.links.map((item, linkIndex) => (
                      <Fragment key={item.href}>
                        {linkIndex > 0 && (
                          <span aria-hidden="true" className="text-[var(--resume-dot)]">
                            ·
                          </span>
                        )}
                        <a
                          className={cn(
                            link,
                            'inline-flex min-h-7 items-center text-[13.5px] print:min-h-0 print:text-[9.5pt] pointer-coarse:min-h-11',
                          )}
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {item.label}
                        </a>
                      </Fragment>
                    ))}
                  </p>
                )}
              </div>
              <ul className="mt-1.5 list-disc pl-5 marker:text-[var(--resume-accent)] print:mt-[2pt] print:pl-[13pt]">
                {project.bullets.map((bullet) => (
                  <li key={bullet} className={cn(body, 'my-1 print:my-[1pt]')}>
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className={section} aria-labelledby="resume-skills">
          <h2 id="resume-skills" className={sectionHeading}>
            Technical Skills
          </h2>
          <dl className="grid gap-1 print:gap-[2pt]">
            {resume.skills.map(([label, value]) => (
              // One line of running text per row, not two columns, so a resume parser keeps each label with its skills.
              <div key={label} className={body}>
                <dt className="inline font-bold">{label}:</dt> <dd className="inline">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
      <p className="mt-8 mb-0 flex flex-wrap gap-x-6 gap-y-1 print:hidden">
        <Link className={onwardLink} to="/projects">
          See the work behind it&nbsp;<span aria-hidden="true">→</span>
        </Link>
        <Link className={onwardLink} to="/contact">
          Get in touch&nbsp;<span aria-hidden="true">→</span>
        </Link>
      </p>
    </article>
  )
}

export default ResumePage
