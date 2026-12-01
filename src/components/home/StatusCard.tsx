import { useEffect, useState, type ReactNode } from 'react'
import { site } from '@/data/site'
import { cn } from '@/lib/utils'
import { useUiStore } from '@/stores/ui'

// Whole months from now until graduation, worded for the card. Computed after mount so the server render matches.
function untilGraduation(now: Date) {
  const [month, year] = site.graduation.split(' ')
  const target = new Date(`${month} 1, ${year}`)
  const months = (target.getFullYear() - now.getFullYear()) * 12 + (target.getMonth() - now.getMonth())
  if (Number.isNaN(months) || months < 0) return null
  return months > 1 ? `in ${months} months` : months === 1 ? 'next month' : 'this month'
}

// On a phone the card is a status line across the top with two facts side by side under it, each label above its
// value; from 621px up every fact is a row with the label on the left.
function Row({
  label,
  value,
  detail,
  className,
  labelClassName,
}: {
  label: string
  value: ReactNode
  detail?: ReactNode
  className?: string
  labelClassName?: string
}) {
  return (
    <div
      className={cn(
        'grid grid-cols-[104px_minmax(0,1fr)] gap-3 border-b border-foreground/10 px-[18px] py-3.5 last:border-b-0',
        'max-[620px]:flex max-[620px]:min-w-0 max-[620px]:flex-col max-[620px]:gap-1.5 max-[620px]:px-4 max-[620px]:py-3.5',
        className,
      )}
    >
      <dt className={cn('text-muted-foreground max-[620px]:tracking-[0.06em] max-[620px]:uppercase', labelClassName)}>
        {label}
      </dt>
      <dd className="m-0 flex min-w-0 flex-col gap-[3px]">
        <span className="flex items-center gap-2 text-foreground">{value}</span>
        {detail && <span className="text-muted-foreground">{detail}</span>}
      </dd>
    </div>
  )
}

/** The dark ~/status card in the hero: the role I want, where, graduation, and the inspect-mode switch. */
function StatusCard() {
  const inspecting = useUiStore((state) => state.inspecting)
  const toggleInspect = useUiStore((state) => state.setInspecting)
  const [graduation, setGraduation] = useState<string | null>(null)
  useEffect(() => setGraduation(untilGraduation(new Date())), [])

  return (
    <div
      data-theme="dark"
      className="overflow-hidden rounded-lg bg-[var(--ink-panel)] font-mono text-[13px] leading-[1.45] text-foreground shadow-[0_40px_80px_-48px_rgb(27_26_24/0.6)]"
    >
      {/* On a phone the title row is dropped so the first project starts sooner; the rows below carry the facts. */}
      <div className="border-b border-foreground/10 px-[18px] py-3.5 text-muted-foreground max-[620px]:hidden">
        ~/status
      </div>
      <dl className="m-0 max-[620px]:grid max-[620px]:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <Row
          label="status"
          className="max-[620px]:col-span-2 max-[620px]:py-4 max-[620px]:text-[14px]"
          labelClassName="max-[620px]:sr-only"
          value={
            <>
              <span
                className="size-2 rounded-full bg-success shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-success)_18%,transparent)] motion-safe:animate-[blink_2s_steps(1,end)_infinite]"
                aria-hidden="true"
              />
              Open to junior full-stack roles
            </>
          }
          // Indented by the dot and its gap, so the cities line up with the words above them.
          detail={<span className="pl-4">{site.availability.area.replace(' and ', ' · ')}</span>}
        />
        <Row label="based in" value={site.location} className="max-[620px]:border-r max-[620px]:border-b-0" />
        <Row
          label="graduating"
          value={site.graduation}
          detail={`${site.school}${graduation ? ` · ${graduation}` : ''}`}
        />
      </dl>
      <button
        type="button"
        aria-pressed={inspecting}
        onClick={() => toggleInspect((on) => !on)}
        className="hidden w-full cursor-pointer items-center justify-between gap-3 border-0 border-t border-foreground/10 bg-primary-fill p-[18px] text-left font-mono text-[13px] font-medium text-primary-foreground transition-colors hover:bg-primary-fill-hover max-[380px]:p-3.5 desktop:flex"
      >
        <span className="flex items-center gap-2.5">
          <span aria-hidden="true" className="text-base">
            ⌖
          </span>
          {inspecting ? 'Inspecting · click to stop' : 'Inspect how this page is built'}
        </span>
        <span className="flex items-center gap-2 text-[13px] font-normal max-[380px]:hidden">
          press
          <kbd className="inline-flex h-[26px] min-w-[26px] items-center justify-center rounded-[4px] bg-foreground px-1.5 font-mono text-[13px] font-semibold text-background shadow-[0_2px_0_rgb(0_0_0/0.35)]">
            I
          </kbd>
        </span>
      </button>
    </div>
  )
}

export default StatusCard
