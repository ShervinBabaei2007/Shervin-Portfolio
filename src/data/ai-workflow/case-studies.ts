import type { CorrectionCase } from './types'

const tudoRepo = 'https://github.com/Tinabcit/IDSP-3380-Group-6'
const tudoHead = '4e52a1badce4c7b29529c66d5f9bd7bfa812f850'
const tracebackRepo = 'https://github.com/ShervinBabaei2007/Traceback'
const tracebackHead = 'daab59d0387d580bcb9c19bcd0915c229871c952'

/** Documented cases where AI-assisted work needed investigation, correction, or rejection. */
export const correctionCases: CorrectionCase[] = [
  {
    id: 'agent-loop',
    title: 'A local agent stayed busy without making progress',
    project: 'Traceback',
    summary:
      'A local coding agent spent hours reviewing benchmark data and rebuilding its context, but the repository did not move forward. I checked the real artifacts, narrowed the task, and moved the remaining work to a different model.',
    problem:
      'Traceback v1.2.0 still needed release work across the backend, frontend, VS Code extension, and benchmark suite.',
    aiAttempt:
      'A local coding agent spent several hours reviewing benchmark data, reopening decisions that were already settled, and rebuilding its own context. It produced long status updates and looked busy.',
    whatWasWrong:
      'Little of that work reached the repository. The same investigation repeated, and the release tasks did not move forward.',
    howFound:
      'I checked the Git history and working tree first, then the implementation plan, benchmark artifacts, and running processes. The status messages did not match the actual progress.',
    decision:
      'I stopped waiting and changed the workflow. I cut unnecessary investigation, tightened the instructions, preserved the completed work, and set clear next steps. I then moved the remaining tasks to DeepSeek V4.1 Flash and used the existing plans and progress notes as context.',
    outcome:
      'The new session continued the release work without starting over. The handoff worked because the requirements, decisions, and remaining tasks were stored in files, not only in chat history.',
    verification:
      'The progress log and the writeup “Engineering with AI: Beyond Code Generation” record the sequence. The v1.2.0 release followed with its tests and benchmark reports.',
    evidence: [
      { label: 'Writeup', href: '/writeups/engineering-with-ai-beyond-code-generation' },
      { label: 'DEVELOPMENT_PROGRESS.md', href: `${tracebackRepo}/blob/${tracebackHead}/DEVELOPMENT_PROGRESS.md` },
      { label: 'Traceback v1.2.0 release', href: `${tracebackRepo}/releases/tag/v1.2.0` },
    ],
    competencies: ['Human supervision', 'Evidence-based progress checks', 'Context handoff'],
  },
  {
    id: 'audit-gaps',
    title: 'A plan marked complete still had three gaps',
    project: 'Traceback',
    summary:
      'I checked every item marked complete against the code, tests, CI, documentation, and build output. Three gaps remained, and each one needed a real fix before release.',
    problem:
      'The implementation plan listed the release work as complete. I needed evidence from the repository, not a status claim.',
    aiAttempt:
      'During AI-assisted development, planned requirements were marked as implemented, and I treated the plan as the record of progress.',
    whatWasWrong:
      'Three items were not finished: illustrative code examples were not connected end to end, the GitHub Pages deployment steps were missing, and CI had no Python formatting check.',
    howFound:
      'I compared every plan requirement and Definition of Done item with the source code, tests, CI configuration, documentation, builds, and benchmark artifacts.',
    decision:
      'I treated each gap as open work and fixed it with code, tests, or verified configuration. I also kept local checks separate from CI checks, so a later Node 22 failure had to be reproduced before the fix counted.',
    outcome:
      'The gaps were fixed in commits 7a2d48c, 3dccf35, 502aead, bc3eaaa, e634ec6, and 3905bbd. The Node 22 failure was fixed in 9cf7582 by quoting the glob pattern so Node 22 and Node 26 both accepted it.',
    verification:
      'The audit report keeps the evidence table and the list of fixed gaps. The release tests and builds ran in CI.',
    evidence: [
      { label: 'Audit report', href: `${tracebackRepo}/blob/${tracebackHead}/implementationStructure/AUDIT_REPORT.md` },
      { label: 'Commit 9cf7582', href: `${tracebackRepo}/commit/9cf7582` },
    ],
    competencies: ['Requirement checks', 'CI debugging', 'Release readiness'],
  },
  {
    id: 'markup-bug',
    title: 'Frontend tests caught an invalid HTML nesting bug',
    project: 'Traceback',
    summary:
      'The test suite caught a <div> inside a <p> before release. The repository does not record which tool introduced it, so this case shows verification in practice and does not claim that AI caused the bug.',
    problem: 'The Traceback React frontend renders each analysis section as readable paragraphs and blocks.',
    aiAttempt:
      'The frontend was built with AI assistance under my review. The project progress log records the bug but does not identify who or what introduced it.',
    whatWasWrong:
      'A <div> sat inside a <p>, which is invalid HTML and can cause hydration mismatches. The mistake was easy to miss in a large diff.',
    howFound: 'The frontend Vitest and React Testing Library suite reported the nesting error during verification.',
    decision:
      'I corrected the component structure so paragraphs contain only inline content, and kept the test suite as a required release check.',
    outcome:
      'The bug was fixed and the frontend tests pass. The progress log records the finding under the frontend test work.',
    verification:
      'The finding is documented in DEVELOPMENT_PROGRESS.md, and the frontend test suite covers the result.',
    evidence: [
      { label: 'DEVELOPMENT_PROGRESS.md', href: `${tracebackRepo}/blob/${tracebackHead}/DEVELOPMENT_PROGRESS.md` },
      { label: 'Frontend tests', href: `${tracebackRepo}/tree/${tracebackHead}/frontend/src` },
    ],
    competencies: ['Automated verification', 'Correcting generated code', 'Accessible markup'],
  },
  {
    id: 'node22-ci',
    title: 'Local Node 26 hid a Node 22 CI failure',
    project: 'Traceback',
    summary:
      'The extension tests passed on my machine with Node 26 but failed in CI on Node 22. I reproduced the failure in a container and changed the test command to work on both versions.',
    problem: 'The extension test job had to run on the Node version declared by the project.',
    aiAttempt: 'The extension test command passed locally on Node 26, so nothing showed the failure before the push.',
    whatWasWrong:
      'Node 22 rejects a bare directory argument to node --test, while Node 26 accepts it. The local environment hid the CI problem.',
    howFound:
      'The first CI run on the pushed commit failed in the Extension job. I then reproduced the same failure in a Node 22 container.',
    decision:
      'I replaced the bare directory with a quoted glob that Node expands itself, declared engines.node >= 22, and verified the fix on both Node 22 and Node 26.',
    outcome:
      'Commit 9cf7582 fixed the issue. All 55 extension tests pass on Node 22 and Node 26, and CI is green again.',
    verification: 'The audit report records the container reproduction and the check on both Node versions.',
    evidence: [
      { label: 'Audit report', href: `${tracebackRepo}/blob/${tracebackHead}/implementationStructure/AUDIT_REPORT.md` },
      { label: 'Commit 9cf7582', href: `${tracebackRepo}/commit/9cf7582` },
    ],
    competencies: ['Environment verification', 'CI operations', 'Root-cause analysis'],
  },
  {
    id: 'tudo-theme',
    title: 'Unit tests passed while clients saw theme switching',
    project: 'Tu-Do',
    summary:
      'Chamber staff saw the app switch between light and dark mode at random. Two features saved the same setting under different keys. Client testing found the problem that the AI-assisted workflow, code review, and unit tests missed. The repository does not show that AI wrote the faulty code.',
    problem:
      'Tu-Do was built with the team’s AI-assisted workflow, test-first development, and code review, then tested with the client.',
    aiAttempt:
      'The review agents and test suite did not catch how two features interacted. The Settings page and the theme menu each worked alone, but each saved the choice under a different localStorage key: theme and chamber-theme.',
    whatWasWrong:
      'The last code to run won. Changing the theme from Settings could undo the theme menu choice, and a reload could switch the theme again.',
    howFound: 'In client testing, Chamber staff reported that the app changed between light and dark mode at random.',
    decision:
      'I moved every read and write into one module with one storage key, carried over the old saved value once, made Default follow the computer, and added unit tests for choosing the saved theme.',
    outcome:
      'PR #61 fixed the issue along with the other six client-reported items. lib/theme.test.ts now covers the theme selection logic.',
    verification: 'The pull request and test file are public, and the theme writeup explains the failing sequence.',
    evidence: [
      { label: 'PR #61', href: `${tudoRepo}/pull/61` },
      { label: 'lib/theme.test.ts', href: `${tudoRepo}/blob/${tudoHead}/tri-cities-chamber/lib/theme.test.ts` },
      { label: 'Writeup', href: '/writeups/tu-do-theme-switching-at-random' },
    ],
    competencies: ['User testing', 'Root-cause analysis', 'Reviewing AI-assisted design'],
  },
]
