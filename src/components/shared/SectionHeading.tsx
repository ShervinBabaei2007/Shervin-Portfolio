import type { ReactNode } from 'react'
import Reveal from '@/components/shared/Reveal'
import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  /** Heading id, referenced by the section's aria-labelledby. */
  id: string
  /** Section number shown before the heading, for example "02". */
  number: string
  title: ReactNode
  /** A short supporting line, at the right of the heading on wide screens and under it on narrow ones. */
  aside?: ReactNode
  /** Use the same display size as the Writing section on the home page. */
  large?: boolean
  /** Draw the rule under the heading. Defaults to on. */
  divider?: boolean
  /** Colour the section number with the accent, as on the About page. */
  accentNumber?: boolean
  className?: string
}

/** The small mono number, the heading and a rule under both, which open every home-page section. */
function SectionHeading({
  id,
  number,
  title,
  aside,
  large = false,
  divider = true,
  accentNumber = false,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal>
      <div
        className={cn(
          'mb-[clamp(32px,4vw,48px)] flex flex-wrap items-end justify-between gap-x-12 gap-y-4',
          divider && 'border-b border-foreground/15 pb-5',
          className,
        )}
      >
        <div className="flex items-baseline gap-4">
          <span className={cn('font-mono text-label', accentNumber ? 'text-primary' : 'text-muted-foreground')}>
            {number}
          </span>
          <h2
            id={id}
            className={cn(
              'm-0 tracking-[-0.035em]',
              large
                ? 'text-[clamp(2.75rem,5.2vw,4rem)] leading-[1.02]'
                : 'text-[clamp(1.875rem,3.2vw,3rem)] leading-[1.1] tracking-[-0.03em]',
            )}
          >
            {title}
          </h2>
        </div>
        {aside && <p className="m-0 max-w-[460px] text-control leading-[1.5] text-muted-foreground">{aside}</p>}
      </div>
    </Reveal>
  )
}

export default SectionHeading
