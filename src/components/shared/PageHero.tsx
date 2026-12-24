import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type PageHeroProps = {
  id: string
  /** The shell command shown above the title, for example "ls ./work". */
  command?: string
  /** Shown above the title in place of the command, such as the 404 badge. */
  eyebrow?: ReactNode
  title: ReactNode
  lead?: ReactNode
  /** Extra lines under the lead, such as counts. */
  children?: ReactNode
  /** Smaller title for long sentences (the About page). */
  size?: 'large' | 'medium'
  /** A picture beside the text on wide screens and under it on narrow ones (the About page's photo). */
  aside?: ReactNode
  /** Keep the lead as wide as the title text, so its right edge lines up with the title. */
  alignLeadToTitle?: boolean
}

const rise = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

/** The top of an inner page: a shell prompt, a large title and a lead line. */
function PageHero({
  id,
  command,
  eyebrow,
  title,
  lead,
  children,
  size = 'large',
  aside,
  alignLeadToTitle = false,
}: PageHeroProps) {
  return (
    <section className="relative section-wrap pt-[clamp(40px,5vw,80px)] pb-[clamp(32px,4vw,56px)]" aria-labelledby={id}>
      {/* The full width of the page, so the lead reads in two or three long lines rather than a narrow column. */}
      <div
        className={cn(
          'relative',
          aside &&
            'grid grid-cols-1 items-center gap-x-[clamp(40px,6vw,96px)] gap-y-10 min-[1280px]:grid-cols-[minmax(0,1fr)_minmax(0,400px)]',
        )}
      >
        <div data-calm>
          {/* With the picture stacked above, the title follows it directly. */}
          {eyebrow ? (
            <div className="rise m-0 font-mono text-label text-muted-foreground">{eyebrow}</div>
          ) : (
            <p className={cn('rise m-0 font-mono text-label text-muted-foreground', aside && 'max-[899px]:hidden')}>
              <span className="text-primary">~</span> $ {command}
            </p>
          )}
          <div className={cn(alignLeadToTitle && 'grid w-fit max-w-full grid-cols-1')}>
            <h1
              id={id}
              style={rise(80)}
              className={cn(
                'rise mt-5 mb-0 font-[650] tracking-[-0.035em]',
                aside && 'max-[899px]:mt-0',
                size === 'large'
                  ? 'text-[clamp(2.5rem,4.8vw,4.5rem)] leading-[1.02]'
                  : 'text-[clamp(2.5rem,4.4vw,4.25rem)] leading-[1.04] min-[1280px]:text-[3.96rem]',
              )}
            >
              {title}
            </h1>
            {lead && (
              <p
                style={rise(160)}
                className={cn(
                  'rise mt-6 mb-0 leading-[1.45] text-pretty text-text-body',
                  alignLeadToTitle
                    ? 'w-0 min-w-full text-[clamp(1.1875rem,1.8vw,1.65rem)] min-[1024px]:text-justify min-[1024px]:[text-align-last:justify]'
                    : 'text-[clamp(1.1875rem,1.8vw,1.5rem)]',
                )}
              >
                {lead}
              </p>
            )}
          </div>
          {children && (
            <div style={rise(220)} className="rise">
              {children}
            </div>
          )}
        </div>
        {aside}
      </div>
    </section>
  )
}

export default PageHero
