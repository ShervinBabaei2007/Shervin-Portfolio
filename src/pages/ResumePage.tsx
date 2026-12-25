import { Download } from 'lucide-react'
import { Fragment, useEffect } from 'react'
import { Link } from 'react-router'
import { Badge } from '@/components/ui/badge'
import { announceResumeDownload } from '@/hooks/useResumeDownload'
import { cn } from '@/lib/utils'
import { useUiStore } from '@/stores/ui'
import { resume, resumeVariants, type ResumeLink, type ResumeVariantId } from '../data/resume'

/*
 * One plain, single-column document: no cards, icons or decoration, so it reads the same in a parser, on
 * screen and on paper. Each version prints to its own PDF in public/. Print sizes are the PDF's point sizes and
 * screen sizes are about 1.4x them. Colours and the font live on .resume-sheet in tailwind.css, next to the
 * @page margins. Every version must print on one US Letter page; cut content rather than shrink it.
 */
// On phones, an invisible box around each link makes it big enough to tap.
const tapTarget =
  "max-[620px]:relative max-[620px]:after:absolute max-[620px]:after:inset-y-[-12px] max-[620px]:after:inset-x-[-4px] max-[620px]:after:content-['']"
const accent = 'text-[var(--resume-accent)]'
const ink = 'text-[var(--resume-ink)]'
const onwardLink =
  'inline-flex min-h-11 items-center text-control text-foreground underline decoration-1 underline-offset-4 transition-colors hover:text-primary active:text-primary'
const link = cn(
  accent,
  'font-bold no-underline underline-offset-[3px] transition-opacity hover:underline active:opacity-75',
  tapTarget,
)
const headerLink = cn(link, 'inline-flex min-h-6 items-center print:min-h-0')
const section = 'mt-7 print:mt-[9pt]'
// The light rule after the heading runs to the right edge, as in the PDF.
const sectionHeading = cn(
  accent,
  "mb-2.5 flex items-center gap-3.5 font-[family-name:inherit] text-control leading-[normal] font-bold tracking-normal uppercase after:flex-1 after:border-t after:border-[var(--resume-rule)] after:content-[''] print:mb-[8pt] print:break-after-avoid print:gap-[10pt] print:text-[11pt]",
)
// Plain strings, not cn: tailwind-merge would drop the leading-* when a text-* size follows it.
const body = 'text-control leading-[1.5] print:text-[10pt] print:leading-[1.25]'
const small = 'text-meta leading-[1.5] print:text-[9.5pt] print:leading-[1.25]'
const rowSplit = 'flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5'
const rowDate = `${small} whitespace-nowrap`
const contactLinks = resume.links.filter((item) => item.href.startsWith('mailto:') || item.href.startsWith('tel:'))
const profileLinks = resume.links.filter((item) => item.href.startsWith('http'))

/** A row of small links on a project or experience entry: "Code | Case study". */
function LinkList({ links }: { links: ResumeLink[] }) {
  return (
    <p className="flex flex-none flex-wrap gap-x-4 gap-y-1 whitespace-nowrap max-[620px]:basis-full print:gap-x-[12pt]">
      {links.map((item, index) => (
        <Fragment key={item.href}>
          {index > 0 && (
            <span aria-hidden="true" className="text-[var(--resume-dot)]">
              |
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
  )
}

/** Keeps compound words intact across line breaks so PDF extraction does not drop their hyphens. */
function BulletText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\S*-\S*)/g).map((part, index) => (
        <span key={index} className={part.includes('-') ? 'whitespace-nowrap' : undefined}>
          {part}
        </span>
      ))}
    </>
  )
}

/** Bullets under a project or experience entry. */
function Bullets({ bullets }: { bullets: string[] }) {
  return (
    <ul className="mt-1.5 list-none pl-1 print:mt-[3pt] print:pl-[1pt]">
      {bullets.map((bullet) => (
        <li key={bullet} className={cn(body, 'my-1 flex gap-2 print:my-[2pt] print:gap-[6pt]')}>
          {/* Plain ASCII dash bullets stay readable in legacy ATS parsers that misread Unicode bullet glyphs. */}
          <span aria-hidden="true" className={cn(accent, 'select-none')}>
            -
          </span>{' '}
          <span>
            <BulletText text={bullet} />
          </span>
        </li>
      ))}
    </ul>
  )
}

/** The /resume page: one optimized default full-stack resume, plus backend and frontend versions to preview or download. */
function ResumePage() {
  // The server and first paint show the full-stack default; a ?variant= URL switches after mount. The same selection
  // drives the header and footer downloads while this page is open.
  const variantId = useUiStore((state) => state.resumeVariant)
  const setVariantId = useUiStore((state) => state.setResumeVariant)
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('variant')
    setVariantId(
      resumeVariants.some((variant) => variant.id === requested) ? (requested as ResumeVariantId) : 'fullstack',
    )
  }, [setVariantId])

  const active = resumeVariants.find((variant) => variant.id === variantId) ?? resumeVariants[0]
  const chooseVariant = (id: ResumeVariantId) => {
    setVariantId(id)
    window.history.replaceState(null, '', id === 'fullstack' ? '/resume' : `/resume?variant=${id}`)
  }

  return (
    <article
      className="section-wrap max-w-[880px] pt-[clamp(40px,6vw,72px)] pb-[clamp(88px,10vw,144px)] print:m-0 print:w-full print:max-w-none print:p-0"
      aria-labelledby="resume-page-title"
    >
      <div className="print:hidden">
        <p className="m-0 font-mono text-label text-muted-foreground">
          <span className="text-primary">~</span> $ cat resume.pdf
        </p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <div>
            <h1
              id="resume-page-title"
              className="m-0 text-[clamp(2.5rem,4.4vw,3.5rem)] leading-[1.04] font-[650] tracking-[-0.035em]"
            >
              Resume
            </h1>
            <p className="mt-3 mb-0 max-w-[58ch] text-base leading-[1.6] text-text-body">
              One page. Pick the version that fits the role, preview it below, or download the PDF.
            </p>
          </div>
          <a
            href={active.href}
            download={active.filename}
            onClick={() => announceResumeDownload(active.label, active.filename)}
            className="inline-flex h-11 items-center gap-2.5 rounded-full bg-foreground px-5 text-control text-background no-underline transition-colors hover:bg-primary-fill hover:text-primary-foreground active:bg-primary-fill-active active:text-primary-foreground motion-safe:active:scale-[0.98]"
          >
            Download PDF <Download size={16} aria-hidden="true" />
          </a>
        </div>
      </div>

      <section className="mt-5 print:hidden" aria-labelledby="resume-versions-title">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p
            id="resume-versions-title"
            className="m-0 font-display text-lead font-semibold tracking-[-0.02em] text-foreground"
          >
            Resume versions
          </p>
          <p className="m-0 text-meta text-muted-foreground">
            All three are one page. Full-Stack Software Developer is the default.
          </p>
        </div>
        <div className="mt-3 grid gap-2.5 min-[720px]:grid-cols-3 min-[720px]:gap-3">
          {resumeVariants.map((variant) => {
            const selected = variant.id === active.id
            return (
              <div
                key={variant.id}
                data-resume-option={variant.id}
                className={cn(
                  'group flex flex-col justify-between gap-3 rounded-lg border p-3.5 shadow-[0_0_0_0_transparent] transition-[translate,scale,border-color,box-shadow,background-color] hover:border-primary/60 hover:bg-surface-hover/40 hover:shadow-[0_18px_40px_-24px_var(--color-shadow)] motion-safe:hover:-translate-y-1 motion-safe:active:scale-[0.99] max-[620px]:flex-row max-[620px]:items-center max-[620px]:gap-2 max-[620px]:rounded-xl max-[620px]:p-2.5 max-[620px]:pl-3.5',
                  selected ? 'border-foreground bg-surface-hover' : 'border-foreground/15 bg-surface',
                )}
              >
                <button
                  type="button"
                  data-cursor-snap
                  onClick={() => chooseVariant(variant.id)}
                  aria-pressed={selected}
                  className="min-h-11 min-w-0 cursor-pointer rounded-md border-0 bg-transparent p-0 text-left font-[inherit] text-foreground transition-colors group-hover:text-primary active:text-primary max-[620px]:flex-1"
                >
                  <span className="block font-display text-body leading-tight font-semibold tracking-[-0.02em]">
                    {variant.label}
                  </span>
                  <span className="mt-1 block text-label leading-snug text-muted-foreground max-[620px]:hidden">
                    {variant.note}
                  </span>
                </button>
                <div className="flex items-center justify-between gap-2 max-[620px]:flex-none">
                  <a
                    href={variant.href}
                    download={variant.filename}
                    onClick={() => announceResumeDownload(variant.label, variant.filename)}
                    aria-label={`Download ${variant.label} PDF`}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-foreground/25 px-4 text-meta text-foreground no-underline transition-colors hover:bg-foreground hover:text-background active:bg-foreground active:text-background motion-safe:active:scale-[0.98] max-[620px]:size-11 max-[620px]:flex-none max-[620px]:justify-center max-[620px]:px-0"
                  >
                    <span className="max-[620px]:sr-only">Download</span> <Download size={14} aria-hidden="true" />
                  </a>
                  {selected && (
                    <Badge className="shrink-0 bg-primary-fill px-2 py-0.5 font-mono text-label leading-none font-medium text-primary-foreground">
                      Selected
                    </Badge>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <div className="resume-sheet mt-6 rounded-md border border-foreground/15 px-12 pt-9 pb-11 max-[620px]:px-[18px] max-[620px]:pt-[22px] max-[620px]:pb-[26px] print:m-0 print:rounded-none print:border-0 print:p-0 print:leading-[1.25]">
        <div data-resume-variant={active.id}>
          <header className="text-center">
            <p
              data-resume-name
              className={cn(
                ink,
                'font-[family-name:inherit] text-[38px] leading-[1.1] font-bold tracking-normal print:text-[24pt]',
              )}
            >
              {resume.name}
            </p>
            <p className="mt-1 text-lead font-bold print:mt-[2pt] print:text-[12pt]">{active.label}</p>
            <p className="mt-1.5 text-meta print:mt-[3pt] print:text-[10pt]">{resume.availability}</p>
            <p className="mt-1 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[13.5px] print:mt-[2pt] print:gap-x-[7pt] print:text-[9.5pt]">
              {contactLinks.map((item, index) => (
                <Fragment key={item.href}>
                  {index > 0 && (
                    <span aria-hidden="true" className="text-[var(--resume-dot)]">
                      |
                    </span>
                  )}
                  <a className={headerLink} href={item.href}>
                    {item.label}
                  </a>
                </Fragment>
              ))}
            </p>
            <p className="mt-0.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[13.5px] print:mt-[1pt] print:gap-x-[7pt] print:text-[9.5pt]">
              {profileLinks.map((item, index) => (
                <Fragment key={item.href}>
                  {index > 0 && (
                    <span aria-hidden="true" className="text-[var(--resume-dot)]">
                      |
                    </span>
                  )}
                  <a className={headerLink} href={item.href} target="_blank" rel="noreferrer">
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
            <p className={body}>
              <BulletText text={active.summary} />
            </p>
          </section>

          <section className={section} aria-labelledby="resume-skills">
            <h2 id="resume-skills" className={sectionHeading}>
              Technical Skills
            </h2>
            <dl className="grid gap-1 print:gap-[2.5pt]">
              {active.skills.map(([label, value]) => (
                // One line of running text per row, not two columns, so a resume parser keeps each label with its skills.
                <div key={label} className={body}>
                  <dt className="inline font-bold">{label}:</dt> <dd className="inline">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className={section} aria-labelledby="resume-experience">
            <h2 id="resume-experience" className={sectionHeading}>
              Experience
            </h2>
            <div>
              <div className={rowSplit}>
                <p className="min-w-0">
                  <strong className="mr-3 text-lead font-bold print:mr-[9pt] print:text-[12pt]">
                    {active.experience.name}
                  </strong>
                  <span className={small}>| {active.experience.detail}</span>
                </p>
                <span className={rowDate}>{active.experience.date}</span>
              </div>
              <div className={cn(small, 'mt-0.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1')}>
                <p className="min-w-0 flex-1">
                  <b className="mr-2 font-bold print:mr-[8pt]">{active.experience.role}</b>
                  <span aria-hidden="true"> | </span>
                  {active.experience.stack}
                </p>
                {active.experience.links && <LinkList links={active.experience.links} />}
              </div>
              <Bullets bullets={active.experience.bullets} />
            </div>
          </section>

          <section className={section} aria-labelledby="resume-projects">
            <h2 id="resume-projects" className={sectionHeading}>
              Selected Projects
            </h2>
            {active.projects.map((project, index) => (
              <div className={cn(index > 0 && 'mt-5 print:mt-[6pt]', 'print:break-inside-avoid')} key={project.name}>
                {/* Title and date share the first row; role, tools and links share the second, so a long title can
                    never push the date down and the links always stay together on the right. */}
                <div className={rowSplit}>
                  <p className="min-w-0">
                    <strong className="mr-3 text-lead font-bold print:mr-[9pt] print:text-[12pt]">
                      {project.name}
                    </strong>
                    {project.detail && <span className={small}>| {project.detail}</span>}
                  </p>
                  <span className={rowDate}>{project.date}</span>
                </div>
                <div className={cn(small, 'mt-0.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1')}>
                  <p className="min-w-0 flex-1">
                    {project.role && <b className="mr-2 font-bold print:mr-[8pt]">{project.role}</b>}
                    {project.role && <span aria-hidden="true"> | </span>}
                    {project.stack}
                  </p>
                  {project.links && <LinkList links={project.links} />}
                </div>
                <Bullets bullets={project.bullets} />
              </div>
            ))}
          </section>

          <section className={section} aria-labelledby="resume-education">
            <h2 id="resume-education" className={sectionHeading}>
              Education
            </h2>
            <p className="text-body leading-[1.5] font-bold print:text-[12pt] print:leading-[1.1]">
              {resume.education.school}
            </p>
            <p className={cn(body, 'mt-0.5 print:mt-[1pt]')}>{resume.education.programLine}</p>
            <p className={cn(small, 'mt-0.5 print:mt-[1pt]')}>
              {resume.education.gpaLine} | {resume.education.award}
            </p>
          </section>

          <section className={section} aria-labelledby="resume-open-source">
            <h2 id="resume-open-source" className={sectionHeading}>
              Open Source Contributions
            </h2>
            <p className={body}>
              <strong className="font-bold">{resume.openSource.name}</strong> | {resume.openSource.action}{' '}
              <a className={link} href={resume.openSource.link.href} target="_blank" rel="noreferrer">
                {resume.openSource.link.label}
              </a>
              : {resume.openSource.description}.
            </p>
          </section>
        </div>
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
