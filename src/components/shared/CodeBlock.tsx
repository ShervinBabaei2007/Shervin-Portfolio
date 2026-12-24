import { useMemo, useRef, type ReactNode } from 'react'
import { Check, Copy, Github } from 'lucide-react'
import { blockBar, blockCaption, blockFrame, blockPreWrap } from '@/components/shared/blockStyles'
import type { Snippet } from '@/data/projects'
import { useCopy } from '@/hooks/useCopy'
import { highlightLines, type CodeToken, type TokenKind } from '@/lib/highlight'
import { cn } from '@/lib/utils'

const syntaxClass: Record<TokenKind, string | undefined> = {
  plain: undefined,
  comment: 'text-code-comment italic',
  keyword: 'text-code-keyword',
  string: 'text-code-string',
  number: 'text-code-number',
  literal: 'text-code-number',
  function: 'text-code-function',
  type: 'text-code-type',
  property: 'text-code-property',
  tag: 'text-code-keyword',
  regex: 'text-code-string',
  punctuation: 'text-code-punctuation',
}

const languageLabel: Record<Snippet['language'], string> = {
  js: 'JS',
  ts: 'TS',
  tsx: 'TSX',
  python: 'PYTHON',
}

const BREAK_AFTER = new Set([',', ';', ':', '(', '[', '{', '/', '>'])

/** Removes the indentation every non-empty line shares, so code uses the full panel width. */
function dedent(code: string): string {
  const lines = code.split('\n')
  let shared = Infinity
  for (const line of lines) {
    if (!line.trim()) continue
    let width = 0
    for (const ch of line) {
      if (ch === ' ') width++
      else if (ch === '\t') width += 2
      else break
    }
    shared = Math.min(shared, width)
  }
  if (!Number.isFinite(shared) || shared === 0) return code
  return lines
    .map((line) => {
      let drop = shared
      let index = 0
      while (index < line.length && drop > 0) {
        if (line[index] === ' ') drop--
        else if (line[index] === '\t') drop -= 2
        else break
        index++
      }
      return line.slice(index)
    })
    .join('\n')
}

/** Soft break points for punctuation: after ',', '(' and the like, and before '.', so a wrapped chain starts on the dot. */
function punctuationNodes(text: string) {
  const nodes: ReactNode[] = []
  for (let index = 0; index < text.length; index++) {
    const ch = text[index]
    if (ch === '.') nodes.push(<wbr key={`before-${index}`} />)
    nodes.push(ch)
    if (BREAK_AFTER.has(ch)) nodes.push(<wbr key={`after-${index}`} />)
  }
  return nodes
}

/** Pulls the line's leading spaces out so wrapped text can sit inside a CSS hanging indent. */
function splitIndent(line: CodeToken[]): { indent: number; tokens: CodeToken[] } {
  let indent = 0
  const tokens: CodeToken[] = []
  let leading = true
  for (const token of line) {
    if (!leading) {
      tokens.push(token)
      continue
    }
    if (token.kind !== 'plain') {
      leading = false
      tokens.push(token)
      continue
    }
    let index = 0
    const text = token.text
    while (index < text.length && (text[index] === ' ' || text[index] === '\t')) {
      indent += text[index] === '\t' ? 2 : 1
      index++
    }
    const rest = text.slice(index)
    if (rest) {
      leading = false
      tokens.push({ ...token, text: rest })
    }
  }
  return { indent, tokens }
}

type CodeBlockProps = {
  snippet: Snippet
  /** Show only the first N lines (used in project cards). */
  maxLines?: number
  showCaption?: boolean
  /** Show the "View on GitHub" link. Defaults to showCaption. */
  showLink?: boolean
  /** Extra classes for the outer figure (spacing and width come from the parent). */
  className?: string
  /** Extra classes for the <pre>. */
  preClassName?: string
}

/** A real excerpt from the project's repository, with a link to the full file. */
function CodeBlock({
  snippet,
  maxLines,
  showCaption = true,
  showLink = showCaption,
  className,
  preClassName,
}: CodeBlockProps) {
  const lines = snippet.code.split('\n')
  const visible = maxLines ? lines.slice(0, maxLines) : lines
  const truncated = maxLines !== undefined && lines.length > maxLines
  const visibleCode = `${dedent(visible.join('\n'))}${truncated ? '\n…' : ''}`
  const tokenLines = useMemo(() => highlightLines(visibleCode, snippet.language), [visibleCode, snippet.language])
  const { copied, failed, copy } = useCopy()
  const code = useRef<HTMLElement>(null)

  let buttonLabel = 'Copy'
  let status = ''
  if (copied) {
    buttonLabel = 'Copied'
    status = 'Code copied to clipboard.'
  } else if (failed) {
    buttonLabel = 'Press Ctrl+C'
    status = 'Copying was blocked. The code is selected; press Ctrl+C.'
  }

  const copyCode = async () => {
    // Copy the whole snippet, not just the lines a card preview would show.
    if (await copy(snippet.code)) return
    // No clipboard access: select the code so Ctrl+C still works.
    const selection = window.getSelection()
    if (selection && code.current) {
      const range = document.createRange()
      range.selectNodeContents(code.current)
      selection.removeAllRanges()
      selection.addRange(range)
    }
  }

  return (
    <figure data-theme="dark" className={cn(blockFrame, className)} data-code-block>
      <div className={blockBar}>
        <span className="flex min-w-0 items-center gap-2">
          <span className="min-w-0 truncate">{snippet.file}</span>
          <span className="hidden flex-none rounded-sm bg-code-border px-1.5 py-0.5 text-label leading-none tracking-[0.06em] text-code-muted uppercase min-[520px]:inline-flex">
            {languageLabel[snippet.language]}
          </span>
        </span>
        {showLink && (
          <div className="flex flex-none items-center gap-3">
            <button
              className="inline-flex min-h-7 cursor-pointer items-center gap-1.5 rounded-md px-1.5 text-code-accent transition-colors hover:bg-code-border active:bg-code-border pointer-coarse:min-h-11 pointer-coarse:px-3"
              type="button"
              aria-label={`Copy code from ${snippet.file}`}
              onClick={() => void copyCode()}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {buttonLabel}
            </button>
            <span className="sr-only" role="status">
              {status}
            </span>
            {snippet.href && (
              <a
                className="hit-area inline-flex items-center gap-1.5 text-code-accent no-underline transition-opacity hover:underline hover:underline-offset-[3px] active:opacity-75"
                href={snippet.href}
                target="_blank"
                rel="noreferrer"
              >
                View on GitHub <Github size={14} />
              </a>
            )}
          </div>
        )}
      </div>
      <pre className={cn(blockPreWrap, preClassName)} aria-label={`Code from ${snippet.file}`}>
        <code ref={code} className="block">
          {tokenLines.map((line, lineIndex) => {
            const { indent, tokens } = splitIndent(line)
            if (!tokens.length) return <span key={lineIndex} aria-hidden="true" className="block min-h-[1.6em]" />
            return (
              <span key={lineIndex} className="block" style={{ paddingLeft: `${indent + 2}ch`, textIndent: '-2ch' }}>
                {tokens.map((token, tokenIndex) => {
                  if (token.kind === 'plain') return token.text
                  const className = syntaxClass[token.kind]
                  if (token.kind !== 'punctuation') {
                    return (
                      <span key={tokenIndex} className={className}>
                        {token.text}
                      </span>
                    )
                  }
                  return (
                    <span key={tokenIndex} className={className}>
                      {punctuationNodes(token.text)}
                    </span>
                  )
                })}
              </span>
            )
          })}
        </code>
      </pre>
      {showCaption && <figcaption className={blockCaption}>{snippet.caption}</figcaption>}
    </figure>
  )
}

export default CodeBlock
