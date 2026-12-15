/**
 * Claims that appear in more than one place on the site. Change them here.
 * Each one must stay checkable against a repo, a commit history, or a transcript.
 */
export const facts = {
  gpa: '88%',
  hackathon: { name: 'Hack the Break 2026', placement: 'Top 6 of 36', teams: 36 },
  /** Network Growth Assistant, my solo project: `vitest run` and the pgTAP plans in supabase/tests (2026-12-04). */
  tests: { unit: 1564, database: 305 },
  /** Network Growth Assistant: the repository's commit count, every one mine (git log, 2026-12-08). */
  networkGrowth: { commits: 265 },
  /** SignalDesk, solo: the latest GitHub Actions run (Dec 8, 2026, run 48156983734) and the repository's commit count. */
  signaldesk: { backendTests: 233, frontendTests: 99, commits: 68 },
  /** SkillMatch team repo (checked against the GitHub API, 2026-05-22 snapshot): my commits and merged PRs out of the team's. */
  skillmatch: { myCommits: 105, teamCommits: '199', myMergedPrs: 28, teamMergedPrs: 64, teamSize: 3 },
  /** Tu-Do team repo (GitHub search for merged PRs, checked 2026-12-04): mine out of the team's. Client fixes: PR #61. */
  tudo: { myMergedPrs: 35, teamMergedPrs: 74, teamSize: 6, clientIssues: 7 },
  /** Traceback v1.2.0: 76 backend, 49 frontend and 55 extension tests; committed 186-case and 40-case benchmark reports. */
  traceback: { tests: 180, backendTests: 76, frontendTests: 49, extensionTests: 55, benchmarkCases: 186, aiCases: 40 },
} as const

// Ready-made phrases built from the facts above, so every page words them the same way.
export const hackathonLine = `${facts.hackathon.placement} teams at ${facts.hackathon.name}`
export const mergedPrsLine = `${facts.skillmatch.myMergedPrs} of ${facts.skillmatch.teamMergedPrs} merged PRs`
export const unitTestsLine = `${facts.tests.unit.toLocaleString('en-CA')} unit tests`
export const commitsLine = `${facts.skillmatch.myCommits} of ${facts.skillmatch.teamCommits} commits`
export const tudoPrsLine = `${facts.tudo.myMergedPrs} of the team’s ${facts.tudo.teamMergedPrs} merged pull requests`
export const signaldeskTestsLine = `${facts.signaldesk.backendTests} backend and ${facts.signaldesk.frontendTests} frontend tests`
export const signaldeskTotalTests = facts.signaldesk.backendTests + facts.signaldesk.frontendTests
export const tracebackTestsLine = `${facts.traceback.tests} automated tests`
