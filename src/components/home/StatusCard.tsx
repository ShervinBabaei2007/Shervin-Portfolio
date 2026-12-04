import { ScanSearch } from 'lucide-react'
import type { ReactNode } from 'react'
import { facts } from '@/data/facts'
import { site } from '@/data/site'
import { useUiStore } from '@/stores/ui'

/** One fact from 621px up: a quiet mono label on the left, the value in plain text on the right. */
function Row({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="grid grid-cols-[112px_minmax(0,1fr)] items-baseline gap-4 border-b border-foreground/10 px-5 py-4 last:border-b-0">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="m-0 min-w-0 font-sans text-[16px] leading-[1.45] text-foreground">{value}</dd>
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
 * The dark ~/status panel in the hero: the role I want, graduation, the client project and the hackathon result, and
 * a quiet switch for inspect mode. On a phone it is two lines, so the first project starts sooner.
 */
function StatusCard() {
  const inspecting = useUiStore((state) => state.inspecting)
  const toggleInspect = useUiStore((state) => state.setInspecting)
  const cities = site.availability.area.replace(' and ', ' · ')
  const seeking = `Seeking ${site.availability.roles}`
  const role = site.availability.roles.charAt(0).toUpperCase() + site.availability.roles.slice(1)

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
        <div className="flex items-center gap-2.5 border-b border-foreground/10 px-5 py-3 text-muted-foreground">
          {dot}~/status
        </div>
        <dl className="m-0">
          <Row label="Seeking" value={`${role} in ${site.availability.area.replace(' and ', ' or ')}`} />
          <Row
            label="Graduating"
            value={`${site.graduation} · ${site.school} ${site.program.replace('Diploma in ', '')} · ${facts.gpa} average`}
          />
          <Row label="Client work" value="Tu-Do, handed over to the Tri-Cities Chamber of Commerce" />
          <Row label="Hackathon" value={`${facts.hackathon.placement} teams · ${facts.hackathon.name}`} />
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
