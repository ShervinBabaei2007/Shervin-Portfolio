import type { BenchmarkSnapshot } from './types'

const tracebackRepo = 'https://github.com/ShervinBabaei2007/Traceback'
const tracebackHead = 'daab59d0387d580bcb9c19bcd0915c229871c952'
const ngaRepo = 'https://github.com/ShervinBabaei2007/Network-Growth-Assistance'
const ngaHead = 'f6f08cba6547008e8a4f5ede2f54209b079bef1f'

/** The three states from Network Growth Assistant's checklist. */
export const verificationStates = [
  {
    id: 'implemented',
    label: 'Implemented',
    meaning: 'The code exists.',
    checks: ['Feature code is written and merged into a working branch', 'A reviewer can point to the file or commit'],
    example: 'A checklist row names the file or migration, such as src/lib/data/export-inventory.ts.',
  },
  {
    id: 'verified',
    label: 'Verified',
    meaning: 'The stated checks passed.',
    checks: [
      'Named tests or checks ran and passed',
      'The command and result are recorded',
      'The runtime matches the target environment where it matters',
    ],
    example:
      'A row says “implemented, unit-tested” or “verified on the local populated DB”, followed by the test or file.',
  },
  {
    id: 'release-ready',
    label: 'Release-ready',
    meaning: 'No critical gate is open.',
    checks: [
      'Required test, security, accessibility, and build gates pass',
      'Known limitations and skipped checks are documented',
      'A person explicitly authorizes the release',
    ],
    example: 'Traceback’s audit and CI gates run before the v1.2.0 tag; publication needs explicit approval.',
  },
] as const

/** What each verification layer proves, and what it does not prove. */
export const verificationLayers = [
  {
    name: 'Automated unit and integration tests',
    proves: 'Rules and edge cases behave as specified.',
    doesNotProve: 'That the tests cover every real user path.',
  },
  {
    name: 'End-to-end and accessibility tests',
    proves: 'The built site works in a browser and passes axe checks.',
    doesNotProve: 'That every assistive technology or device works.',
  },
  {
    name: 'Holdout cases',
    proves: 'Results generalise to inputs not used while tuning.',
    doesNotProve: 'That the dataset matches every real-world input.',
  },
  {
    name: 'Live-model benchmark',
    proves: 'A model produced schema-valid answers under the recorded setup.',
    doesNotProve: 'Factual correctness or behaviour on other hardware.',
  },
  {
    name: 'Automated heuristics',
    proves: 'Format, completeness, hedging, and cited files meet simple rules.',
    doesNotProve: 'That an explanation is true or useful to a learner.',
  },
  {
    name: 'Model-based rubric',
    proves: 'One model rated another model’s output on stated criteria.',
    doesNotProve: 'Independent human judgement; same-model bias is possible.',
  },
  {
    name: 'Independent human evaluation',
    proves: 'People judged usefulness and accuracy.',
    doesNotProve: 'Nothing here yet: this has not been done for Traceback.',
  },
]

/** Measured snapshots, each with its date, commit, method, and limits. */
export const benchmarkSnapshots: BenchmarkSnapshot[] = [
  {
    id: 'traceback-deterministic',
    title: 'Traceback deterministic pipeline',
    runDate: '2026-12-15 01:21:20 UTC',
    commit: '4983198',
    summary:
      'The rule-based parser handled 174 of 186 detection decisions correctly (93.5% detection accuracy): it detected 135 of 147 expected errors with 0 false positives. It identified the exact exception type in 135 of 137 supported cases, with a median time of 0.06 ms.',
    method:
      '186 cases: 21 executable fixtures, 74 CPython tracebacks, 45 MIT-licensed browser/Node captures, 20 reproduced stderr scenarios, and 26 synthetic edge cases. Expectations were declared independently of parser output; the 151/35 dev/holdout split was frozen before the final run.',
    metrics: [
      {
        value: '174 / 186',
        label: 'detection accuracy',
        detail: '93.5% of detection decisions; 135/147 expected errors, 0 false positives',
      },
      { value: '135 / 137', label: 'exception types exact', detail: '137 supported cases; separate from detection' },
      { value: '131 / 134', label: 'categories exact', detail: '134 cases with a declared category' },
      { value: '6 / 6', label: 'duplicate groups detected', detail: '4 cross-group fingerprint collisions remain' },
      {
        value: '33 / 33',
        label: 'unsupported formats handled gracefully',
        detail: 'reported rather than counted as successes',
      },
      { value: '34 / 35', label: 'holdout cases passing applicable checks', detail: 'detection on holdout: 35 / 35' },
      {
        value: '0.06 ms',
        label: 'median deterministic latency',
        detail: 'P95 0.39 ms, P99 0.94 ms; deterministic pipeline only, no model inference',
      },
    ],
    limitations: [
      'Single-machine snapshot (Python 3.14.4, Node 26.13, Linux x86_64); latency is not a universal claim.',
      'The run did not enable live AI; no live AI result is claimed in this report.',
      'Parsing is regex-based: Python ExceptionGroup and Node uncaughtException ENOENT are known gaps.',
      'Four pairs of distinct CPython cases share a fingerprint because chain structure and caret position are not hash inputs.',
      'Deterministic latency measures parsing, categorization and fingerprinting only, not model inference.',
    ],
    sourceUrl: `${tracebackRepo}/blob/${tracebackHead}/benchmarks/results/benchmarks-20261215-012120.md`,
  },
  {
    id: 'traceback-ai',
    title: 'Traceback live local model',
    runDate: '2026-12-15 02:34:01 UTC',
    commit: tracebackHead,
    summary:
      'The local model returned schema-valid answers for all 40 test cases. 38 of 40 passed the simple checks and covered all six questions. The same model also judged its answers, so the rubric score is not independent.',
    method:
      '40 frozen evaluation cases, run against Qwen4 35B-A3B (qwen4-35b-a3b-ud-q4_k_xl) served locally by PolyStrata. Checks cover schema validity, six-question completeness, hedging, and whether cited files and lines exist. A second pass asked the same model to score outputs.',
    metrics: [
      { value: '40 / 40', label: 'schema-valid responses', detail: 'no baseline fallback needed' },
      { value: '38 / 40', label: 'automated heuristic passes', detail: 'two answers exceeded the 500-word budget' },
      { value: '38 / 40', label: 'complete six-question explanations', detail: 'schema-valid does not mean complete' },
      { value: '~15.8 s', label: 'median response latency', detail: 'P95 20.8 s, P99 21.2 s' },
      { value: '4.49 / 5', label: 'model-based rubric score', detail: 'same model as generator and judge' },
      {
        value: 'Clean',
        label: 'Offline fallback check',
        detail: 'deterministic baseline returned with the AI server down',
      },
    ],
    limitations: [
      'Automated heuristic passes do not prove factual correctness.',
      'Model-based judging used the same model as generator and judge: self-preference bias is possible.',
      'Model-based evaluation is not independent human evaluation.',
      'Latency is hardware-specific and not a general performance claim.',
      'One judge call failed and is reported, not hidden.',
      'This is a single snapshot and may not reproduce across sampling or machines.',
    ],
    sourceUrl: `${tracebackRepo}/blob/${tracebackHead}/benchmarks/results/ai-benchmark-20261215-023401.md`,
  },
]

/** Practical model and tool choices, limited to tools and models with repository evidence. */
export const modelChoices = [
  {
    name: 'Qwen4 35B-A3B (q4_k_xl) via PolyStrata',
    setting: 'Local inference',
    usedFor: 'Traceback explanations and the 40-case live evaluation; coding-assistant experiments.',
    why: 'Mixture-of-experts 35B model, quantized to fit the laptop’s GPU memory with experts in system RAM. Large enough for structured explanations; slower than cloud models.',
    tradeoff:
      'Median ~15.8 s per explanation in the recorded run; hardware-bound; needs an async job and a labelled fallback.',
    status: 'Verified in repository benchmarks on RTX 4060 Laptop GPU + 64 GB RAM',
  },
  {
    name: 'Qwen/Qwen3.5-9b via LM Studio',
    setting: 'Local inference',
    usedFor: 'Discord AI Bridge bot (`!.ask`).',
    why: 'Smaller local model that fits on a laptop and is simple to serve through LM Studio’s local endpoint.',
    tradeoff:
      'The browser/network call must be moved off the event loop; the bot uses `asyncio.to_thread` and has no request timeout yet.',
    status: 'Implemented in Discord-ai-bridge; no benchmark published',
  },
  {
    name: 'Ollama (llama3.2, nomic-embed-text)',
    setting: 'Local inference and embeddings',
    usedFor: 'Grocery-list categorization and a PDF RAG experiment with LangChain and ChromaDB.',
    why: 'Learning experiments to understand prompts, chunking, embeddings, vector storage, and retrieval.',
    tradeoff: 'Small scripts and experiments, not a tuned production system; no measured accuracy claims.',
    status: 'Implemented in the Ollama experiments repository; no benchmark',
  },
  {
    name: 'Claude Code',
    setting: 'Hosted coding agent',
    usedFor:
      'Repository coding assistance on Tu-Do (worked with the team’s shared skills and permissions), Network Growth Assistant, and this portfolio.',
    why: 'Long-context repository work and tool use with project instructions and permission settings.',
    tradeoff:
      'Output is a proposal: review, tests, and checks are still required. Runs under project-specific rules and denied operations.',
    status: 'Configured in repositories with `.claude/` settings and/or `CLAUDE.md`',
  },
  {
    name: 'DeepSeek V4.1 Flash',
    setting: 'Hosted coding model',
    usedFor: 'Continuing Traceback v1.2.0 release work after the local agent stopped making progress.',
    why: 'A different model was a better fit for the narrowed task; existing plans and progress files carried the context across.',
    tradeoff:
      'Switching tools is part of the workflow, not a failure; the handoff depended on written requirements and progress notes.',
    status: 'Documented in the Traceback writeup and progress log',
  },
]

/** Security controls described in repository evidence, with what each control does not guarantee. */
export const securityControls = [
  {
    title: 'Restrict agent permissions',
    evidence:
      'Tu-Do `.claude/settings.json` denies force pushes, pushes to dev/main, sudo, recursive deletes, and reads of `.env` and `.pem` files.',
    limit:
      'A permission list is not sandboxing. Repository branch protection, environment isolation, and human oversight still carry risk.',
    href: 'https://github.com/Tinabcit/IDSP-3380-Group-6/blob/4e52a1badce4c7b29529c66d5f9bd7bfa812f850/tri-cities-chamber/.claude/settings.json',
  },
  {
    title: 'Approve before publishing',
    evidence:
      'Tu-Do `/done` asks for confirmation before any push or PR; Traceback publishes only from a tag workflow with explicit owner authorization.',
    limit:
      'Instructions depend on the person and tool honouring them; write permissions and release credentials are the real boundary.',
    href: 'https://github.com/Tinabcit/IDSP-3380-Group-6/blob/4e52a1badce4c7b29529c66d5f9bd7bfa812f850/tri-cities-chamber/.claude/skills/done/SKILL.md',
  },
  {
    title: 'Treat model output as untrusted text',
    evidence:
      'Traceback validates responses with a Pydantic schema, never executes AI output, renders extension content with `textContent` under a strict CSP, and falls back to a deterministic baseline.',
    limit:
      'Schema validation checks shape, not truth. A valid explanation can still be wrong; heuristic checks do not prove correctness.',
    href: `${tracebackRepo}/blob/${tracebackHead}/SECURITY.md`,
  },
  {
    title: 'Guard prompt injection and input size',
    evidence:
      'Traceback separates log content from instructions, caps pastes at 500,000 characters, uploads at 5 MB, and attached code at 20,000 characters, and has prompt-injection tests.',
    limit:
      'Prompt phrasing is not a hard security control; the real boundary is that output is never executed and localhost is not exposed.',
    href: `${tracebackRepo}/blob/${tracebackHead}/backend/tests/test_ai_security.py`,
  },
  {
    title: 'Check generated text against stored facts',
    evidence:
      'Network Growth Assistant uses fixed templates for follow-ups and runs AI-written drafts through `grounding.ts`, refusing banned claims and unknown capitalized names.',
    limit:
      'A filter, not a fact-checker: it cannot verify whether a true-sounding lowercase claim is true (documented in the writeup).',
    href: `${ngaRepo}/blob/${ngaHead}/src/lib/discovery/grounding.ts`,
  },
  {
    title: 'Keep deterministic alternatives',
    evidence:
      'SignalDesk works offline with no API keys: a deterministic brief writer has the same shape as the model writer, and embeddings are optional.',
    limit:
      'The fallback is simpler and less fluent than a model; it is a designed path, not proof the model is accurate.',
    href: 'https://github.com/ShervinBabaei2007/SignalDesk/blob/0437a86aaf92582fb537fc9ed7beefc732fe7289/backend/app/briefs.py',
  },
]

/** Project applications for Section 9. Links resolve through the project data where possible. */
export const projectApplications = [
  {
    slug: 'traceback',
    role: 'Applied AI, developer tooling, benchmarking, and AI supervision',
    points: [
      'Deterministic parsing, categorization, and fingerprinting decide the error; the local model only explains it.',
      'A requirement audit, 180 v1.2.0 automated tests, a 186-case deterministic benchmark, and a separate 40-case live-model report.',
      'Documented agent-loop correction, model handoff, and a public v1.3.0 plan that is not yet released.',
    ],
    extra: { label: 'Engineering with AI writeup', href: '/writeups/engineering-with-ai-beyond-code-generation' },
  },
  {
    slug: 'tu-do',
    role: 'Team agent workflows, reusable skills, planning, and review',
    points: [
      'Set up the team’s first 46 unit tests, shared Claude Code rules, and a phased branch-per-developer plan.',
      'Four skills (`/sync`, `/phase`, `/done`, `/landed`) and eight specialized agents in PR #4.',
      'Append-only architecture decisions and a PR template that ties checks, docs, and plan progress together.',
    ],
    extra: { label: 'PR #4', href: 'https://github.com/Tinabcit/IDSP-3380-Group-6/pull/4' },
  },
  {
    slug: 'network-growth-assistant',
    role: 'Persistent implementation tracking and AI validation',
    points: [
      'Checklist separates implemented, verified, and release-ready, with evidence and blockers per item.',
      'Templates where possible; AI text passes grounding checks; scores and rankings are rule-based.',
      'Row-level security and one safe-fetch path for untrusted outside URLs, proven by database and unit tests.',
    ],
    extra: { label: 'Stopping an AI from inventing facts', href: '/writeups/stopping-an-ai-from-inventing-facts' },
  },
  {
    slug: 'signaldesk',
    role: 'AI integrated into a broader data processing system',
    points: [
      'Ingestion, clustering, claim comparison, and observability run offline without a model or API key.',
      'LLM briefs and embeddings are optional upgrades with a shared output shape and clean fallback.',
      'The system compares claims and shows evidence instead of asking a model for a verdict.',
    ],
    extra: { label: 'SignalDesk case study', href: '/work/signaldesk' },
  },
  {
    slug: 'discord-ai-bridge',
    role: 'Local model integration and async reliability',
    points: [
      'Connected discord.py to a local Qwen 3.5 9B model through LM Studio’s OpenAI-compatible endpoint, triggered by the !.ask command.',
      'Moved the blocking HTTP call into a worker thread with asyncio.to_thread, so the bot keeps handling other messages while the model replies.',
      'Turned connection failures and HTTP errors into clear chat messages. A request timeout and long-message splitting are documented next steps.',
    ],
    extra: { label: 'Blocking call writeup', href: '/writeups/one-blocking-call-froze-my-bot' },
  },
  {
    slug: 'skillmatch',
    role: 'Supporting evidence: correctness under concurrency',
    points: [
      'A team-built service where I later replaced a read-then-write attend route with one atomic update.',
      'Eight simultaneous requests for the last seat end in one booking, tested against a real in-memory MongoDB.',
      'Useful context for why AI-generated code needs review at the data boundary, not just at the UI.',
    ],
    extra: { label: 'Race condition writeup', href: '/writeups/skillmatch-attend-race-condition' },
  },
]
