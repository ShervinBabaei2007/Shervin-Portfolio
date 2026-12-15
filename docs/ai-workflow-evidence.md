# AI Workflow — Repository Research and Evidence Inventory

Research date: 2026-12-15. This file is a research record, not public site content. The public page uses reviewed excerpts from the same files, stored in `src/data/ai-workflow/`.

## Repositories enumerated

All 29 public repositories returned by `gh repo list ShervinBabaei2007 --visibility public --limit 100`:

| Repository                                  | Kind | Used as evidence? | Notes                                                                     |
| ------------------------------------------- | ---- | ----------------- | ------------------------------------------------------------------------- |
| Shervin-Portfolio                           | Own  | Yes               | Current portfolio: context file, route table, prerender pipeline          |
| Traceback                                   | Own  | Yes               | Flagship: requirements audit, benchmarks, AI limits, v1.3 plan            |
| Network-Growth-Assistance                   | Own  | Yes               | Implementation tracking states, security and grounding rules              |
| SignalDesk                                  | Own  | Yes               | Deterministic pipeline with optional LLM and embeddings fallback          |
| Tu-Do (fork) / `Tinabcit/IDSP-3380-Group-6` | Team | Yes               | Four skills, eight agents, permissions, decisions log, PR #4              |
| Ollama                                      | Own  | Yes               | Local Ollama experiments (llama3.2, nomic-embed-text, ChromaDB)           |
| Discord-ai-bridge                           | Own  | Supporting        | Local LM Studio bot (Qwen/Qwen3.5-9b); async fix                          |
| SkillMatch                                  | Own  | Supporting        | Atomic attend fix and race-condition writeup                              |
| ThinkBoard                                  | Own  | Supporting        | Rate limiter and lab demo                                                 |
| linklocker                                  | Own  | Supporting        | Rate limiter, proxy settings                                              |
| Job-Application-Tracker                     | Own  | No AI evidence    | SQLite CLI                                                                |
| CPU-Scheduler-Simulator                     | Own  | No AI evidence    | C++ coursework                                                            |
| shervin-portfolio-webadmin                  | Own  | Historical only   | Early HTML portfolio                                                      |
| ShervinBabaei-Portfolio                     | Own  | Historical only   | First portfolio site                                                      |
| comp1350-lab9-site                          | Own  | No                | CDN lab                                                                   |
| Flask_Learning                              | Own  | No                | Flask CRUD practice                                                       |
| warriors-path                               | Own  | No                | Terminal game                                                             |
| Jinterest                                   | Own  | No                | Mood board                                                                |
| mkdocs-project-2026                         | Own  | No                | UX case study                                                             |
| Jicnic                                      | Own  | No                | Availability poll                                                         |
| Tiny-Reddit                                 | Own  | No                | Reddit prototype                                                          |
| Tiny-Wiki                                   | Own  | No                | Wiki prototype                                                            |
| MoodJorts                                   | Own  | No                | SPA practice                                                              |
| News-Magazine                               | Own  | No                | Static news site                                                          |
| mkdoc-UserDoc                               | Own  | No                | MkDocs user guide                                                         |
| agile-git-practice                          | Fork | No                | Class exercise                                                            |
| crawlee                                     | Fork | No                | Upstream docs are not Shervin's work; PR #4163 is a separate contribution |
| ShervinBabaei2007                           | Own  | No                | Profile README                                                            |
| tic-tac-toe-minimax-ai                      | Own  | No                | Minimax practice                                                          |

## Evidence inventory

Every item below cites the original file, commit SHA, and GitHub link.

### Tu-Do — team workflow (repository: `Tinabcit/IDSP-3380-Group-6`)

Commit researched: `4e52a1badce4c7b29529c66d5f9bd7bfa812f850` (default branch HEAD at research time). Pull request #4 is authored by `ShervinBabaei2007` and merged 2026-10-14.

| Item                        | Path                                                                              | What it demonstrates                                                                                                                            | Attribution / limitations                                                                                    |
| --------------------------- | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Workflow rules              | `tri-cities-chamber/CLAUDE.md` @ `4e52a1b`                                        | TDD loop, branch rules, docs-before-work, append-only decisions, no edits to `AGENTS.md`, ask before dependencies/config changes                | Added in PR #4 by Shervin. `AGENTS.md` is Next.js-generated and excluded from personal attribution.          |
| Tool permissions            | `tri-cities-chamber/.claude/settings.json` @ `4e52a1b`                            | Allow-list for lint/build/test/git reads; deny force pushes and pushes to `dev`/`main`; deny reading `.env` and `.pem` files                    | Added in PR #4. Configuration only, not a security guarantee.                                                |
| Four skills                 | `tri-cities-chamber/.claude/skills/{sync,phase,done,landed}/SKILL.md` @ `4e52a1b` | Preflight, phase planning with branch ownership and TDD, validation gate with scope detection and approval before push, post-merge verification | Added in PR #4. `DECISIONS.md` records the `/plan` -> `/phase` rename and why scope became branch-based.     |
| Eight agents                | `tri-cities-chamber/.claude/agents/*.md` @ `4e52a1b`                              | Five core agents and three optional specialists; read-only review agents and one docs editor                                                    | Added in PR #4. Configured capabilities, not proof of every agent's execution.                               |
| Append-only decisions       | `tri-cities-chamber/docs/DECISIONS.md` @ `4e52a1b`                                | Historical decisions preserved; first five entries reconstructed 2026-10-07 with inferred alternatives noted                                    | The file itself states the reconstructed entries' alternatives were inferred, not recorded at the time.      |
| Branch-owned plan           | `tri-cities-chamber/docs/IMPLEMENTATION_PLAN.md` @ `4e52a1b`                      | `Branch:` lines per phase; `/done` ticks only the matching branch's phase                                                                       | Plan includes team work; individual contributions attributed through PR #4 and the PR list in `projects.ts`. |
| PR template                 | `.github/pull_request_template.md` @ `4e52a1b`                                    | Summary, changelog, checks including docs, decision entry, no secrets                                                                           | Added in PR #4.                                                                                              |
| Historical 46-test baseline | PR #4 files (`*.test.ts`, `vitest.config.mts`) @ `4e52a1b`                        | First Vitest tests as a baseline for test-first work                                                                                            | Historical baseline (October 2026), not current test count.                                                  |

Commits for later review: PR #41 and PR #61 in the same repository. Commit `19e16be` (payment-to-task mirroring) is referenced in the existing case study.

### Traceback — requirements, supervision, evaluation

Commit researched: `daab59d0387d580bcb9c19bcd0915c229871c952` (HEAD at research time, 2026-12-14). Latest release: `v1.2.0` (2026-12-15).

| Item                 | Path                                                                                   | What it demonstrates                                                                                                                                                                           | Attribution / limitations                                                                                                                                                   |
| -------------------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Requirement audit    | `implementationStructure/AUDIT_REPORT.md` @ `daab59d`                                  | Requirement-by-requirement check against source, tests, CI, docs, builds, benchmarks; three gaps found and fixed; local vs CI verification separated                                           | Audit at `feedb68`; commits `7a2d48c`, `3dccf35`, `502aead`, `bc3eaaa`, `e634ec6`, `3905bbd`, `9cf7582`. Does not claim AI caused the gaps.                                 |
| v1.3.0 plan          | `implementationStructure/IMPLEMENTATION_V1.3.0.md.md` @ `daab59d`                      | Provider abstraction, local/cloud providers, offline mode, onboarding, credential handling, remote backend security, acceptance criteria                                                       | Status line still says "Not started"; items remain unchecked. HEAD `daab59d` adds provider configuration and remote security code, so v1.3.0 is in progress and unreleased. |
| Security model       | `SECURITY.md` @ `daab59d`                                                              | Localhost-only default, no telemetry, prompt-injection hardening, Pydantic validation, deterministic baseline fallback, AI output never executed, webview textContent + strict CSP, input caps | Describes design intent and tests; not a guarantee against all attacks.                                                                                                     |
| Benchmark method     | `benchmarks/README.md` @ `daab59d`                                                     | 186 cases, sources and licences, ground truth independent of parser, holdout split, per-case CSV, machine-specific snapshots                                                                   | Smaller than the earlier ~500-case target and says why. Unsupported formats are included.                                                                                   |
| Deterministic result | `benchmarks/results/benchmarks-20261215-012120.md` @ commit `4983198`                  | 186 cases: 174/186 detection, 135/137 exception type, 131/134 categorization, 6/6 duplicate groups, 4 collisions, 33/33 unsupported graceful, 34/35 holdout pass, 0.06 ms median               | Linux x86_64 machine snapshot, no live AI claimed in that run.                                                                                                              |
| Live AI result       | `benchmarks/results/ai-benchmark-20261215-023401.md` @ `daab59d`                       | 40 cases, 40/40 schema-valid, 38/40 heuristics, median ~15.8 s, clean offline fallback, model-based rubric 4.49/5 with 1 judge error                                                           | Same model was generator and judge (self-preference bias); automated heuristics are not correctness; not human evaluation; hardware-specific latency.                       |
| Progress and handoff | `DEVELOPMENT_PROGRESS.md`, `INTERVIEW_GUIDE.md`, `PORTFOLIO_CASE_STUDY.md` @ `daab59d` | Documented agent loop, evidence-based inspection, narrowed task, handoff to DeepSeek V4.1 Flash, pre-existing `<div>`-in-`<p>` bug caught by tests, Node 22 CI failure masked locally          | These are the author's own progress notes; the agent-loop event is documented there and in the portfolio writeup.                                                           |
| Tests                | `backend/tests`, `frontend/src`, `extension/test` @ tag `v1.2.0`                       | 76 backend + 49 frontend + 55 extension = 180 automated tests at v1.2.0                                                                                                                        | Current HEAD may differ; the site labels 180 as the v1.2.0 release snapshot.                                                                                                |

### Network Growth Assistant — persistent context and release states

Commit researched: `f6f08cba6547008e8a4f5ede2f54209b079bef1f` (2026-12-08).

| Item                     | Path                                                                                         | What it demonstrates                                                                                                                    | Attribution / limitations                                                                                                                                                  |
| ------------------------ | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Implementation checklist | `docs/IMPLEMENTATION-CHECKLIST.md` @ `f6f08cb`                                               | Separate states: implemented / verified / release-ready; baseline table; evidence per item; blockers and "not done" list; commits table | The underlying improvement plan is private and not quoted or invented. Last updated 2026-10-18 in the file; verified counts in `src/data/facts.ts` are later (2026-12-04). |
| Security policy          | `SECURITY.md` @ `f6f08cb`                                                                    | Threat scope: auth, RLS, SSRF, XSS, cron auth, secrets, upload handling                                                                 | Policy text, not proof of absence of bugs.                                                                                                                                 |
| Generated Next.js rules  | `AGENTS.md` @ `f6f08cb`                                                                      | Generated Next.js agent block                                                                                                           | Not presented as original context engineering.                                                                                                                             |
| Deterministic-first AI   | `README.md`, `src/lib/follow-ups/templates.ts`, `src/lib/discovery/grounding.ts` @ `f6f08cb` | Templates where possible; grounded AI text with banned-claim rules and name checks; scores computed by rules                            | Code exists in repository; documented limitations in the writeup (`stopping-an-ai-from-inventing-facts`).                                                                  |

### SignalDesk — AI as a component

Commit researched: `0437a86aaf92582fb537fc9ed7beefc732fe7289` (2026-12-08).

| Item                | Path                                    | What it demonstrates                                                                                                             | Attribution / limitations                                            |
| ------------------- | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| README architecture | `README.md` @ `0437a86`                 | Works offline with no keys; LLM and embeddings are optional and fall back cleanly; clustering uses wording plus optional meaning | Embeddings are vectors, not an LLM; claim matching is wording-based. |
| Briefs writer       | `backend/app/briefs.py` @ `0437a86`     | Two writers produce the same shape: optional language model and deterministic extractive fallback                                | Model optional; fallback is the default offline path.                |
| Embeddings          | `backend/app/embeddings.py` @ `0437a86` | Optional OpenAI-compatible embeddings; lexical clustering without it                                                             | No paid API needed; only shared articles are embedded.               |

### Portfolio — repository-specific context engineering

Commit researched: `627670a4e37f5cd394f69818c7fdbf89e83b75aa` (current HEAD before this upgrade).

| Item               | Path                                                                           | What it demonstrates                                                                   | Attribution / limitations                                |
| ------------------ | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Project context    | `CLAUDE.md` @ `627670a`                                                        | Architecture, commands, prerender pipeline, conventions and gotchas                    | Maintained for this repository; covered in the explorer. |
| Shared route table | `src/routes.ts` @ `627670a`                                                    | One route table for browser router, static handler, prerender, and modulepreload paths | Lazy page routes with `handle.source`.                   |
| Prerender script   | `scripts/prerender.mjs` @ `627670a`                                            | Static HTML per route, head tags, sitemap, robots, deferred entry script               | No runtime GitHub request for evidence.                  |
| Build/test scripts | `package.json`, `tests/*.spec.ts`, `scripts/check-bundle-size.mjs` @ `627670a` | Build pipeline, Playwright + axe tests, 135 KB gzip entry budget                       | Budget preserved after this upgrade (checked Phase 7).   |

### Supporting repositories

| Repo              | Commit                              | Evidence                                                                                                           | Attribution / limits                                          |
| ----------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------- |
| Ollama            | latest public HEAD at research time | `README.md`: Grocery List Categorizer and PDF RAG with Ollama, LangChain, ChromaDB, `llama3.2`, `nomic-embed-text` | Learning experiments; no benchmark claims.                    |
| Discord-ai-bridge | `e294d17`                           | `readme.md`: local `Qwen/Qwen3.5-9b` via LM Studio; `asyncio.to_thread()` for non-blocking calls; env token        | Small single-server bot; limitations documented in writeup.   |
| SkillMatch        | `109983a`                           | `README.md` and commit `109983a`: atomic attend update and in-memory MongoDB concurrency test                      | Fix made later in Shervin's fork; team repo remains separate. |

## Files not accessible or not used

- No private repositories were accessed.
- Crawlee fork content is upstream and not attributed to Shervin; only the separately verified PR #4163 is mentioned on existing pages.
- The private improvement plan referenced by Network Growth Assistant is not public; its contents are not described.
- Tu-Do's original PR #4 evolution after merge was not needed; current default branch files are linked at commit `4e52a1b`.

## Sensitive information review

Reviewed excerpts contain no secrets, tokens, personal data of third parties, private paths, or client-confidential details. Tu-Do sample documents use made-up partners and amounts. Email addresses are limited to the public portfolio contact address where needed; no personal addresses from other contributors are included.
