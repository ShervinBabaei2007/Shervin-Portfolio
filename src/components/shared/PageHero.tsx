import type { CSSProperties, ReactNode } from 'react'
import AsciiCanvas from '@/components/shared/AsciiCanvas'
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
}

const rise = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

/** The top of an inner page: the ASCII field behind a shell prompt, a large title and a lead line. */
function PageHero({ id, command, eyebrow, title, lead, children, size = 'large', aside }: PageHeroProps) {
  return (
    <section
      className="relative section-wrap pt-[clamp(48px,7vw,104px)] pb-[clamp(40px,5vw,72px)]"
      aria-labelledby={id}
    >
      <AsciiCanvas />
      {/* The full width of the page, so the lead reads in two or three long lines rather than a narrow column. */}
      <div
        className={cn(
          'relative',
          aside &&
            'grid grid-cols-1 items-center gap-x-[clamp(40px,6vw,96px)] gap-y-10 min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,400px)]',
        )}
      >
        <div data-calm>
          {/* With the picture stacked above, the title follows it directly. */}
          {eyebrow ? (
            <div className="rise m-0 font-mono text-[13px] text-muted-foreground">{eyebrow}</div>
          ) : (
            <p className={cn('rise m-0 font-mono text-[13px] text-muted-foreground', aside && 'max-[899px]:hidden')}>
              <span className="text-primary">~</span> $ {command}
            </p>
          )}
          <h1
            id={id}
            style={rise(80)}
            className={cn(
              'rise mt-5 mb-0 font-[650] tracking-[-0.045em]',
              aside && 'max-[899px]:mt-0',
              size === 'large'
                ? 'text-[clamp(2.875rem,6vw,5.875rem)] leading-[0.95]'
                : 'text-[clamp(2.5rem,5.2vw,5rem)] leading-[0.98]',
            )}
          >
            {title}
          </h1>
          {lead && (
            <p
              style={rise(160)}
              className="rise mt-6 mb-0 text-[clamp(1.1875rem,1.8vw,1.5rem)] leading-[1.45] tracking-[-0.012em] text-pretty text-text-body"
            >
              {lead}
            </p>
          )}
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
