import type { SpecializedAgent } from './types'

const tudoHead = '4e52a1badce4c7b29529c66d5f9bd7bfa812f850'
const agentBase = `https://github.com/Tinabcit/IDSP-3380-Group-6/blob/${tudoHead}/tri-cities-chamber/.claude/agents`

const agent = (
  file: string,
  item: Omit<SpecializedAgent, 'id' | 'sourcePath' | 'sourceUrl' | 'commitSha'>,
): SpecializedAgent => ({
  id: file.replace('.md', ''),
  sourcePath: `tri-cities-chamber/.claude/agents/${file}`,
  sourceUrl: `${agentBase}/${file}`,
  commitSha: tudoHead,
  ...item,
})

/** Eight specialized agents from Tu-Do: five core and three optional. */
export const specializedAgents: SpecializedAgent[] = [
  agent('code-quality-validator.md', {
    name: 'Code Quality Validator',
    core: true,
    description: 'Runs lint, type check and build, and reports code quality problems before /done commits.',
    responsibilities: [
      'Run npm run lint, npx tsc --noEmit, and npm run build',
      'Report each failure with file:line and a one-line fix suggestion',
      'Flag unused code, any types, and duplicated logic in changed files',
    ],
    inputs: ['The current working tree and project scripts'],
    tools: 'Read, Grep, Glob, Bash',
    outputs: 'A list of failures with locations and suggested fixes, or "clean".',
    restrictions: 'Read-only: never edits files.',
    humanVerification: 'A person reads the report, makes the fix, and reruns the checks.',
    definition: `---
name: code-quality-validator
description: Runs lint, type check and build, and reports code quality problems. Use before /done commits.
tools: Read, Grep, Glob, Bash
---

Run \`npm run lint\`, \`npx tsc --noEmit\` and \`npm run build\`. Read-only: never edit files.

Report each failure with file:line and a one-line fix suggestion. Also flag unused code, \`any\` types and duplicated logic in changed files. Say "clean" if nothing is wrong.`,
  }),
  agent('test-coverage-validator.md', {
    name: 'Test Coverage Validator',
    core: true,
    description: 'Checks that changed code is covered by meaningful tests that would fail without the change.',
    responsibilities: [
      'Run npm test',
      'List files changed on the branch',
      'Confirm lib/ and hooks/ changes have *.test.ts coverage',
      'Flag tests that would pass without the new code',
    ],
    inputs: ['Branch diff against dev', 'Implementation plan and test files'],
    tools: 'Read, Grep, Glob, Bash',
    outputs: 'A short list of coverage gaps reported as findings.',
    restrictions: 'Read-only: never edits files.',
    humanVerification: 'A person decides whether gaps block the change and writes or requests the missing tests.',
    definition: `---
name: test-coverage-validator
description: Checks that changed code is covered by meaningful tests. Use before /done.
tools: Read, Grep, Glob, Bash
---

Run \`npm test\`. List the files changed on this branch (\`git diff dev...HEAD --name-only\`). Read-only: never edit files.

For each changed file under lib/ or hooks/, confirm a \`*.test.ts\` covers its new behaviour, including edge cases. Flag tests that would pass without the new code (TDD skipped). Report gaps as a short list.`,
  }),
  agent('pr-writer.md', {
    name: 'PR Writer',
    core: true,
    description: 'Drafts a pull request title and description from the branch diff and the implementation plan.',
    responsibilities: [
      'Read branch commits, diff stat, and plan',
      'Draft a title under 70 characters',
      'Write Summary, Changes, Changelog, and Test plan',
      'Mention any new decision entry',
    ],
    inputs: ['git log dev..HEAD', 'git diff dev...HEAD --stat', 'docs/IMPLEMENTATION_PLAN.md'],
    tools: 'Read, Grep, Glob, Bash',
    outputs: 'Text only: a reviewable PR draft; it does not create the PR.',
    restrictions: 'Output text only; does not push or open the PR.',
    humanVerification: 'A person reviews and edits the draft and confirms before publishing.',
    definition: `---
name: pr-writer
description: Drafts a pull request title and description from the branch diff and the implementation plan.
tools: Read, Grep, Glob, Bash
---

Read \`git log dev..HEAD\` and \`git diff dev...HEAD --stat\`, plus docs/IMPLEMENTATION_PLAN.md.

Write: a title under 70 characters; a Summary (what and why, 2-4 bullets); a Changes list; a Changelog (1-3 user-facing lines); a Test plan checklist (lint, build, tests, pages checked by hand). Mention any new DECISIONS.md entry. Output text only; do not create the PR.`,
  }),
  agent('code-reviewer.md', {
    name: 'Code Reviewer',
    core: true,
    description: 'Reviews the current branch diff for bugs, broken architecture rules, and missing tests before a PR.',
    responsibilities: [
      'Find bugs and unhandled edge cases',
      'Check data is read with usePlannerData() and changed only in the store',
      'Confirm new behaviour has a test',
      'Check every function has a plain-language comment',
    ],
    inputs: ['git diff dev...HEAD', 'CLAUDE.md and ARCHITECTURE.md rules'],
    tools: 'Read, Grep, Glob, Bash',
    outputs: 'Findings by severity with file:line, or "no issues".',
    restrictions: 'Read-only: never edits files. Runs for Standard and Project scopes.',
    humanVerification: 'A person triages each finding and decides what must change before merge.',
    definition: `---
name: code-reviewer
description: Reviews the current branch diff for bugs, broken architecture rules and missing tests. Use before opening a PR.
tools: Read, Grep, Glob, Bash
---

Review \`git diff dev...HEAD\`. Read-only: never edit files.

Check:

1. Bugs and unhandled edge cases.
2. Architecture rules in CLAUDE.md and ARCHITECTURE.md (data is read with usePlannerData() and changed only in the store).
3. New behaviour has a test.
4. Every function has a plain-language comment.

Report findings by severity with file:line. Say "no issues" if clean.`,
  }),
  agent('docs-updater.md', {
    name: 'Documentation Updater',
    core: true,
    description: 'Keeps README, ARCHITECTURE and docs in step with code after a change.',
    responsibilities: [
      'Compare branch diff with docs',
      'Update only stale or missing parts',
      'Tick plan boxes only in the current branch’s phase',
      'Never edit past DECISIONS entries or AGENTS.md',
    ],
    inputs: ['Branch diff', 'README.md, ARCHITECTURE.md, docs/', 'Current branch name'],
    tools: 'Read, Grep, Glob, Edit, Write',
    outputs: 'Targeted documentation edits committed with the work.',
    restrictions: 'Cannot tick boxes in other phases; must never edit or delete past decisions or edit AGENTS.md.',
    humanVerification: 'A person reviews doc edits in the pull request before merge.',
    definition: `---
name: docs-updater
description: Keeps README.md, ARCHITECTURE.md and docs/ in step with the code after a change.
tools: Read, Grep, Glob, Edit, Write
---

Compare the branch diff with README.md, ARCHITECTURE.md and docs/. Update only what is now wrong or missing: URL table, component tree, import cheat sheet, "I want to change..." table, plan checkboxes. Tick boxes only in the phase whose \`Branch:\` line matches the current branch, and only for work the diff actually finished. Never tick boxes in other phases.

Never edit or delete past entries in docs/DECISIONS.md, and never edit AGENTS.md. Keep the plain-language style of the existing docs.`,
  }),
  agent('security-auditor.md', {
    name: 'Security Auditor',
    core: false,
    description: 'Optional specialist for OWASP-style problems and leaked secrets.',
    responsibilities: [
      'Check changed files for secrets in code or history',
      'Check XSS and unescaped user text',
      'Check unsafe localStorage parsing',
      'Check npm audit and form validation',
    ],
    inputs: ['Changed files and repository history'],
    tools: 'Read, Grep, Glob, Bash',
    outputs: 'Issues with file:line, severity, and a fix.',
    restrictions: 'Read-only: never edits files. Optional specialist.',
    humanVerification: 'A person validates the finding and applies and tests the fix.',
    definition: `---
name: security-auditor
description: Optional specialist. Checks the code for OWASP-style problems and leaked secrets.
tools: Read, Grep, Glob, Bash
---

Read-only. Check the changed files for: secrets or keys in code or git history, XSS (dangerouslySetInnerHTML, unescaped user text), unsafe handling of localStorage data (parse errors, untrusted JSON on backup import), insecure dependencies (\`npm audit\`), and missing input validation on forms.

Report each issue with file:line, severity and a fix.`,
  }),
  agent('refactoring-specialist.md', {
    name: 'Refactoring Specialist',
    core: false,
    description: 'Optional specialist that flags code smells and proposes small safe refactors.',
    responsibilities: [
      'Find long components and duplicated logic',
      'Find components changing data outside the store',
      'Find files doing more than one job',
      'Propose small refactors that keep tests green',
    ],
    inputs: ['Current codebase and component structure'],
    tools: 'Read, Grep, Glob, Bash',
    outputs: 'Small, safe refactor proposals.',
    restrictions: 'Read-only: does not edit files. Optional specialist.',
    humanVerification: 'A person chooses which refactors are worth the risk and verifies the tests stay green.',
    definition: `---
name: refactoring-specialist
description: Optional specialist. Flags code smells and SOLID problems and proposes small safe refactors.
tools: Read, Grep, Glob, Bash
---

Read-only. Look for long components, duplicated logic, components that change data outside the store, and files doing more than one job. Propose small refactors, each safe to do while tests stay green. Do not edit files.`,
  }),
  agent('acceptance-criteria-validator.md', {
    name: 'Acceptance Criteria Validator',
    core: false,
    description: 'Optional specialist that confirms work meets the plan and client needs with file or URL evidence.',
    responsibilities: [
      'Check each checked plan item and client need against code or a page',
      'Report met, partly, or not met with evidence',
      'Flag checked items with no evidence',
    ],
    inputs: ['docs/IMPLEMENTATION_PLAN.md', 'docs/DISCOVERY.md', 'Code and pages'],
    tools: 'Read, Grep, Glob, Bash',
    outputs: 'A requirement-to-evidence table.',
    restrictions: 'Read-only: never edits files. Optional specialist.',
    humanVerification: 'A person resolves unsupported checked items and decides whether the phase is complete.',
    definition: `---
name: acceptance-criteria-validator
description: Optional specialist. Confirms the work meets the plan and the client needs in docs/.
tools: Read, Grep, Glob, Bash
---

Read docs/IMPLEMENTATION_PLAN.md and docs/DISCOVERY.md. For each checked item and each client need, find the code or page that meets it. Read-only.

Report a table: requirement, met / partly / not met, evidence (file or URL). Flag checked plan items with no evidence.`,
  }),
]
