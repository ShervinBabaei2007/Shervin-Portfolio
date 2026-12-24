import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, Copy, ExternalLink, FileText, FolderGit2, Github } from 'lucide-react'
import { useCopy } from '@/hooks/useCopy'
import { evidenceProjects } from '@/data/ai-workflow/evidence'
import type { RepositoryEvidence } from '@/data/ai-workflow/types'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardHeader } from '@/components/ui/card'
import { toast } from '@/lib/toast'
import { cn } from '@/lib/utils'

// Add break points after each slash so long file paths wrap cleanly instead of breaking mid-name.
function PathLabel({ path }: { path: string }) {
  const parts = path.split('/')
  return (
    <>
      {parts.map((part, index) => (
        <span key={index}>
          {part}
          {index < parts.length - 1 && (
            <>
              /<wbr />
            </>
          )}
        </span>
      ))}
    </>
  )
}

// Light line-level colouring for the excerpt viewer, without injecting HTML: each line stays a text node.
function lineClass(line: string) {
  if (/^#{1,6}\s/.test(line)) return 'font-semibold text-primary'
  if (/^\s*[-*]\s|^\d+\.\s/.test(line)) return 'text-foreground'
  if (/^\s*\/\//.test(line) || /^\s*#/.test(line)) return 'text-muted-foreground'
  if (/^["'\s]*"[^"]+":/.test(line)) return 'text-code-accent'
  return 'text-foreground/90'
}

/** The excerpt as plain text, one span per line. Original wording is preserved. */
function ExcerptView({ evidence }: { evidence: RepositoryEvidence }) {
  return (
    <pre
      tabIndex={0}
      aria-label={`Original excerpt from ${evidence.filePath}`}
      className="m-0 max-h-[420px] w-full max-w-full min-w-0 overflow-auto rounded-lg border border-foreground/15 bg-[var(--ink-panel)] p-4 font-mono text-label leading-[1.7] whitespace-pre text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      data-theme="dark"
    >
      <code>
        {evidence.excerpt.split('\n').map((line, index) => (
          <span key={index} className={cn('block min-w-fit', lineClass(line))}>
            {line || ' '}
          </span>
        ))}
      </code>
    </pre>
  )
}

/**
 * IDE-style documentation explorer. Pick a repository on the left, then a file to read its original excerpt,
 * why it exists, the engineering competencies it demonstrates, attribution, limits, and a commit-pinned source link.
 * All file panels stay in the DOM (hidden when inactive), so the content is present in prerendered HTML.
 */
function RepositoryExplorer() {
  const [projectId, setProjectId] = useState(evidenceProjects[0].id)
  const [fileId, setFileId] = useState(evidenceProjects[0].files[0].id)
  const project = evidenceProjects.find((item) => item.id === projectId) ?? evidenceProjects[0]
  const file = project.files.find((item) => item.id === fileId) ?? project.files[0]
  const { copied, copy } = useCopy()

  const selectProject = (id: string) => {
    const next = evidenceProjects.find((item) => item.id === id)
    if (!next) return
    setProjectId(id)
    setFileId(next.files[0].id)
  }

  let copyLabel = 'Copy excerpt'
  if (copied) copyLabel = 'Copied'

  const copyExcerpt = async (excerpt: string) => {
    if (!(await copy(excerpt))) {
      toast.error('Could not copy excerpt', { description: 'Select the text above and copy it manually.' })
    }
  }

  return (
    <Card className="mt-8 gap-0 overflow-hidden border-foreground/15 bg-card py-0 shadow-none">
      <CardHeader className="gap-3 border-b border-foreground/15 bg-surface-hover px-5 py-4">
        <p
          id="explorer-project-label"
          className="m-0 font-mono text-label tracking-wide text-muted-foreground uppercase"
        >
          Choose a repository
        </p>
        <div role="group" aria-label="Project" className="flex flex-wrap gap-2">
          {evidenceProjects.map((item) => {
            const selected = project.id === item.id
            return (
              <Button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => selectProject(item.id)}
                variant={selected ? 'default' : 'outline'}
                className="min-h-11 rounded-full px-4"
              >
                <FolderGit2 aria-hidden="true" />
                {item.name}
              </Button>
            )
          })}
        </div>
        <p className="m-0 text-control leading-[1.55] text-text-body">{project.summary}</p>
        <p className="m-0 font-mono text-label leading-normal text-muted-foreground">
          {project.repository} @ {project.commitSha.slice(0, 7)} · {project.attribution}
        </p>
      </CardHeader>

      <div className="grid grid-cols-[minmax(0,1fr)] min-[900px]:grid-cols-[minmax(14rem,17rem)_minmax(0,1fr)]">
        {/* File tree */}
        <nav
          aria-label={`${project.name} repository files`}
          className="min-w-0 border-b border-foreground/15 bg-surface p-3 min-[900px]:border-r min-[900px]:border-b-0"
        >
          <p className="m-0 mb-2 px-1 font-mono text-label tracking-wide text-muted-foreground uppercase">
            Repository files
          </p>
          <ul className="m-0 grid min-w-0 list-none grid-cols-[minmax(0,1fr)] gap-1.5 p-0">
            {project.files.map((item) => {
              const selected = file.id === item.id
              return (
                <li key={item.id}>
                  <Button
                    type="button"
                    aria-current={selected ? 'true' : undefined}
                    onClick={() => setFileId(item.id)}
                    variant={selected ? 'default' : 'outline'}
                    className="h-auto min-h-11 w-full min-w-0 justify-start gap-2 rounded-lg px-3 py-2 text-left whitespace-normal"
                  >
                    <FileText aria-hidden="true" className="flex-none" />
                    <span className="min-w-0">
                      <span className="block text-meta leading-snug font-medium break-words">
                        <PathLabel path={item.filePath} />
                      </span>
                      <span
                        className={cn(
                          'mt-0.5 block text-label leading-snug break-words',
                          selected ? 'text-primary-foreground' : 'text-muted-foreground',
                        )}
                      >
                        {item.title}
                      </span>
                    </span>
                  </Button>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Viewer */}
        <div className="min-w-0 p-[clamp(16px,2.5vw,28px)]">
          {project.files.map((item) => (
            <article key={item.id} hidden={item.id !== file.id} className="grid min-w-0 gap-5">
              <header className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="m-0 font-mono text-control leading-normal font-semibold break-words text-foreground">
                    {item.filePath}
                  </h3>
                  <p className="mt-1 mb-0 text-control leading-normal text-muted-foreground">
                    {item.title} · commit {item.commitSha.slice(0, 7)}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    onClick={() => void copyExcerpt(item.excerpt)}
                    aria-label={`Copy excerpt from ${item.filePath}`}
                    variant={copied ? 'default' : 'outline'}
                    className="min-h-11 rounded-full px-4 font-mono text-label"
                  >
                    {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                    {copyLabel}
                  </Button>
                  <Button asChild variant="outline" className="min-h-11 rounded-full px-4 font-mono text-label">
                    <a href={item.sourceUrl} target="_blank" rel="noreferrer">
                      <Github aria-hidden="true" /> GitHub
                      <ExternalLink aria-hidden="true" className="size-3" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </Button>
                </div>
              </header>

              <ExcerptView evidence={item} />

              <div className="grid gap-4 min-[700px]:grid-cols-2">
                <section className="grid content-start gap-2">
                  <h4 className="m-0 font-mono text-label font-normal tracking-wide text-primary uppercase">
                    Why this document exists
                  </h4>
                  <p className="m-0 text-control leading-[1.65] text-text-body">{item.explanation}</p>
                </section>
                <section className="grid content-start gap-2">
                  <h4 className="m-0 font-mono text-label font-normal tracking-wide text-primary uppercase">
                    Engineering competencies
                  </h4>
                  <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
                    {item.competencies.map((skill) => (
                      <li key={skill}>
                        <Badge variant="secondary" className="h-7 px-2.5 text-label font-normal text-foreground">
                          {skill}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <div className="grid gap-3 border-t border-foreground/15 pt-4 text-control leading-[1.6]">
                <p className="m-0 text-text-body">
                  <span className="font-semibold text-foreground">Attribution:</span> {item.attribution}
                </p>
                {item.limitations && item.limitations.length > 0 && (
                  <p className="m-0 text-text-body">
                    <span className="font-semibold text-foreground">Limits:</span> {item.limitations.join(' ')}
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <p className="m-0 font-mono text-label leading-normal text-muted-foreground">
                    Source: {item.repository} / {item.filePath} at commit {item.commitSha.slice(0, 7)}.
                  </p>
                  <Button asChild variant="outline" size="sm" className="min-h-10 rounded-full">
                    <a href={item.sourceUrl} target="_blank" rel="noreferrer">
                      Open the full original <ArrowUpRight aria-hidden="true" />
                      <span className="sr-only"> (opens GitHub in a new tab)</span>
                    </a>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Alert role="note" className="rounded-none border-0 border-t border-foreground/15 bg-surface-hover">
        <ArrowRight aria-hidden="true" />
        <AlertDescription className="text-meta leading-[1.55]">
          Excerpts are stored in the page bundle at reviewed commits. The site makes no live GitHub request and needs no
          sign-in to show them. Original text is kept separate from the explanations around it.
        </AlertDescription>
      </Alert>
    </Card>
  )
}

export default RepositoryExplorer
