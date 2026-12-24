import type { NoteBlock } from '@/data/notes'
import CodeBlock from '@/components/shared/CodeBlock'
import RichText from '@/components/shared/RichText'
import { headingId } from '@/lib/utils'

/** A writeup's text, drawn block by block: headings, paragraphs, lists, callouts, examples and code. */
function NoteBody({ blocks }: { blocks: NoteBlock[] }) {
  return (
    // The first block starts level with the top of the rail beside it.
    <div id="note-body" className="font-prose [&>:first-child]:mt-0">
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'h2':
            return (
              <h2
                key={index}
                id={headingId(block.text)}
                className="mt-12 mb-0 border-t border-foreground/15 pt-7 text-h2 tracking-[-0.03em]"
              >
                {block.text}
              </h2>
            )
          case 'p':
            return (
              <p key={index} className="mt-6 mb-0 text-prose text-text-body">
                <RichText text={block.text} />
              </p>
            )
          case 'callout':
            return (
              <div key={index} data-callout className="mt-8 border-l-2 border-primary bg-surface-hover px-6 py-5">
                <p className="m-0 font-display text-[clamp(1.25rem,2.1vw,1.625rem)] leading-[1.35] font-semibold tracking-[-0.025em] text-balance text-foreground">
                  <RichText text={block.text} />
                </p>
              </div>
            )
          case 'list':
            return (
              <ul
                key={index}
                className="mt-5 mb-0 list-disc pl-[22px] text-prose text-text-body marker:text-primary [&>li+li]:mt-2.5"
              >
                {block.items.map((item) => (
                  <li key={item}>
                    <RichText text={item} />
                  </li>
                ))}
              </ul>
            )
          case 'timeline': {
            // A timeline before the first h2 has no parent section, so its title is the section heading.
            const Heading = blocks.slice(0, index).some((block) => block.type === 'h2') ? 'h3' : 'h2'
            return (
              <div key={index} data-timeline className="mt-7">
                {block.title && <Heading className="m-0 text-h3 tracking-[-0.02em]">{block.title}</Heading>}
                <ol className="m-0 mt-3 grid list-none gap-0 border-b border-foreground/15 p-0">
                  {block.steps.map((step, stepIndex) => (
                    <li
                      key={step.label}
                      className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 border-t border-foreground/15 py-3.5"
                    >
                      <span aria-hidden="true" className="font-mono text-label text-primary">
                        {stepIndex + 1}
                      </span>
                      <div>
                        <p className="m-0 font-mono text-label text-muted-foreground">{step.label}</p>
                        <p className="mt-1 mb-0 text-prose text-text-body">
                          <RichText text={step.text} />
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )
          }
          case 'compare':
            return (
              <div key={index} data-compare className="mt-7">
                <div className="grid gap-4 min-[620px]:grid-cols-2">
                  {[block.left, block.right].map((side) => (
                    <div key={side.label} className="rounded-md border border-foreground/15 bg-surface p-5">
                      <p className="m-0 font-mono text-label text-primary">{side.label}</p>
                      <p className="mt-2 mb-0 text-prose text-text-body">
                        <RichText text={side.text} />
                      </p>
                    </div>
                  ))}
                </div>
                {block.note && (
                  <p className="mt-3 mb-0 font-mono text-label leading-[1.6] text-muted-foreground">{block.note}</p>
                )}
              </div>
            )
          case 'diagram':
            return (
              <figure
                key={index}
                data-diagram
                className="m-0 mt-7 rounded-md border border-foreground/15 bg-surface p-5"
              >
                {block.title && (
                  <figcaption className="mb-3 font-mono text-label text-muted-foreground">{block.title}</figcaption>
                )}
                <ol className="m-0 grid list-none gap-2 p-0 min-[720px]:flex min-[720px]:flex-wrap min-[720px]:items-center">
                  {block.nodes.map((node, nodeIndex) => (
                    <li key={node} className="flex items-center gap-2">
                      <span className="rounded-md bg-surface-hover px-3 py-2 text-control leading-snug text-foreground">
                        {node}
                      </span>
                      {nodeIndex < block.nodes.length - 1 && (
                        <span aria-hidden="true" className="font-mono text-primary">
                          →
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
                {block.caption && (
                  <p className="mt-3 mb-0 text-body leading-[1.6] text-muted-foreground">{block.caption}</p>
                )}
              </figure>
            )
          case 'code':
            return (
              <CodeBlock
                key={index}
                className="mt-6"
                snippet={{
                  file: block.file,
                  href: '',
                  language: block.language,
                  code: block.code,
                  caption: block.caption ?? '',
                }}
                showLink={false}
                showCaption={Boolean(block.caption)}
              />
            )
        }
      })}
    </div>
  )
}

export default NoteBody
