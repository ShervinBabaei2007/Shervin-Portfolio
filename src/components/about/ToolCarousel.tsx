import { useRef, useState } from 'react'
import ToolIcon from '@/components/about/ToolIcon'
import type { SkillGroup } from '@/data/skills'
import { cn } from '@/lib/utils'

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * The tools on a phone: one card per group, swiped sideways and snapping into place, with a counter above and dots
 * below that say which card is showing (and jump to one when tapped).
 */
function ToolCarousel({ groups }: { groups: SkillGroup[] }) {
  const track = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState(0)

  // The card whose left edge is nearest the left of the track is the one showing.
  const onScroll = () => {
    const element = track.current
    if (!element) return
    const cards = [...element.children] as HTMLElement[]
    const nearest = cards.reduce(
      (best, card, index) =>
        Math.abs(card.offsetLeft - element.scrollLeft) < Math.abs(cards[best].offsetLeft - element.scrollLeft)
          ? index
          : best,
      0,
    )
    setActive(nearest)
  }

  const show = (index: number) => {
    const card = track.current?.children[index] as HTMLElement | undefined
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (card) track.current!.scrollTo({ left: card.offsetLeft, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <p className="m-0 text-base leading-normal text-text-body">Every skill here shipped in a project.</p>
        <span className="flex-none font-mono text-[13px] text-muted-foreground tabular-nums" aria-hidden="true">
          {pad(active + 1)} / {pad(groups.length)}
        </span>
      </div>
      {/* Bleeds to the screen edge, so the next card peeks in and says there is more to swipe. */}
      <ul
        ref={track}
        onScroll={onScroll}
        aria-label="Tool groups, swipe for more"
        // A scrollable area must be reachable by keyboard (WCAG 2.1.1), or keyboard users cannot scroll it.
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        className="-mx-[var(--gutter)] mt-4 mb-0 flex snap-x snap-mandatory scroll-px-[var(--gutter)] [scrollbar-width:none] list-none gap-3 overflow-x-auto overscroll-x-contain px-[var(--gutter)] pt-0 pb-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring [&::-webkit-scrollbar]:hidden"
      >
        {groups.map((group, index) => (
          <li
            key={group.id}
            aria-label={`${group.label}, ${index + 1} of ${groups.length}`}
            className="flex w-[86%] max-w-[360px] flex-none snap-start flex-col overflow-hidden rounded-2xl border border-foreground/12 bg-surface shadow-[0_18px_36px_-28px_var(--color-shadow)]"
          >
            <div data-theme="dark" className="bg-[var(--ink-panel)] px-5 pt-4 pb-5 text-foreground">
              <div className="flex justify-between font-mono text-[13px] text-muted-foreground">
                <span>{pad(index + 1)}</span>
                <span>{group.skills.length} tools</span>
              </div>
              <h3 className="mt-3 mb-0 text-[1.5rem] leading-[1.1] tracking-[-0.03em] text-foreground">
                {group.label}
              </h3>
              <p className="mt-2 mb-0 text-[15px] leading-snug text-text-body">{group.summary}</p>
            </div>
            <ul className="m-0 grid list-none grid-cols-2 gap-2.5 p-3">
              {group.skills.map((skill, skillIndex) => (
                <li
                  key={skill.name}
                  className={cn(
                    'flex min-h-[84px] flex-col justify-between gap-3 rounded-xl border border-t-2 border-foreground/12 border-t-foreground bg-canvas p-3.5 text-foreground',
                    // An odd last tile takes the whole row, so the grid never ends on a gap.
                    group.skills.length % 2 === 1 && skillIndex === group.skills.length - 1 && 'col-span-2',
                  )}
                >
                  <ToolIcon name={skill.name} />
                  <span className="font-display text-[16px] leading-tight font-semibold tracking-[-0.01em]">
                    {skill.name}
                  </span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <div className="mt-2 flex justify-center" role="group" aria-label="Choose a tool group">
        {groups.map((group, index) => (
          <button
            key={group.id}
            type="button"
            aria-label={group.label}
            aria-current={index === active ? 'true' : undefined}
            onClick={() => show(index)}
            className="group grid h-11 w-7 cursor-pointer place-items-center border-0 bg-transparent p-0"
          >
            <span
              className={cn(
                'block h-2 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none',
                index === active ? 'w-6 bg-foreground' : 'w-2 bg-foreground/20 group-hover:bg-foreground/40',
              )}
            />
          </button>
        ))}
      </div>
    </div>
  )
}

export default ToolCarousel
