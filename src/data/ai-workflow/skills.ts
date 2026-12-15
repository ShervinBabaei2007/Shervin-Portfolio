import type { ReusableSkill, WorkflowStage } from './types'

const tudoHead = '4e52a1badce4c7b29529c66d5f9bd7bfa812f850'
const tudoBase = `https://github.com/Tinabcit/IDSP-3380-Group-6/blob/${tudoHead}/tri-cities-chamber/.claude/skills`
const tracebackRepo = 'https://github.com/ShervinBabaei2007/Traceback'
const tudoRepo = 'https://github.com/Tinabcit/IDSP-3380-Group-6'

/** The nine-stage lifecycle shown interactively on /ai-workflow. */
export const workflowStages: WorkflowStage[] = [
  {
    id: 'understand',
    title: 'Understand the problem',
    delegate: 'Summarize the existing code, issues, and docs so I start with the real constraints, not a blank prompt.',
    verify:
      'I read the relevant code and restate the problem in my own words, including who it is for and what must not break.',
    artifact: {
      label: 'Tu-Do discovery notes',
      href: `${tudoRepo}/blob/${tudoHead}/tri-cities-chamber/docs/DISCOVERY.md`,
      note: 'Client needs and open questions collected before building.',
    },
  },
  {
    id: 'requirements',
    title: 'Define requirements',
    delegate:
      'Turn a goal into concrete acceptance criteria, edge cases, non-goals, and a testable definition of done.',
    verify:
      'I decide the scope and write down rules that prevent shortcuts, such as no hidden network calls or invented facts.',
    artifact: {
      label: 'Traceback audit and plan',
      href: `${tracebackRepo}/blob/daab59d0387d580bcb9c19bcd0915c229871c952/implementationStructure/AUDIT_REPORT.md`,
      note: 'Requirements checked against code, tests, CI, docs, and builds.',
    },
  },
  {
    id: 'architecture',
    title: 'Plan architecture',
    delegate: 'Draft options, interfaces, data shapes, and failure modes for me to compare.',
    verify:
      'I choose the boundaries: where rules live, what is deterministic, what is optional AI, and how failures fall back.',
    artifact: {
      label: 'Traceback architecture',
      href: `${tracebackRepo}/blob/daab59d0387d580bcb9c19bcd0915c229871c952/docs/ARCHITECTURE.md`,
      note: 'Deterministic parsing and grouping run before any model call.',
    },
  },
  {
    id: 'context',
    title: 'Prepare repository context',
    delegate: 'Read the repository instruction files and follow their commands and conventions.',
    verify:
      'I keep the instructions current and specific: stack, route table, prerender rules, accessibility, and what not to touch.',
    artifact: {
      label: 'Portfolio CLAUDE.md',
      href: 'https://github.com/ShervinBabaei2007/Shervin-Portfolio/blob/627670a4e37f5cd394f69818c7fdbf89e83b75aa/CLAUDE.md',
      note: 'Project-specific architecture and gotchas.',
    },
  },
  {
    id: 'implementation',
    title: 'AI-assisted implementation',
    delegate: 'Draft code, tests, and docs inside a bounded task, often test-first.',
    verify: 'I read the diff, keep changes small, and check that tests fail without the change and pass with it.',
    artifact: {
      label: 'Tu-Do PR #41',
      href: `${tudoRepo}/pull/41`,
      note: 'A review-step feature with its suggestion logic written test-first.',
    },
  },
  {
    id: 'review',
    title: 'Human review',
    delegate: 'Run read-only review agents for code quality, test coverage, architecture rules, and security.',
    verify: 'I inspect findings, decide what to accept, and require approval before any push or publish.',
    artifact: {
      label: 'Tu-Do /done skill',
      href: `${tudoBase}/done/SKILL.md`,
      note: 'Asks for confirmation before push, PR, or publishing.',
    },
  },
  {
    id: 'verification',
    title: 'Automated verification',
    delegate: 'Run lint, type checks, unit, integration, end-to-end, and accessibility tests, and report each failure.',
    verify: 'I require a passing run in the environment that matters, including CI and the matching runtime version.',
    artifact: {
      label: 'Traceback CI workflow',
      href: `${tracebackRepo}/blob/daab59d0387d580bcb9c19bcd0915c229871c952/.github/workflows/ci.yml`,
      note: 'Backend, frontend, and extension checks in parallel.',
    },
  },
  {
    id: 'security',
    title: 'Security and performance checks',
    delegate: 'List risky paths, dependencies, permission rules, and bundle or latency impacts.',
    verify:
      'I check the actual configuration and code, measure performance, and document what a guard does not protect.',
    artifact: {
      label: 'Tu-Do permission settings',
      href: `${tudoRepo}/blob/${tudoHead}/tri-cities-chamber/.claude/settings.json`,
      note: 'Denies pushes to main/dev and reads of .env files.',
    },
  },
  {
    id: 'release',
    title: 'Documentation and release',
    delegate: 'Update docs, changelog, and pull request text from the real diff.',
    verify:
      'I verify the release matches the tag, publish only with explicit approval, and keep benchmark limits beside results.',
    artifact: {
      label: 'Traceback publish workflow',
      href: `${tracebackRepo}/blob/daab59d0387d580bcb9c19bcd0915c229871c952/.github/workflows/publish.yml`,
      note: 'Tag-triggered publish using OIDC, with tests before publish.',
    },
  },
]

/** The four reusable skills from Tu-Do, with their original SKILL.md text. */
export const reusableSkills: ReusableSkill[] = [
  {
    id: 'sync',
    command: '/sync',
    name: 'Preflight branch health',
    purpose: 'Fetch, report branch position, ahead/behind counts, and uncommitted files before work starts.',
    lifecycle: 'Before planning: know where the branch stands and what is dirty.',
    sourcePath: 'tri-cities-chamber/.claude/skills/sync/SKILL.md',
    sourceUrl: `${tudoBase}/sync/SKILL.md`,
    commitSha: tudoHead,
    definition: `---
name: sync
description: Preflight check. Fetch remote, report branch health, ahead/behind counts and dirty files.
---

1. Run \`git fetch\`.
2. Run \`git status -sb\`, \`git rev-list --left-right --count HEAD...origin/dev\` (how far this branch is ahead of and behind \`dev\`), and \`git rev-list --left-right --count HEAD...@{u}\` if an upstream exists.
3. List uncommitted files (modified, staged, untracked).
4. Report a short summary: branch name, ahead/behind \`dev\`, ahead/behind its own remote, dirty files.
5. If behind \`dev\`, suggest \`git merge origin/dev\` (as in docs/TEAM_QUICKSTART.md). If behind its own remote, suggest \`git pull\`. Do not run either without asking.`,
    notes: [
      'Read-only by design: it suggests a merge or pull and asks before running either.',
      'Shows uncommitted work so a teammate does not overwrite it.',
    ],
  },
  {
    id: 'phase',
    command: '/phase',
    name: 'Plan the next phase',
    purpose:
      'Read project docs, clarify ambiguity, write test-first plan steps with a branch owner, and log decisions.',
    lifecycle: 'After /sync: turn a feature request into a branch-owned plan and decision entry.',
    sourcePath: 'tri-cities-chamber/.claude/skills/phase/SKILL.md',
    sourceUrl: `${tudoBase}/phase/SKILL.md`,
    commitSha: tudoHead,
    definition: `---
name: phase
description: Phase planning. Read docs/, ask questions, update IMPLEMENTATION_PLAN.md and log decisions in DECISIONS.md.
---

1. Read everything in docs/ and ARCHITECTURE.md, especially DECISIONS.md and IMPLEMENTATION_PLAN.md.
2. Ask clarifying questions if the feature is ambiguous.
3. Update docs/IMPLEMENTATION_PLAN.md with one new phase per feature asked for, as ordered \`- [ ]\` steps grouped logically (data layer, store, UI). Each behaviour step starts with its test (TDD). Do not add a "merge this branch" step. Other open phases may exist; leave them alone. Under the phase heading, write \`Branch: <name>\`: the current branch from \`git branch --show-current\` if this branch will do the work, otherwise ask the user for the intended features/<name> and owner (always ask if on dev or main). Never invent a branch name for older phases.
4. Append each real architectural decision to docs/DECISIONS.md as \`## YYYY-MM-DD — title\` with Context, Decision, Alternatives considered. Never edit or delete old entries.
5. Do not write application code in this step.`,
    notes: [
      'Every behaviour step starts with its test.',
      'Writes a Branch line so /done can tell which phase belongs to the current branch.',
      'Explicitly stops before writing application code.',
    ],
  },
  {
    id: 'done',
    command: '/done',
    name: 'Validate and prepare a pull request',
    purpose: 'Detect Quick, Standard, or Project scope, run required checks, update docs, and ask before pushing.',
    lifecycle: 'After implementation and tests: gate changes before a PR.',
    sourcePath: 'tri-cities-chamber/.claude/skills/done/SKILL.md',
    sourceUrl: `${tudoBase}/done/SKILL.md`,
    commitSha: tudoHead,
    definition: `---
name: done
description: Validation gate. Detect scope (quick, standard, project), validate, update docs, commit, and open a PR into dev.
---

1. Run \`git branch --show-current\`. If it is \`dev\` or \`main\`, stop and tell the user: work happens on a \`features/<name>\` branch and reaches \`dev\` through a PR.
2. Detect scope from the branch name, \`git diff --stat dev...HEAD\`, and the phase in docs/IMPLEMENTATION_PLAN.md whose \`Branch:\` line matches the current branch (ignore unchecked items in other phases):
   - Quick: small diff, no phase tied to this branch.
   - Standard: medium diff, no phase tied to this branch.
   - Project: a phase has a \`Branch:\` line matching this branch.
3. Always validate, never skip: run \`npm run lint\`, \`npm run build\` and \`npm test\`, then use the code-quality-validator and test-coverage-validator agents. Stop and report on any failure.
4. Docs: run the docs-updater agent on the diff (README, ARCHITECTURE.md, plan checkboxes). Tell it the current branch: it may tick boxes only in the phase whose \`Branch:\` line matches, and none in Quick or Standard. Quick runs it only if the diff touches docs or changes pages, components or data shapes. If the change involved a real architectural choice, ask the user and append an entry to docs/DECISIONS.md. Commit doc changes with the work.
5. Show the user the diff stat, the commit message and the PR draft (use the pr-writer agent). Ask for confirmation before any push or PR. Nothing is pushed before that.
6. After confirmation: commit, push the feature branch by name (\`git push -u origin <branch>\`), and open a PR against \`dev\` using ../.github/pull_request_template.md (the template is at the repo root). If a PR from this branch is already open, update its description instead. Never push to \`dev\` or \`main\`.
7. Quick: stop after the PR is open and CI is checked (\`gh pr checks\`). If it reports no checks, the repo has no CI yet: say so, and rely on the local checks from step 3. No code-reviewer agent.
8. Standard: also wait on CI if there is any, and run the code-reviewer agent on the diff. Report its findings. Fill the PR's Changelog section (1-3 user-facing lines); merged PRs into \`dev\` are the changelog.
9. Project: do Standard, plus write a short handoff note (what is done, what is next, open questions) in the PR description, and check off only the plan items this branch finished.`,
    notes: [
      'Never skips lint, build, or tests, even for a small change.',
      'Quick, Standard, and Project scopes change which review agents run.',
      'Nothing is pushed before the person confirms.',
      'The docs-updater may tick boxes only in the current branch’s phase, so a teammate’s unfinished work is not marked complete.',
    ],
  },
  {
    id: 'landed',
    command: '/landed',
    name: 'Verify after merge',
    purpose: 'Check the default branch builds and passes tests after merge, then clean up the branch with approval.',
    lifecycle: 'After merge: confirm the merged result still works and finish cleanup.',
    sourcePath: 'tri-cities-chamber/.claude/skills/landed/SKILL.md',
    sourceUrl: `${tudoBase}/landed/SKILL.md`,
    commitSha: tudoHead,
    definition: `---
name: landed
description: Post-merge verification. Confirm dev builds and passes tests, and delete the merged feature branch.
---

1. Switch to \`dev\` and pull the latest.
2. Run \`npm install\`, \`npm run build\` and \`npm test\` on \`dev\`. If the repo has CI, also confirm the latest run passed (\`gh run list --branch dev --limit 1\`); if it has none, say so.
3. Delete the merged local and remote feature branch, after confirming with the user.
4. If every phase in docs/IMPLEMENTATION_PLAN.md is fully checked, offer to move the finished phases to docs/archive/ (through a PR, like any change). Never delete phases or their \`Branch:\` lines, and leave the Backlog in place. Never clear DECISIONS.md.
5. Report a short confirmation summary.`,
    notes: [
      'Verifies the merged branch, not just the feature branch.',
      'Deletes branches only after asking.',
      'Keeps plan history and never clears DECISIONS.md.',
    ],
  },
]

/** The lifecycle chain shown as a small diagram above the skill cards. */
export const skillChain = [
  '/sync',
  '/phase',
  'Test-first implementation',
  '/done',
  'Human approval and code review',
  'Merge',
  '/landed',
]
