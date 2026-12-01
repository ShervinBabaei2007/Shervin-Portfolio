import { ScanSearch } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { site } from '@/data/site'
import { useUiStore } from '@/stores/ui'

// Whole months from now until graduation, worded for the card. Computed after mount so the server render matches.
function untilGraduation(now: Date) {
  const [month, year] = site.graduation.split(' ')
  const target = new Date(`${month} 1, ${year}`)
  const months = (target.getFullYear() - now.getFullYear()) * 12 + (target.getMonth() - now.getMonth())
  if (Number.isNaN(months) || months < 0) return null
  return months > 1 ? `in ${months} months` : months === 1 ? 'next month' : 'this month'
}

/** One fact from 621px up: the label on the left, the value (and an optional detail line) on the right. */
function Row({ label, value, detail }: { label: string; value: ReactNode; detail?: ReactNode }) {
  return (
    <div className="grid grid-cols-[104px_minmax(0,1fr)] gap-3 border-b border-foreground/10 px-[18px] py-3 last:border-b-0">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="m-0 flex min-w-0 flex-col gap-[3px]">
        <span className="flex items-center gap-2 text-foreground">{value}</span>
        {detail && <span className="text-muted-foreground">{detail}</span>}
      </dd>
    </div>
  )
}

const dot = (
  <span
    className="size-2 flex-none rounded-full bg-success shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-success)_18%,transparent)] motion-safe:animate-[blink_2s_steps(1,end)_infinite]"
    aria-hidden="true"
  />
)

/**
 * The dark ~/status panel in the hero: the role I want, where, graduation, and a quiet switch for inspect mode. On a
 * phone it is two lines, so the first project starts sooner.
 */
function StatusCard() {
  const inspecting = useUiStore((state) => state.inspecting)
  const toggleInspect = useUiStore((state) => state.setInspecting)
  const [graduation, setGraduation] = useState<string | null>(null)
  useEffect(() => setGraduation(untilGraduation(new Date())), [])
  const cities = site.availability.area.replace(' and ', ' · ')
  const seeking = `Seeking ${site.availability.roles}`

  return (
    <div
      data-theme="dark"
      className="overflow-hidden rounded-lg bg-[var(--ink-panel)] font-mono text-[13px] leading-[1.45] text-foreground shadow-[0_24px_48px_-40px_rgb(27_26_24/0.35)]"
    >
      {/* Phones: the target role, then cities and graduation on one line. */}
      <div className="hidden px-4 py-3 font-sans max-[620px]:block">
        <p className="m-0 flex items-center gap-2.5 text-[15px] font-medium text-foreground">
          {dot}
          {seeking}
        </p>
        <p className="m-0 mt-0.5 pl-[18px] text-[14px] text-muted-foreground">
          {cities} · Graduating {site.graduation}
        </p>
      </div>
      <div className="max-[620px]:hidden">
        <div className="border-b border-foreground/10 px-[18px] py-3 text-muted-foreground">~/status</div>
        <dl className="m-0">
          <Row
            label="status"
            value={
              <>
                {dot}
                {seeking}
              </>
            }
            // Indented by the dot and its gap, so the cities line up with the words above them.
            detail={<span className="pl-4">{cities}</span>}
          />
          <Row label="based in" value={site.location} />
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
          className="hidden w-full cursor-pointer items-center justify-between gap-3 border-0 border-t border-foreground/10 bg-primary-fill p-[18px] text-left font-mono text-[13px] font-medium text-primary-foreground transition-colors hover:bg-primary-fill-hover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring max-[380px]:p-3.5 desktop:flex"
        >
          <span className="flex items-center gap-2.5">
            <ScanSearch size={16} aria-hidden="true" />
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
    </div>
  )
}

export default StatusCard
