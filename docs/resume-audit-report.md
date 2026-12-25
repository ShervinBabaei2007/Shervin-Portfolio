# Resume Audit and Rewrite Report — Shervin Babaei

**Audit date:** 25 December 2026  
**Scope:** Three entry-level/new-grad software resumes for the Canadian market — Full-Stack Developer, Backend Developer, and Frontend Developer — plus the earlier single-resume baseline and the pre-audit repository versions.  
**Source of truth:** `src/data/resume.ts` rendered through the existing `/resume` page and `scripts/resume-pdf.mjs`.  
**Working files:** `docs/resume-deliverables/` (final PDFs and editable DOCX), `docs/resume-originals/` (untouched originals and pre-audit exports), `docs/resume-market-research.md` and `docs/resume-job-postings.csv` (job-market research).

## Executive Summary

All three role-specific resumes were audited, rewritten from the repository's verified content module, regenerated as one-page US Letter PDFs, and exported as editable DOCX files. The original 88% resume and the pre-audit 91% repository variants remain archived unchanged.

The rewrite improves the resumes from an estimated **67/100** for the original 88% resume and **74–75/100** for the pre-audit variants to **88–89/100** for the final versions on a 100-point rubric. The revised scores are deliberately capped below 95 because several material gaps remain: no paid software internship, no independently audited ATS result, no production adoption metrics for the client project, and unclaimed market technologies such as Java/Spring, C#/.NET, PHP/WordPress, Vue/Angular, and AWS/Kubernetes.

The main improvements are:

- Clear, role-specific positioning in each summary, including “seeking new-grad roles, graduating May 2027.”
- Honest separation of the **BCIT industry client project**, **solo projects**, **team project**, and **merged open-source contribution**. The Tu-Do role is now “Developer, BCIT industry client project,” not “Development Lead.”
- Verified outcomes kept and foregrounded: 91% academic average, Hack the Break 2026 top 6 of 36 teams, Traceback v1.2.0 on the VS Code Marketplace, 93.5% (174/186) detection accuracy with 0 false positives, 35 of 75 merged team pull requests, all 7 client-reported issues, and a merged Crawlee pull request.
- Fragile/raw activity counts removed from the resume bullets: 180 tests, 233 backend tests, 99 frontend tests, 305 SQL tests, 76 backend tests, 1,564 unit tests, 49 frontend tests, and 55 extension tests. These totals are real project data, but they are poor resume signals and invite unnecessary interrogation.
- Visible phone, email, portfolio, GitHub, LinkedIn, project links, work authorization, and standard section headings make the PDFs easier for both humans and parsers to read.
- All three final PDFs pass the repository's structural validation suite: **855 checks passed** across the three PDFs and the default copy.

External research reviewed **106 recent Canadian postings (102 unique URLs)**: 28 full-stack, 26 backend, 22 frontend, and 30 new-grad/intern postings, retrieved on 25 December 2026 from Workopolis. The Full-Stack/Backend/Frontend samples are role-family samples and include some unleveled/intermediate titles; the new-grad/intern sample is explicitly early-career. See `docs/resume-market-research.md` for methodology, limitations, posting lists, and frequencies.

**Recommended use:** Send the Full-Stack Developer resume by default for generalist new-grad and junior software roles; send the Backend Developer version when the posting emphasizes Python/FastAPI/Node, APIs, SQL/PostgreSQL, databases, testing, or reliability; send the Frontend Developer version when the posting emphasizes React/Next.js, TypeScript, Tailwind, accessibility, or frontend testing.

## Before/After Comparison

### Baselines used

| Baseline                      | File                                                | Description                                                                                                                                              |
| ----------------------------- | --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Original 88% resume           | `docs/Shervin-Babaei-Resume-Original.pdf`           | Earlier single full-stack resume with 88% average; also copied untouched to `docs/resume-originals/Shervin-Babaei-Resume-Original.pdf`                   |
| Pre-audit repository versions | `docs/resume-originals/*.pre-audit.pdf`             | The 91% three-variant PDFs regenerated from the repository state before this rewrite; text exports and `resume.pre-audit.ts` are archived alongside them |
| Final revised versions        | `public/*.pdf` and `docs/resume-deliverables/*.pdf` | Rewritten 91% variants with role-specific content, DOCX copies, and updated validation                                                                   |

The original file is the 88% baseline that existed at `docs/Shervin-Babaei-Resume-Original.pdf`; the pre-audit repository variants are the 91% baseline. Both are shown so the improvement is not attributed to the wrong “before” file.

### Total scores (100-point rubric)

| Resume version                 | Before | After | Change |
| ------------------------------ | -----: | ----: | -----: |
| Original 88% Full-Stack resume |     67 |    89 |    +22 |
| Pre-audit Full-Stack 91%       |     75 |    89 |    +14 |
| Pre-audit Backend 91%          |     75 |    89 |    +14 |
| Pre-audit Frontend 91%         |     74 |    88 |    +14 |

### Rubric detail

| Criterion (weight)              | Original 88% | Pre-audit FS | Pre-audit BE | Pre-audit FE | Final FS | Final BE | Final FE |
| ------------------------------- | -----------: | -----------: | -----------: | -----------: | -------: | -------: | -------: |
| ATS parseability (10)           |            5 |            7 |            7 |            7 |        9 |        9 |        9 |
| Keyword coverage (15)           |           10 |           11 |           11 |           10 |       12 |       12 |       11 |
| Credibility / truthfulness (15) |           10 |           11 |           11 |           11 |       14 |       14 |       14 |
| Readability / clarity (10)      |            8 |            8 |            8 |            8 |        9 |        9 |        9 |
| Accomplishments / impact (10)   |            8 |            7 |            7 |            7 |        8 |        8 |        8 |
| Experience presentation (10)    |            6 |            8 |            8 |            8 |        9 |        9 |        9 |
| Engineering depth (10)          |            8 |            8 |            8 |            8 |        9 |        9 |        9 |
| Positioning / targeting (5)     |            2 |            4 |            4 |            4 |        5 |        5 |        5 |
| Differentiation (5)             |            3 |            4 |            4 |            4 |        4 |        4 |        4 |
| Design / hierarchy (5)          |            4 |            4 |            4 |            4 |        5 |        5 |        5 |
| Interview defensibility (5)     |            3 |            3 |            3 |            3 |        5 |        5 |        5 |
| **Total (100)**                 |       **67** |       **75** |       **75** |       **74** |   **89** |   **89** |   **88** |

Scores are based on the actual PDF text, rendered page previews, source evidence, and external checks recorded below. They are audit estimates, not proprietary ATS scores or predictions of interviews.

## Major Changes

1. **Single source, regenerated output.** Updated `src/data/resume.ts` and regenerated the PDFs with the repository pipeline. Originals and pre-audit PDFs were archived unchanged in `docs/resume-originals/`; final PDFs and DOCX files were copied to `docs/resume-deliverables/`. No original PDF was overwritten in place.

2. **Role-specific positioning.** Each variant now opens with its target role, names the strongest relevant evidence, and closes with “seeking new-grad roles, graduating May 2027.” The full-stack version leads with React/TypeScript/Node/Python/PostgreSQL; the backend version leads with APIs, databases, reliability, and the atomic race fix; the frontend version leads with accessible, responsive interfaces.

3. **Truthful role labeling.** “Development Lead” was replaced with “Developer, BCIT industry client project.” The project is never presented as paid employment. Tu-Do is described as a BCIT industry client project; Traceback, SignalDesk, Network Growth Assistant, and SkillMatch are labelled solo or team projects as appropriate; the SkillMatch race fix is explicitly “in a personal fork.” Crawlee is under **OPEN SOURCE** as a merged pull request.

4. **Bullet rewrite.** Bullets now emphasize action, implementation, and purpose or verified result. Examples:
   - Tu-Do: describes the upload-to-review workflow so staff can keep, edit, or dismiss suggested tasks before saving them to the calendar; states the developer's actual PR and issue contributions.
   - Traceback: pairs the local-first React/FastAPI/SQLite project with the local LLM, schema validation, labelled fallback, and the 186-case benchmark result.
   - SignalDesk: frames RSS ingestion, claim comparison with evidence, SSRF protection, PostgreSQL, Docker, CI, and tests with fakes.
   - Network Growth: highlights composite foreign keys, row-level security, safe-fetch private-address blocking, and database rule tests.
   - SkillMatch: keeps the atomic `findOneAndUpdate` fix and the 8-concurrent-request result, clearly marked as a personal fork.

5. **Removed test-count stacking.** Raw totals such as “180 tests,” “233 backend pytest tests,” “99 frontend tests,” “305 SQL database tests,” “1,564 unit tests,” “49 frontend tests,” and “55 extension tests” were removed from resume bullets. The underlying facts remain in the repo and portfolio; the resumes now use outcomes and benchmarks instead of activity volume. Verified metrics kept: 91% average, Hack the Break top 6 of 36 teams, Traceback v1.2.0, 93.5% (174/186) with 0 false positives, 35 of 75 merged PRs, and all 7 client-reported issues.

6. **Contact and ATS formatting.** Added visible phone and URLs (not only clickable labels), location, relocation openness, and work authorization to the header. Standardized section headings to PROFESSIONAL SUMMARY, EDUCATION, EXPERIENCE, SELECTED PROJECTS, OPEN SOURCE, and TECHNICAL SKILLS. Consistent month/year date ranges and one-page US Letter layout.

7. **Skills alignment.** Skills are role-specific and evidence-backed. Added Pydantic, SQLAlchemy, JWT, React Testing Library, axe-core, and Figma where evidence exists. `Agile/Scrum (coursework)` is labelled as coursework in the backend and frontend skill lists and is omitted from the full-stack list for space. No unsupported technology was added.

8. **Validation and tests.** Updated the stale Crawlee text assertion in `tests/portfolio.spec.ts`. Added `docs/resume-originals/` and `docs/resume-deliverables/` archives, generated DOCX deliverables from the final resume data, and produced market-research documentation and a keyword-to-evidence matrix.

## ATS Validation

### Tools actually run

- `npm run build:test` — passed.
- `CHROME_PATH=/usr/bin/google-chrome npm run resume:pdf` — regenerated all three PDFs from the rendered `/resume` page and updated the default copy.
- `npm run resume:validate` — **PASS: 855 checks across three resume PDFs and the default copy.**
- `pdfinfo` / `pdffonts` / `pdfinfo -url` / `pdftotext` (default, `-layout`, `-raw`, `-bbox`) — page count, page size, metadata, fonts, links, text extraction, margins, and exact content checks.
- PyMuPDF (`pymupdf`/`fitz`) — independently confirmed pages, word count, lowest text position, hyperlink count, and checksums.
- `pdftoppm -png -r 90` — rendered all three pages to PNG and inspected them visually for clipping, overlap, and layout quality.

### Results

| Check                                  |                Full-Stack |                   Backend |                  Frontend |
| -------------------------------------- | ------------------------: | ------------------------: | ------------------------: |
| Pages                                  |                         1 |                         1 |                         1 |
| Page size                              |  612 × 792 pt (US Letter) |  612 × 792 pt (US Letter) |  612 × 792 pt (US Letter) |
| Encrypted                              |                        No |                        No |                        No |
| Embedded fonts                         |        2 (regular + bold) |        2 (regular + bold) |        2 (regular + bold) |
| Unicode maps                           |                   Present |                   Present |                   Present |
| Hyperlink annotations                  |                        15 |                        15 |                        15 |
| Selectable text words / text boxes     |                       539 |                       514 |                       502 |
| Lowest text y-position                 |                  758.2 pt |                  756.0 pt |                  721.5 pt |
| Text outside margins / page            |                      None |                      None |                      None |
| Missing or duplicated required content |                      None |                      None |                      None |
| Metadata title/author/subject/keywords |                     Valid |                     Valid |                     Valid |
| Visual inspection                      | One page, clean hierarchy | One page, clean hierarchy | One page, clean hierarchy |

- `public/Shervin-Babaei-Resume.pdf` is byte-identical to `public/Shervin-Babaei-Full-Stack-Developer.pdf`.
- `docs/resume-deliverables/*.pdf` are byte-identical to their `public/` counterparts.
- The validator checks headings, education order, summary presence and length, each bullet, project ordering, skills lines, exact source-text presence across multiple `pdftotext` modes, page count, page size, encryption, metadata, font embedding, Unicode maps, link annotations, margins, and no duplicate or replacement characters.

### DOCX validation and limits

The three DOCX files were generated from the same final `resume-data.json` with `python-docx`, including hyperlinks, headings, skills, and document properties. They were checked programmatically for expected text, headings, metadata, and 15 hyperlinks each. **They were not opened in Microsoft Word or LibreOffice and pagination was not rendered**, so DOCX one-page layout is not visually verified here. Use the PDF when visual fidelity matters; use DOCX only where an editable Word file is requested.

### What was not tested

- No proprietary ATS (for example Workday, Taleo, Greenhouse, Lever, iCIMS, or UltiPro) was tested. The 855 checks are repository structural checks, not a guarantee that any ATS will parse or rank a resume correctly.
- The historical `resume-review/ats-platform-comparison.txt` records browser-scanner runs where the prior resume averaged 64.4 → 89.4 across seven scored scanners. Those scans were **not independently re-run in this audit**; treat that file as prior/unverified work, not as proof of proprietary ATS compatibility.
- LinkedIn returned HTTP 999 to automated requests; the URL is a source-provided profile link but could not be verified as live here. All other project/portfolio links tested returned HTTP 200.

## Human Screening Assessment

A recruiter or hiring manager reviewing these resumes in 30–60 seconds would see:

- **Full-Stack:** A clearly labelled new-grad full-stack developer graduating May 2027, based in Vancouver and open to relocations, with a BCIT industry client project, a published VS Code Marketplace extension, a FastAPI/React platform with a measured benchmark, and a database-backed Next.js/Supabase project. This is the strongest general-purpose version. The main concern is that the Experience section contains an academic client project rather than paid industry work, and all projects date from 2026.
- **Backend:** A backend-focused candidate with FastAPI/SQLAlchemy/SQLite/PostgreSQL, SSRF protection, database ownership rules, background jobs, and a clearly described atomic MongoDB race fix in a personal fork. The summary and projects support API/database roles. The concern is the absence of Java/Spring and C#/.NET, which appear in a meaningful part of the backend sample.
- **Frontend:** A frontend candidate with React/Next.js/TypeScript/Tailwind/shadcn/ui, accessibility checks with axe-core, responsive layouts, Canadian French translation parity, and frontend testing with Vitest and React Testing Library. The concern is that the frontend sample includes PHP/WordPress and Angular/Vue postings that this resume does not target.

Across all three, the evidence is unusually strong for a new-grad candidate because it links to real repositories, a published extension, a merged upstream pull request, and specific verified team contributions. The biggest screening weakness is not formatting or keyword coverage; it is the lack of paid/co-op software experience, which cannot be fixed without new experience.

## Keyword Coverage

Research covered 106 postings in four categories; exact postings, URLs, search queries, and frequencies are in `docs/resume-market-research.md` and `docs/resume-job-postings.csv`. Percentages below are **mention rates** across captured job descriptions and Workopolis skill tags, not strict requirement rates.

### Market signal summary

| Category                 | Strong signals in sample                                                                                                                                    | Resume coverage                                                                                                                                                                                                                                                              | Honest gaps                                                                                                        |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Full-Stack (n=28)        | React 89%, JavaScript 71%, Node.js 71%, automated testing 68%, TypeScript 64%, Python 61%, REST 61%, CI/CD 57%, Git/SQL 50%, security 46%, Docker 43%       | React, Next.js, TypeScript, JavaScript, Node.js, Express, Python, FastAPI, REST, SQL, PostgreSQL, MongoDB, Redis, SQLite, Docker, CI, Vitest, pytest, Playwright, Pydantic, SQLAlchemy, Tailwind, shadcn/ui, Figma                                                           | AWS 61%, Azure 39%, Java 32%, Vue 32%, C#/.NET 29%, Angular 18%, Kubernetes 18%, microservices 36% are not claimed |
| Backend (n=26)           | Automated testing 65%, JavaScript 65%, Python 65%, SQL 65%, CI/CD 54%, REST 54%, TypeScript 54%, PostgreSQL 46%, Git 42%, security/AWS/Azure 38%, Java 31%  | Python, FastAPI, SQLAlchemy, SQL, PostgreSQL, Node.js, Express, TypeScript, JavaScript, REST, JWT, Docker, pytest, Vitest, Playwright, GitHub Actions, Redis, MongoDB, SQLite, Supabase                                                                                      | Java 31%, C#/.NET 23%, Spring 15%, AWS/Azure 38%, Kubernetes 12%, microservices 19% are not claimed                |
| Frontend (n=22)          | JavaScript 82%, React 77%, testing 73%, HTML/CSS 73%, TypeScript 68%, accessibility 59%, Git 55%, REST 50%, Agile/Scrum 45%, PHP 36%, Angular/Vue/Figma 27% | React, Next.js, TypeScript, JavaScript, HTML5, CSS3, Tailwind, shadcn/ui, accessibility/axe-core, responsive design, React Testing Library, Vitest, Playwright, Figma, Git, Vite, Vercel, GitHub Actions, Agile/Scrum (coursework), Node/Express/FastAPI/PostgreSQL/Supabase | PHP/WordPress 36%, Angular 27%, Vue 27%, GraphQL 23%, backend depth is deliberately lighter                        |
| New-grad / intern (n=30) | AI/LLM mentions 77%, testing 57%, Python 47%, AWS 37%, JavaScript 33%, Java 30%, React 30%, SQL 30%, security 27%, TypeScript 27%, Git 23%, C#/.NET 23%     | Project-based evidence in Python, TypeScript/React, SQL, testing, Git, Docker, security, and local AI; explicit new-grad/May 2027 wording                                                                                                                                    | AWS/cloud-provider depth, Java, C#/.NET, and formal paid experience are gaps                                       |

### Keyword-to-evidence matrix

| Keyword / cluster                              | Resume evidence                                                                                                                                                                 | Status                                       |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| React, Next.js, TypeScript, JavaScript         | Traceback React/TypeScript app; SignalDesk React 19 dashboard; Network Growth Next.js 16; Tu-Do Next.js/React/TypeScript                                                        | Direct; source/project-linked                |
| Node.js, Express                               | SkillMatch Express routes/API; portfolio site/API work; Express mentioned in skills                                                                                             | Direct; source-linked                        |
| Python, FastAPI                                | Traceback FastAPI backend; SignalDesk FastAPI pipeline                                                                                                                          | Direct; source-linked                        |
| SQL, PostgreSQL, SQLite, Supabase              | SignalDesk PostgreSQL storage; Network Growth PostgreSQL/Supabase schema and RLS; Traceback SQLite/SQLAlchemy                                                                   | Direct; source-linked                        |
| MongoDB, Redis                                 | SkillMatch MongoDB atomic booking fix; MERN/ThinkBoard project work; Redis rate limiting in portfolio notes evidence                                                            | Direct; source-linked                        |
| REST APIs, JWT, Pydantic, SQLAlchemy           | FastAPI/Express routes; SkillMatch JWT-protected routes; Traceback Pydantic validation and SQLAlchemy models                                                                    | Direct; source-linked                        |
| Testing and CI/CD                              | Vitest, pytest, Playwright, React Testing Library, axe-core; GitHub Actions CI; tests for SSRF, model fallback, prompt injection, store sync, and database rules                | Direct; source/repo evidence                 |
| Docker, Git, GitHub Actions, Vercel            | SignalDesk Docker/CI; 35 of 75 merged team PRs; merged Crawlee PR #4163; deployed portfolio/projects                                                                            | Direct; source and GitHub-verified           |
| Security                                       | SignalDesk SSRF guard for feed URLs, redirects, DNS rebinding; Network Growth composite FKs, RLS, safe-fetch private-address blocking; SkillMatch JWT routes; Crawlee JSDoc fix | Direct; source/case-study evidence           |
| AI/LLM                                         | Traceback local-first Qwen4 explanations, schema validation, labelled fallback, 186-case benchmark; no cloud-vendor claim                                                       | Direct, appropriately scoped                 |
| Accessibility and responsive design            | Network Growth axe-core checks in Playwright E2E and responsive card layouts; French/English translation parity check; frontend variant skills                                  | Direct; source/case-study evidence           |
| Figma                                          | Tu-Do stack includes Figma; mkdocs UX redesign repo describes Figma wireframes; listed in full-stack/frontend skills                                                            | Direct; source/repo evidence                 |
| Agile/Scrum                                    | Labelled `Agile/Scrum (coursework)` in backend/frontend skills; original resume lists Agile Software Development (Scrum) coursework                                             | Coursework only; not professional experience |
| Java, Spring                                   | None                                                                                                                                                                            | Gap — not claimed                            |
| C# / .NET                                      | None                                                                                                                                                                            | Gap — not claimed                            |
| Vue, Angular                                   | None                                                                                                                                                                            | Gap — not claimed                            |
| PHP / WordPress                                | None                                                                                                                                                                            | Gap — not claimed                            |
| AWS, Azure, Kubernetes, microservices, GraphQL | Azure is used in a portfolio deployment per `src/data/skills.ts`, but is not currently claimed on the resume; AWS, Kubernetes, microservices, GraphQL are not evidenced         | Gap / deliberately not claimed               |

No hidden keyword blocks, white text, or unsupported skills were added.

## Technical Claim Verification

| Claim on resume                                                                                                             | Evidence checked                                                                                                                                                                                           | Status                                                                                                |
| --------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Academic average 91%                                                                                                        | `src/data/facts.ts`, site data, final resume source                                                                                                                                                        | Source-provided; not independently verified against a transcript                                      |
| Hack the Break 2026 top 6 of 36 teams                                                                                       | `src/data/facts.ts`, resume source                                                                                                                                                                         | Source-provided; not independently verified with a public event record here                           |
| Tu-Do: six-person BCIT client project; developer; 35 of 75 merged PRs; all 7 client-reported issues                         | `src/data/projects.ts` case study; GitHub search on `Tinabcit/IDSP-3380-Group-6` on 25 Dec 2026 returned 75 merged PRs and 35 merged by `ShervinBabaei2007`; 7-issue claim is recorded in project evidence | 35/75 verified via GitHub API; 7 issues and team size verified in project source; not paid employment |
| Traceback v1.2.0 published on VS Code Marketplace                                                                           | GitHub release API returned `v1.2.0`, published 2026-12-15T02:46:59Z; Marketplace URL returned HTTP 200; project source/case study                                                                         | Verified live                                                                                         |
| Traceback benchmark: 174/186 detection decisions (93.5%), 0 false positives; 186-case benchmark with CI tests               | `src/data/projects.ts`, benchmark notes, `src/data/facts.ts`; Traceback repo CI                                                                                                                            | Verified in project source; benchmark is self-run, not independently replicated                       |
| Crawlee (Apify) PR #4163: merged JSDoc correction on `keepAlive`/`stop()` draining                                          | GitHub API: PR #4163, closed, merged true, 2026-10-01T08:46:10Z, author `ShervinBabaei2007`; title “chore: correct keepAlive JSDoc on stop() draining behavior”; repo URL HTTP 200                         | Verified live                                                                                         |
| SignalDesk: FastAPI/React/PostgreSQL; RSS ingestion; claim comparison; SSRF guard; Docker/CI; tests with fakes              | `src/data/projects.ts` case study and repository                                                                                                                                                           | Source/case-study evidence; not independently audited                                                 |
| Network Growth: Next.js/React/Supabase; composite foreign keys; RLS; safe-fetch; axe-core checks; French parity build check | `src/data/projects.ts` case study and repository                                                                                                                                                           | Source/case-study evidence; not independently audited                                                 |
| SkillMatch: personal fork; atomic `findOneAndUpdate` fix; 8 concurrent requests → 1 success / 7 conflicts                   | `src/data/projects.ts` case study and commits; explicitly labelled “personal fork” on resume                                                                                                               | Source/case-study evidence; be prepared to explain the counterfactual/race test                       |
| React Testing Library in frontend Traceback tests                                                                           | Traceback `frontend/package.json` includes `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, Vitest                                                                    | Verified from raw GitHub file                                                                         |
| Figma listed as a skill                                                                                                     | Tu-Do stack in `src/data/projects.ts` includes Figma; `src/data/repos.json` describes a `mkdocs-project-2026` UX redesign with Figma wireframes; `src/data/skills.ts` lists Figma                          | Verified in repo source                                                                               |
| Agile/Scrum (coursework)                                                                                                    | Original resume relevant coursework; `src/data/resume.ts` skill line explicitly labels coursework                                                                                                          | Source-provided; coursework only                                                                      |
| Contact links (portfolio, GitHub, project repos, Marketplace, Crawlee PR)                                                   | HTTP checks on 25 Dec 2026: all returned HTTP 200; LinkedIn returned HTTP 999 (bot-blocked)                                                                                                                | Mostly verified; LinkedIn unverified live                                                             |
| Work authorization: “Legally authorized to work in Canada without sponsorship”                                              | `src/data/site.ts` availability setting, rendered into resume header                                                                                                                                       | Source-provided; **confirm before sending**                                                           |

## Remaining Weaknesses

1. **No paid software experience or internship.** The Experience section is a BCIT industry client project. This is the single largest gap relative to new-grad candidates with co-op or internship experience, and no resume rewrite can remove it.
2. **Project timeline concentration.** All named projects are dated 2026, and the client project runs September–December 2026. Recruiters may ask for earlier experience or evidence of sustained work.
3. **No client outcome metrics.** The portfolio notes there are no usage or time-saved figures from the Chamber yet. The 7 issues and 35/75 PRs are collaboration/contribution metrics, not business impact.
4. **Self-reported benchmark and academic numbers.** The 93.5% benchmark is project-run and documented, not independently replicated; the 91% average and Hack the Break placement are source-provided and not backed by uploaded transcripts or certificates.
5. **Honest technology gaps.** The samples show market presence for Java/Spring and C#/.NET in backend roles, PHP/WordPress and Angular/Vue in frontend roles, and AWS/Azure/Kubernetes/microservices in full-stack roles. None of these are claimed on the resumes.
6. **Work authorization and availability need confirmation.** The authorization sentence is in `site.ts`; verify it is legally accurate before submitting. The exact available start month is still not set in `site.ts` (the resume says “graduating May 2027,” not an availability date).
7. **ATS and DOCX limitations.** Proprietary ATS platforms were not tested. DOCX layout and pagination were not visually checked in Word/LibreOffice; use the PDF for visual fidelity.
8. **LinkedIn link not verified live.** LinkedIn returned HTTP 999 to automated requests; the URL appears correct but should be clicked manually before sending.
9. **Full-stack omits Agile/Scrum due space.** Backend and frontend include it as labelled coursework; this is a minor consistency gap, not a factual conflict.
10. **Portfolio stays static on some copy.** No application outcomes, interviews, or recruiter responses have been tested or claimed.

## Final Rankings

| Rank | Resume                   |      Score | Why                                                                                                                                                            |
| ---: | ------------------------ | ---------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|    1 | **Full-Stack Developer** | **89/100** | Broadest match across the full-stack sample; strongest default for general new-grad/junior software roles; balanced frontend/backend/database/testing evidence |
|    2 | **Backend Developer**    | **89/100** | Strong API, database, security, and reliability evidence; tie with Full-Stack broken by narrower market fit where Java/.NET is required                        |
|    3 | **Frontend Developer**   | **88/100** | Strong React/TypeScript/accessibility/testing proof; slight score reduction for uncovered PHP/WordPress and Angular/Vue segments of the frontend sample        |

The rankings are relative to this candidate's three variants and this sample. No score exceeds 95, and none of these scores is a guarantee of ATS passage, interview conversion, or hiring.

## Application Strategy

1. **Default to Full-Stack.** Use `Shervin-Babaei-Full-Stack-Developer.pdf` for general “New Grad Software Developer,” “Junior Software Developer,” and “Full-Stack Developer” postings.
2. **Switch to Backend when the job description matches.** Use `Shervin-Babaei-Backend-Developer.pdf` for Python/FastAPI/Node.js, REST APIs, SQL/PostgreSQL, database, testing, or reliability roles.
3. **Switch to Frontend when the job description matches.** Use `Shervin-Babaei-Frontend-Developer.pdf` for React/Next.js, TypeScript, Tailwind/shadcn/ui, accessibility, design-system, or frontend-testing roles.
4. **Deprioritize or upskill for mismatched stacks.** Do not send a resume emphasizing a stack the evidence does not support for roles that hard-require Java/Spring, C#/.NET, PHP/WordPress, Angular/Vue, or AWS/Kubernetes. If Shervin builds verified project evidence in one of these stacks later, add it to `resume.ts` and regenerate.
5. **Target Canadian new-grad and junior programs.** The resume says “seeking new-grad roles, graduating May 2027,” is open to relocations, and lists Vancouver, BC. Apply across Canada where relocation is acceptable; check that each posting accepts 2027 graduates and confirm work authorization and exact availability first.
6. **Keep the PDF as the visual default.** Submit the PDF where allowed. If a portal requires DOCX, open it in Word/LibreOffice first to confirm it stays one page before uploading.
7. **Use proof conversations, not inflated claims.** Be ready to walk through the Traceback benchmark methodology, the SignalDesk SSRF guard, the Network Growth RLS/composite-key schema, and the SkillMatch personal-fork race test. Those are stronger differentiators than any buttoned-on keywords.
8. **Surface the best proof in outreach.** In a short recruiter message or cover letter, mention the published v1.2.0 VS Code extension, the 93.5% benchmark with 0 false positives, the client-project handover in December 2026, the 35/75 merged PRs, and the merged Crawlee PR.
9. **Verify logistics before sending.** Confirm the authorization statement and whether to state an available-from month; ensure the LinkedIn URL opens in a browser; keep the file name as shown (role-specific, not “Resume-Final”).
10. **Track outcomes honestly.** No outcomes, interviews, or ATS results have been measured. Track applications and revisit the resume after real feedback rather than claiming unverified improvements.

## Final Deliverables

### Final PDFs and editable DOCX

- `docs/resume-deliverables/Shervin-Babaei-Full-Stack-Developer.pdf`
- `docs/resume-deliverables/Shervin-Babaei-Full-Stack-Developer.docx`
- `docs/resume-deliverables/Shervin-Babaei-Backend-Developer.pdf`
- `docs/resume-deliverables/Shervin-Babaei-Backend-Developer.docx`
- `docs/resume-deliverables/Shervin-Babaei-Frontend-Developer.pdf`
- `docs/resume-deliverables/Shervin-Babaei-Frontend-Developer.docx`

Byte-identical public copies served by the site:

- `public/Shervin-Babaei-Full-Stack-Developer.pdf`
- `public/Shervin-Babaei-Backend-Developer.pdf`
- `public/Shervin-Babaei-Frontend-Developer.pdf`
- `public/Shervin-Babaei-Resume.pdf` (default alias, byte-identical to Full-Stack)

### Archived originals and pre-audit versions

- `docs/Shervin-Babaei-Resume-Original.pdf` (unchanged original 88% PDF; `md5 5b825106b5e5218dfcb989df4202360a`)
- `docs/resume-originals/Shervin-Babaei-Resume-Original.pdf` (identical archive copy)
- `docs/resume-originals/Shervin-Babaei-Full-Stack-Developer.pre-audit.pdf`
- `docs/resume-originals/Shervin-Babaei-Backend-Developer.pre-audit.pdf`
- `docs/resume-originals/Shervin-Babaei-Frontend-Developer.pre-audit.pdf`
- `docs/resume-originals/resume.pre-audit.ts`
- `docs/resume-originals/*.original.txt` and `original-export.txt` (text exports for comparison)

### Reports and research

- `docs/resume-audit-report.md` (this report)
- `docs/resume-market-research.md` (method, sample summary, keyword frequencies, and posting tables)
- `docs/resume-job-postings.csv` (106 posting records with URLs, source, and search queries)

### Source and validation files

- `src/data/resume.ts` — source of truth for all three variants
- `src/data/site.ts` — contact, availability, location, and authorization facts
- `scripts/resume-pdf.mjs` — PDF rendering script
- `scripts/resume-validate.mjs` — structural validation script
- `tests/portfolio.spec.ts` — updated resume assertion coverage

### Final checksums

| File                                                                                  | MD5                                | SHA-256                                                            |
| ------------------------------------------------------------------------------------- | ---------------------------------- | ------------------------------------------------------------------ |
| `public/Shervin-Babaei-Full-Stack-Developer.pdf` (= default alias and delivered copy) | `0546b6d8e7fd9643d1711f3da78bfefd` | `915cf52a5d37527e2a8a133c75d0311175ae3d6044adfc11d3fd98bafe47f92b` |
| `public/Shervin-Babaei-Backend-Developer.pdf` (= delivered copy)                      | `c8f1dfee17616b71bb3af28aca93c52d` | `a71d50fac2221ee3b5e9a66de8bcaec9d7e60a491c5314c668a4a5c295ae04f4` |
| `public/Shervin-Babaei-Frontend-Developer.pdf` (= delivered copy)                     | `4870bd1074d92cd1dbdf0b4474429130` | `7163a6fac718e09c2bfa1e998c15aeb99caab2989fdda2c45da44155a9f58722` |

### Final checks actually run

- `npm run build:test` — passed
- `CHROME_PATH=/usr/bin/google-chrome npm run resume:pdf` — passed
- `npm run resume:validate` — `PASS: 855 checks across three resume PDFs and the default copy`
- `npm run lint` — passed
- `npm run format:check` — passed
- `CHROME_PATH=/usr/bin/google-chrome npx playwright test tests/portfolio.spec.ts --grep "resume"` — **13 passed**
- Visual inspection of rendered pages — performed on all three final PDFs
- DOCX programmatic check — headings, metadata, expected text, and 15 hyperlinks per file verified; Word/LibreOffice pagination not rendered
