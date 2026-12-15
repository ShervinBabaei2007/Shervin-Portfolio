/** One reviewed document or file excerpt from a public repository, pinned to a commit. */
export type RepositoryEvidence = {
  id: string
  repository: string
  filePath: string
  commitSha: string
  sourceUrl: string
  title: string
  /** Original text from the file. Do not rewrite this to sound better. */
  excerpt: string
  /** Why this document exists and what it shows. */
  explanation: string
  competencies: string[]
  attribution: string
  limitations?: string[]
}

/** One repository in the documentation explorer, with the files grouped under it. */
export type EvidenceProject = {
  id: string
  name: string
  repository: string
  repoUrl: string
  commitSha: string
  summary: string
  attribution: string
  files: RepositoryEvidence[]
}

/** One stage in the end-to-end engineering workflow. */
export type WorkflowStage = {
  id: string
  title: string
  /** What the AI assistant can do at this stage. */
  delegate: string
  /** What I check or decide myself. */
  verify: string
  /** A real artifact from a project that shows this stage in practice. */
  artifact?: { label: string; href: string; note: string }
}

/** One reusable Claude Code skill from Tu-Do, with its original definition. */
export type ReusableSkill = {
  id: string
  command: string
  name: string
  purpose: string
  lifecycle: string
  sourcePath: string
  sourceUrl: string
  commitSha: string
  /** Original skill file, preserved as written. */
  definition: string
  notes: string[]
}

/** One specialized agent definition from Tu-Do. */
export type SpecializedAgent = {
  id: string
  name: string
  core: boolean
  description: string
  responsibilities: string[]
  inputs: string[]
  tools: string
  outputs: string
  restrictions: string
  humanVerification: string
  sourcePath: string
  sourceUrl: string
  commitSha: string
  /** Original agent definition, preserved as written. */
  definition: string
}

/** A documented case where AI-assisted work needed investigation, correction or rejection. */
export type CorrectionCase = {
  id: string
  title: string
  project: string
  summary: string
  problem: string
  aiAttempt: string
  whatWasWrong: string
  howFound: string
  decision: string
  outcome: string
  verification: string
  evidence: { label: string; href: string }[]
  competencies: string[]
}

/** A measured benchmark snapshot, with its method and limits stored beside the numbers. */
export type BenchmarkSnapshot = {
  id: string
  title: string
  runDate: string
  commit: string
  summary: string
  method: string
  metrics: { value: string; label: string; detail?: string }[]
  limitations: string[]
  sourceUrl: string
}
