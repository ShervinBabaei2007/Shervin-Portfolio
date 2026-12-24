export type CodeLanguage = 'js' | 'ts' | 'tsx' | 'python'

export type TokenKind =
  | 'plain'
  | 'comment'
  | 'keyword'
  | 'string'
  | 'number'
  | 'literal'
  | 'function'
  | 'type'
  | 'property'
  | 'tag'
  | 'regex'
  | 'punctuation'

export type CodeToken = { kind: TokenKind; text: string }

const JS_KEYWORDS = new Set([
  'abstract',
  'as',
  'async',
  'await',
  'break',
  'case',
  'catch',
  'class',
  'const',
  'continue',
  'debugger',
  'declare',
  'default',
  'delete',
  'do',
  'else',
  'enum',
  'export',
  'extends',
  'finally',
  'for',
  'from',
  'function',
  'get',
  'if',
  'implements',
  'import',
  'in',
  'instanceof',
  'interface',
  'let',
  'namespace',
  'new',
  'of',
  'override',
  'private',
  'protected',
  'public',
  'readonly',
  'return',
  'satisfies',
  'set',
  'static',
  'super',
  'switch',
  'this',
  'throw',
  'try',
  'type',
  'typeof',
  'var',
  'while',
  'with',
  'yield',
])

const JS_LITERALS = new Set(['true', 'false', 'null', 'undefined', 'NaN', 'Infinity'])

const TS_TYPES = new Set([
  'any',
  'bigint',
  'boolean',
  'never',
  'number',
  'object',
  'string',
  'symbol',
  'unknown',
  'void',
])

const PY_KEYWORDS = new Set([
  'and',
  'as',
  'assert',
  'async',
  'await',
  'break',
  'case',
  'class',
  'continue',
  'def',
  'del',
  'elif',
  'else',
  'except',
  'finally',
  'for',
  'from',
  'global',
  'if',
  'import',
  'in',
  'is',
  'lambda',
  'match',
  'nonlocal',
  'not',
  'or',
  'pass',
  'raise',
  'return',
  'try',
  'while',
  'with',
  'yield',
])

const PY_LITERALS = new Set(['True', 'False', 'None'])

const PY_TYPES = new Set([
  'bool',
  'bytes',
  'complex',
  'dict',
  'float',
  'frozenset',
  'int',
  'list',
  'object',
  'set',
  'str',
  'tuple',
])

function addToken(tokens: CodeToken[], kind: TokenKind, text: string): CodeToken | null {
  if (!text) return null
  const last = tokens[tokens.length - 1]
  if (last && last.kind === kind) last.text += text
  else tokens.push({ kind, text })
  return text.trim() ? tokens[tokens.length - 1] : null
}

function nextNonSpace(source: string, index: number): string {
  let i = index
  while (i < source.length && /\s/.test(source[i])) i++
  return source[i] ?? ''
}

function scanQuoted(source: string, start: number, quote: string): number {
  let i = start + 1
  while (i < source.length) {
    if (source[i] === '\\') {
      i += 2
      continue
    }
    if (source[i] === quote) return i + 1
    if (quote !== '`' && source[i] === '\n') return i
    i++
  }
  return i
}

function scanPyString(source: string, quoteIndex: number): number {
  const quote = source[quoteIndex]
  const triple = source.slice(quoteIndex, quoteIndex + 3) === quote.repeat(3)
  if (triple) {
    let i = quoteIndex + 3
    while (i < source.length) {
      if (source[i] === '\\') {
        i += 2
        continue
      }
      if (source.slice(i, i + 3) === quote.repeat(3)) return i + 3
      i++
    }
    return i
  }
  return scanQuoted(source, quoteIndex, quote)
}

function regexAllowed(prev: CodeToken | null): boolean {
  if (!prev) return true
  if (prev.kind === 'keyword') {
    return [
      'return',
      'case',
      'throw',
      'typeof',
      'instanceof',
      'in',
      'of',
      'delete',
      'void',
      'yield',
      'await',
      'do',
    ].includes(prev.text)
  }
  if (prev.kind === 'punctuation') return '([{=,:;!?&|+-*%^~<>'.includes(prev.text.slice(-1))
  return false
}

function scanRegex(source: string, start: number): number | null {
  let i = start + 1
  let inClass = false
  while (i < source.length) {
    const ch = source[i]
    if (ch === '\\') {
      i += 2
      continue
    }
    if (ch === '\n') return null
    if (ch === '[') inClass = true
    else if (ch === ']') inClass = false
    else if (ch === '/' && !inClass) {
      i++
      while (i < source.length && /[a-z]/i.test(source[i])) i++
      return i
    }
    i++
  }
  return null
}

function tokenizeJs(source: string, language: 'js' | 'ts' | 'tsx'): CodeToken[] {
  const tokens: CodeToken[] = []
  const isTs = language !== 'js'
  const isTsx = language === 'tsx'
  let prev: CodeToken | null = null
  let i = 0

  while (i < source.length) {
    const ch = source[i]

    if (/\s/.test(ch)) {
      let j = i + 1
      while (j < source.length && /\s/.test(source[j])) j++
      prev = addToken(tokens, 'plain', source.slice(i, j)) ?? prev
      i = j
      continue
    }

    if (ch === '/' && source[i + 1] === '/') {
      let j = i + 2
      while (j < source.length && source[j] !== '\n') j++
      prev = addToken(tokens, 'comment', source.slice(i, j)) ?? prev
      i = j
      continue
    }

    if (ch === '/' && source[i + 1] === '*') {
      const end = source.indexOf('*/', i + 2)
      const j = end === -1 ? source.length : end + 2
      prev = addToken(tokens, 'comment', source.slice(i, j)) ?? prev
      i = j
      continue
    }

    if (ch === "'" || ch === '"' || ch === '`') {
      const j = scanQuoted(source, i, ch)
      prev = addToken(tokens, 'string', source.slice(i, j)) ?? prev
      i = j
      continue
    }

    if (ch === '/' && regexAllowed(prev)) {
      const j = scanRegex(source, i)
      if (j !== null) {
        prev = addToken(tokens, 'regex', source.slice(i, j)) ?? prev
        i = j
        continue
      }
    }

    if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(source[i + 1] ?? ''))) {
      const match =
        /^(?:0[xX][\da-fA-F_]+n?|0[bB][01_]+n?|0[oO][0-7_]+n?|(?:\d[\d_]*(?:\.[\d_]*)?|\.\d[\d_]*)(?:[eE][+-]?\d[\d_]*)?n?)/.exec(
          source.slice(i),
        )
      if (match) {
        prev = addToken(tokens, 'number', match[0]) ?? prev
        i += match[0].length
        continue
      }
    }

    if (/[A-Za-z_$]/.test(ch)) {
      const match = /^[A-Za-z_$][\w$]*/.exec(source.slice(i))!
      const word = match[0]
      const end = i + word.length
      const after = nextNonSpace(source, end)
      let kind: TokenKind = 'plain'

      if (prev?.kind === 'punctuation' && prev.text.endsWith('.')) {
        kind = after === '(' ? 'function' : 'property'
      } else if (JS_LITERALS.has(word)) {
        kind = 'literal'
      } else if (JS_KEYWORDS.has(word)) {
        kind = 'keyword'
      } else if (isTs && TS_TYPES.has(word)) {
        kind = 'type'
      } else if (prev?.kind === 'keyword' && prev.text === 'function') {
        kind = 'function'
      } else if (
        prev?.kind === 'keyword' &&
        ['class', 'interface', 'type', 'enum', 'implements', 'extends'].includes(prev.text)
      ) {
        kind = 'type'
      } else if (isTsx && prev?.kind === 'punctuation' && (prev.text.endsWith('<') || prev.text.endsWith('</'))) {
        kind = 'tag'
      } else if (isTsx && prev?.kind === 'tag' && after === '=') {
        kind = 'property'
      } else if (after === '(') {
        kind = 'function'
      } else if (/^[A-Z][a-z]/.test(word)) {
        kind = 'type'
      }

      prev = addToken(tokens, kind, word) ?? prev
      i = end
      continue
    }

    prev = addToken(tokens, 'punctuation', ch) ?? prev
    i++
  }

  return tokens
}

function tokenizePython(source: string): CodeToken[] {
  const tokens: CodeToken[] = []
  let prev: CodeToken | null = null
  let i = 0

  while (i < source.length) {
    const ch = source[i]

    if (/\s/.test(ch)) {
      let j = i + 1
      while (j < source.length && /\s/.test(source[j])) j++
      prev = addToken(tokens, 'plain', source.slice(i, j)) ?? prev
      i = j
      continue
    }

    if (ch === '#') {
      let j = i + 1
      while (j < source.length && source[j] !== '\n') j++
      prev = addToken(tokens, 'comment', source.slice(i, j)) ?? prev
      i = j
      continue
    }

    const stringStart =
      ch === "'" || ch === '"'
        ? { start: i, quoteIndex: i }
        : /[rRbBuUfF]/.test(ch) && (i === 0 || !/\w/.test(source[i - 1]))
          ? (() => {
              let j = i
              while (j < i + 2 && j < source.length && /[rRbBuUfF]/.test(source[j])) j++
              return source[j] === "'" || source[j] === '"' ? { start: i, quoteIndex: j } : null
            })()
          : null

    if (stringStart) {
      const j = scanPyString(source, stringStart.quoteIndex)
      prev = addToken(tokens, 'string', source.slice(stringStart.start, j)) ?? prev
      i = j
      continue
    }

    if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(source[i + 1] ?? ''))) {
      const match =
        /^(?:0[xX][\da-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|(?:\d[\d_]*(?:\.[\d_]*)?|\.\d[\d_]*)(?:[eE][+-]?\d[\d_]*)?j?)/.exec(
          source.slice(i),
        )
      if (match) {
        prev = addToken(tokens, 'number', match[0]) ?? prev
        i += match[0].length
        continue
      }
    }

    if (/[A-Za-z_]/.test(ch)) {
      const match = /^[A-Za-z_][A-Za-z0-9_]*/.exec(source.slice(i))!
      const word = match[0]
      const end = i + word.length
      const after = nextNonSpace(source, end)
      let kind: TokenKind = 'plain'

      if (prev?.kind === 'punctuation' && prev.text.endsWith('.')) {
        kind = after === '(' ? 'function' : 'property'
      } else if (PY_LITERALS.has(word)) {
        kind = 'literal'
      } else if (PY_KEYWORDS.has(word)) {
        kind = 'keyword'
      } else if (prev?.kind === 'keyword' && prev.text === 'def') {
        kind = 'function'
      } else if (prev?.kind === 'keyword' && prev.text === 'class') {
        kind = 'type'
      } else if (PY_TYPES.has(word)) {
        kind = 'type'
      } else if (after === '(') {
        kind = 'function'
      } else if (/^[A-Z][a-z]/.test(word)) {
        kind = 'type'
      }

      prev = addToken(tokens, kind, word) ?? prev
      i = end
      continue
    }

    prev = addToken(tokens, 'punctuation', ch) ?? prev
    i++
  }

  return tokens
}

/** Splits source into coloured tokens for one of the languages used in case studies and writeups. */
export function highlightCode(source: string, language: CodeLanguage): CodeToken[] {
  return language === 'python' ? tokenizePython(source) : tokenizeJs(source, language)
}

/** The same tokens grouped by source line, so each line can wrap with a hanging indent. */
export function highlightLines(source: string, language: CodeLanguage): CodeToken[][] {
  const lines: CodeToken[][] = [[]]
  for (const token of highlightCode(source, language)) {
    token.text.split('\n').forEach((part, index) => {
      if (index > 0) lines.push([])
      if (!part) return
      const line = lines[lines.length - 1]
      const last = line[line.length - 1]
      if (last && last.kind === token.kind) last.text += part
      else line.push({ kind: token.kind, text: part })
    })
  }
  return lines
}
