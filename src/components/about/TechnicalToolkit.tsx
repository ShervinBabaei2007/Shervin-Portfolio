import { Fragment, useState } from 'react'
import { Database, FlaskConical, Layers, Minus, PanelsTopLeft, Plus, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router'
import SectionHeading from '@/components/shared/SectionHeading'
import { toolkit } from '@/data/skills'
import { canFilterByStack } from '@/lib/projectFilters'

const groupIcons: Record<(typeof toolkit.groups)[number]['id'], LucideIcon> = {
  frontend: PanelsTopLeft,
  backend: Layers,
  databases: Database,
  testing: FlaskConical,
}

/** A toolkit item; tools with matching projects open them filtered, the rest stay plain text. */
function ToolName({ item }: { item: string }) {
  if (!canFilterByStack(item)) return <span>{item}</span>
  return (
    <Link
      to={`/projects?stack=${encodeURIComponent(item)}`}
      aria-label={`${item}: show projects that use it`}
      title={`Show projects using ${item}`}
      className="rounded-sm underline-offset-4 transition-colors hover:text-primary hover:underline active:text-primary"
    >
      {item}
    </Link>
  )
}

/**
 * The About page's toolkit: four priority rows with their tools laid out in columns, then the rest behind a
 * disclosure as comma-separated lists.
 */
function TechnicalToolkit() {
  const [showAdditional, setShowAdditional] = useState(false)
  return (
    <section className="section-wrap pt-[clamp(88px,10vw,144px)]" id="tools" aria-labelledby="tools-title">
      <SectionHeading
        id="tools-title"
        number="04"
        title="Technical toolkit"
        accentNumber
        divider={false}
        className="mb-8"
      />
      <dl id="toolkit-core" className="m-0 border-t border-foreground/15">
        {toolkit.groups.map(({ id, title, items }) => {
          const Icon = groupIcons[id]
          return (
            <div
              key={id}
              className="grid grid-cols-2 items-center gap-x-4 gap-y-2.5 border-b border-foreground/15 py-4 min-[720px]:grid-cols-[minmax(0,16rem)_repeat(4,minmax(0,1fr))] min-[720px]:gap-y-0 min-[720px]:py-5"
            >
              <dt className="col-span-2 flex items-center gap-2.5 text-control font-semibold text-foreground min-[720px]:col-span-1">
                <Icon size={17} aria-hidden="true" className="flex-none text-primary" />
                {title}
              </dt>
              {items.map((item) => (
                <dd key={item} className="m-0 text-control text-muted-foreground">
                  <ToolName item={item} />
                </dd>
              ))}
            </div>
          )
        })}
      </dl>
      <button
        type="button"
        aria-expanded={showAdditional}
        aria-controls="toolkit-additional"
        onClick={() => setShowAdditional((open) => !open)}
        className="flex min-h-11 w-full cursor-pointer items-center gap-2.5 border-0 border-b border-foreground/15 bg-transparent px-0 py-3.5 text-left text-label font-medium text-foreground transition-colors hover:text-primary active:text-primary"
      >
        <span aria-hidden="true" className="flex w-[17px] flex-none justify-center text-primary">
          {showAdditional ? <Minus size={14} /> : <Plus size={14} />}
        </span>
        {showAdditional ? 'Hide additional technologies' : 'Show additional technologies'}
      </button>
      <dl id="toolkit-additional" hidden={!showAdditional} className="m-0">
        {toolkit.additional.map(({ title, items }) => (
          <div
            key={title}
            className="grid grid-cols-1 gap-x-4 gap-y-1 border-b border-foreground/15 py-3.5 min-[720px]:grid-cols-[minmax(0,16rem)_minmax(0,1fr)]"
          >
            <dt className="text-label font-semibold text-foreground">{title}</dt>
            <dd className="m-0 text-meta text-muted-foreground">
              {items.map((item, index) => (
                <Fragment key={item}>
                  {index > 0 && ', '}
                  <ToolName item={item} />
                </Fragment>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default TechnicalToolkit
