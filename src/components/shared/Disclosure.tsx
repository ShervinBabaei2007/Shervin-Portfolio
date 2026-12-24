import type { ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * A native details/summary disclosure for secondary case-study material. It works with a keyboard and screen
 * readers without extra state, and the closed content stays in the page for search and deep links.
 */
function Disclosure({
  summary,
  hint,
  className,
  children,
  defaultOpen = false,
}: {
  summary: string
  hint?: string
  className?: string
  children: ReactNode
  defaultOpen?: boolean
}) {
  return (
    <details
      className={cn('group rounded-md border border-foreground/15 bg-surface', className)}
      {...(defaultOpen ? { open: true } : {})}
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-mono text-label text-foreground transition-colors hover:bg-surface-hover active:bg-surface-hover [&::-webkit-details-marker]:hidden">
        <span className="flex flex-wrap items-baseline gap-x-2">
          {summary}
          {hint && <span className="text-muted-foreground">{hint}</span>}
        </span>
        <ChevronDown
          size={16}
          aria-hidden="true"
          className="flex-none transition-transform group-open:rotate-180 motion-reduce:transition-none"
        />
      </summary>
      <div className="border-t border-foreground/15 px-4 py-4">{children}</div>
    </details>
  )
}

export default Disclosure
