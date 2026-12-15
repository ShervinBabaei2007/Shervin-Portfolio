# Portfolio Upgrade — Implementation Progress

Last updated: 2026-12-15

## Current phase

All phases 0–7 are implemented and verified. No push, deploy, or commit has been made.

## Checklist

| Phase | Deliverable                                | Status |
| ----- | ------------------------------------------ | ------ |
| 0     | Repository research and evidence inventory | Done   |
| 1     | Navigation restructuring                   | Done   |
| 2     | Dedicated AI Workflow page                 | Done   |
| 3     | Homepage and project imagery               | Done   |
| 4     | Case study and About page refinement       | Done   |
| 5     | Architecture and performance review        | Done   |
| 6     | SEO and machine readability                | Done   |
| 7     | Testing and final browser inspection       | Done   |

## Phase 0 — Research and evidence

- Enumerated 29 public repositories with the GitHub CLI (`gh repo list ShervinBabaei2007 --visibility public --limit 100`).
- Inspected relevant public repositories (shallow clones in `/tmp/portfolio-research`, outside this repository): Tu-Do / `Tinabcit/IDSP-3380-Group-6`, Traceback, Network-Growth-Assistance, SignalDesk, Shervin-Portfolio, Ollama, Discord-ai-bridge, SkillMatch, ThinkBoard, linklocker, Job-Application-Tracker, CPU-Scheduler-Simulator.
- `docs/ai-workflow-evidence.md` records repository, file path, commit SHA, source URL, original excerpt, attribution, competencies, limitations, and status.
- Verified attribution: Tu-Do workflow files were added by Shervin Babaei in `Tinabcit/IDSP-3380-Group-6` PR #4. Tu-Do `AGENTS.md` is Next.js-generated and is not presented as personal work. Crawlee is an upstream fork; its docs are not attributed to Shervin.
- Traceback latest release at research time: v1.2.0 (tag 2026-12-15). Benchmark snapshots: deterministic run 2026-12-15 01:21:20 UTC at commit `4983198`; live AI run 2026-12-15 02:34:01 UTC. HEAD `daab59d` adds v1.3.0 provider configuration and remote deployment security, while `IMPLEMENTATION_V1.3.0.md.md` still says "Status: Not started"; the site describes v1.3.0 as in progress, not released.
- Verified Traceback v1.2.0 tests: 76 backend, 49 frontend, 55 extension = 180 automated tests.
- Verified deterministic missed-error detail: the report's 12 detection misses include 9 ExceptionGroup cases. Wording stays tied to the report.
- Public excerpt review: no secrets, credentials, `.env` values, client personal data, or private paths included. Tu-Do's rule excerpt only names the file pattern `.env`.

## Phase 1 — Navigation and information architecture

- Desktop primary navigation: Work, AI Workflow, Writeups, About, Contact. Lab is no longer in the primary desktop nav.
- Mobile tab bar: Home, Work, AI, Writeups, About. Contact, Lab, Resume, and How it's built are in the phone header menu. Desktop header keeps Contact and Resume; footer keeps every page including Lab and AI Workflow.
- Command palette lists AI workflow and keeps Lab.
- Added `/ai-workflow` to `src/routes.ts` as a lazy page route and to `staticRoutes` in `src/seo.ts`; existing routes and URLs (including `/lab`) remain.
- Updated footer and `llms.txt` links.

## Phase 2 — AI Workflow page

- New lazy-loaded page `src/pages/AIWorkflow.tsx`, title "How I Build with AI", with all nine sections:
  1. Overview and philosophy ("What stays mine")
  2. Nine-stage engineering workflow (`DevelopmentLifecycle`)
  3. Context engineering and documentation explorer (`RepositoryExplorer`)
  4. Four reusable skills and eight specialized agents (`AgentShowcase`)
  5. Five documented correction cases (`FailureCaseStudies`)
  6. Model selection and local AI (`ModelSelection`)
  7. Verification, benchmark snapshots, method, and limits (`VerificationPipeline`)
  8. Security and AI boundaries (`SecurityBoundaries`)
  9. Real project applications (`ProjectApplications`)
- Typed content modules under `src/data/ai-workflow/`: `types.ts`, `evidence.ts`, `skills.ts`, `agents.ts`, `case-studies.ts`, `benchmarks.ts`.
- Documentation explorer: five projects, commit-pinned excerpts, file tree, project switching, copy excerpt, attribution, limitations, and external source links. No live GitHub requests.
- Interactive panels stay in the prerendered DOM using hidden panels and native `<details>`, so the content is present in initial HTML.
- Public copy avoids unverified AI-causation claims, uses historical/current distinctions, and describes v1.3.0 as in progress.

## Phase 3 — Homepage and imagery

- Home order: Hero, Selected work, AI workflow intro, Writeups, About; section numbers renumbered 01–04 and home section ids updated.
- Hero desktop min-height kept at full first screen (`100svh` minus header height), so Selected work starts below the fold and "See my work" scrolls to it (test asserts `#work` y ≥ 800 at 1280×800).
- Flagship order: Traceback (lead), Tu-Do, SignalDesk, Network Growth Assistant, SkillMatch.
- Flagship imagery changes:
  - Traceback card and case-study evidence now use the fingerprint comparison screenshot (`traceback-fingerprint.webp`) instead of the demo landing page.
  - SignalDesk card uses the real story brief screenshot (`signaldesk-brief.webp` wide, `signaldesk-differ.webp` on phones).
  - Network Growth Assistant card uses the real candidates screenshot (`nga-candidates.webp`).
  - Tu-Do and SkillMatch imagery preserved.
- All images are existing authentic screenshots; no new dependencies or generated assets.

## Phase 4 — Case studies, About, and credibility

- Flagship case study opening glance row now shows Problem, My part, Key decision, Evidence (four columns on wide screens). Added optional `signal.problem` with one verified sentence for each flagship.
- Existing technical depth below remains unchanged.
- About page: added a concise AI-workflow paragraph with a link to `/ai-workflow`; quick-answer AI item now links to `/ai-workflow` ("See how I build with AI") while keeping the same concise voice.
- About hierarchy remains: who I am, engineering in practice, how I think, contributions, toolkit, GitHub activity, quick answers.
- Factual consistency reviewed across `facts.ts`, `projects.ts`, `notes.ts`, `resume.ts`, `site.ts`; Traceback test counts and benchmark run are tied to their snapshots. Historical and current v1.3 work are separated.
- README updated for the AI Workflow page and current full-time role availability.

## Phase 5 — Architecture, maintainability, performance

- Reused existing tokens, components, `SectionHeading`, `PageHero`, `PageBreadcrumb`, `Reveal`, `ResponsiveImage`, and `useCopy`.
- The AI page is route-level code-split and lazy; its data and components are isolated from the entry chunk.
- Bundle measurements after build:
  - Entry chunk: **129.1 KB gzip** (budget 135 KB) — passes `npm run check:bundle`.
  - Lazy `AIWorkflow` client chunk: 35.9 KB gzip.
  - `HomePage` chunk: 6.8 KB gzip.
- No dependencies added or removed.
- Scrollable verification table and excerpt/code regions are keyboard-focusable; axe and accessibility lint pass.
- Prefers-reduced-motion preserved; no new infinite animations.
- Updated `CLAUDE.md` (dev machine Ubuntu; new route, data, and component locations) and `README.md`.

## Phase 6 — SEO and machine readability

- `/ai-workflow` has prerendered semantic HTML, one H1, descriptive title, description under 160 chars, canonical URL, Open Graph/Twitter metadata, WebPage JSON-LD, breadcrumb JSON-LD, and Person JSON-LD.
- Sitemap includes `/ai-workflow` automatically through `staticRoutes`.
- Added `public/llms.txt` with useful links to About, Resume, AI Workflow, flagship projects, writeups, GitHub, and contact; no hidden prompts or instructions.
- Existing `robots.txt` and security headers preserved.

## Phase 7 — Testing and browser audit

### Commands run and results

| Command                                                   | Result                                                                                                   |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `npm run format`                                          | Pass                                                                                                     |
| `npm run format:check`                                    | Pass                                                                                                     |
| `npm run lint`                                            | Pass                                                                                                     |
| `npx tsc -b --pretty false`                               | Pass                                                                                                     |
| `npm run build:test`                                      | Pass (prerendered 32 routes including `/ai-workflow`)                                                    |
| `npm run check:bundle`                                    | Pass — 129.1 KB gzip, budget 135 KB                                                                      |
| `npm run test:e2e` (`CHROME_PATH=/usr/bin/google-chrome`) | **152 passed**, 0 failed                                                                                 |
| `npm run test:visual`                                     | **76 passed**, 0 failed (baselines generated locally under gitignored `tests/visual.spec.ts-snapshots/`) |
| `npm run test:visual -- --update-snapshots`               | 76 baselines written after visual review                                                                 |

`npm run build` (full GitHub snapshot variant) was not run to avoid modifying generated JSON snapshots; `build:test` exercised the same TypeScript, Vite client, SSR, and prerender steps.

### New and updated tests

- `tests/ai-workflow.spec.ts`: desktop nav, mobile tab bar, phone menu Contact link, palette search, direct load and reload, prerendered HTML metadata/JSON-LD, sitemap entry, stage switching, explorer project/file switching, copy excerpt, skill expand/copy, agent filter, axe in light/dark at desktop/phone.
- Updated `tests/portfolio.spec.ts`, `tests/audit.spec.ts`, and `tests/visual.spec.ts` for new nav labels, tabs, menu links, flagship order, hero height, home section order, case-study glance labels, About AI link, AI page route coverage, overflow, typography, and axe coverage.

### Browser audit

- Served the production `dist` with `vite preview` on port 4174 and ran a Playwright/Chromium audit script over **34 routes** (33 sitemap URLs plus a 404 path) at 1440×900 light and 390×844 dark = **68 route/theme checks**:
  - No horizontal overflow, broken images, missing titles/canonicals, multiple H1s, console errors, or page errors on any real route.
- `/ai-workflow` inspected at all six representative viewports (1920×1080, 1440×900, 1280×800, 768×1024, 390×844, 320×568) in both light and dark themes = 12 checks; no overflow or console errors.
- Captured and visually inspected screenshots of home (desktop, phone, 320px), AI Workflow (desktop light/dark, phone, explorer, corrections, verification), SignalDesk and Traceback case-study headers/glance rows, Projects, About, Network Growth Assistant mobile, Writeups, Lab, Resume, and Contact.
- 404 verification: `dist/404.html` is generated with `noindex`, title "Page not found | Shervin Babaei", and the NotFound heading. Served through a static server with a 404 fallback, it returns HTTP 404 with no hydration errors. In local `vite preview`, unmatched paths fall back to `index.html` (Vite SPA behavior, unlike Vercel's 404 handling), which causes a React hydration warning on the direct unknown URL; this is a preview-server difference, not a Vercel production behavior. Existing 404 UI tests pass.
- Accessibility: existing axe tests plus new AI page axe tests pass in light and dark themes; no automated violations found. Manual keyboard/visual review performed via existing interactions and screenshots.
- Follow-up layout fix: the AI Workflow stage grid changed from 9 narrow columns to 2 columns on small screens and 3 columns from 900px up, so stage names stay inside their buttons without horizontal overflow or clipped text.
- Follow-up layout fix: AI Workflow explanatory paragraphs now use the full content width; the last odd model card spans both columns; benchmark metric cards grow to fill each row; Section 09 adds Discord AI Bridge and now has six cards in three full rows.
- Follow-up content fix: all five “When AI gets it wrong” cases start closed and use rewritten plain-English copy. Expanded cases group “What happened”, “How I handled it”, verification evidence, sources, and skills in full-width panels with a chevron control.
- Follow-up design pass: the whole AI Workflow page now uses existing shadcn/ui components (`Card`, `CardHeader`, `CardContent`, `CardFooter`, `CardTitle`, `Button`, `Badge`, `Alert`, `Separator`, `Separator`) and lucide icons. Interactive controls use button styles with clear hover, focus, and selected states; non-clickable labels use subtle badges. The page nav uses outline buttons, workflow stages use shadcn buttons, the explorer uses button lists, model and security cards use shadcn cards with outline source buttons, verification uses cards and a wrapped run badge, and Section 09 has full footer buttons. Added a mobile scroll hint for the verification table and clean path wrapping in the explorer.
- Follow-up layout fix: the home hero was restored to full first-screen height (`100svh` minus the header height), so Selected work starts below the fold again.

### Remaining limitations / blockers

- No external user testing, production Lighthouse/Core Web Vitals measurement, or client feedback was newly conducted; no performance or accessibility improvement claims are made beyond the bundle sizes, test results, and browser checks above.
- Traceback v1.3.0 remains unreleased/in progress per repository documents.
- Visual snapshots are local and gitignored; they are not committed.
- Browser audit found no new application-code defects beyond the documented local `vite preview` 404 fallback difference.
- No commit, push, or deploy was performed.

## Files changed

Created:

- `docs/ai-workflow-evidence.md`
- `IMPLEMENTATION_PROGRESS.md`
- `public/llms.txt`
- `src/data/ai-workflow/{types,evidence,skills,agents,case-studies,benchmarks}.ts`
- `src/components/ai-workflow/{DevelopmentLifecycle,RepositoryExplorer,AgentShowcase,FailureCaseStudies,VerificationPipeline,ModelSelection,SecurityBoundaries,ProjectApplications}.tsx`
- `src/components/home/AIWorkflowSection.tsx`
- `src/pages/AIWorkflow.tsx`
- `tests/ai-workflow.spec.ts`

Modified:

- `src/components/shared/{SiteHeader,SiteFooter,CommandPaletteDialog}.tsx`
- `src/routes.ts`, `src/seo.ts`
- `src/pages/{HomePage,CaseStudyPage,AboutPage}.tsx`
- `src/components/home/{Hero,WriteupsSection,AboutSection}.tsx`
- `src/components/about/QuickAnswers.tsx`
- `src/data/projects.ts`
- `CLAUDE.md`, `README.md`
- `tests/{portfolio,audit,visual}.spec.ts`

## Architectural decisions

- Store research in `docs/ai-workflow-evidence.md`; store public page content in typed modules under `src/data/ai-workflow/`; keep the page lazy-loaded so the entry bundle stays within budget.
- Keep interactive content in the prerendered DOM (`hidden` panels and native `<details>`) for accessibility and SEO without extra client-only rendering.
- Use authentic existing project screenshots for flagship imagery.
- Keep `/lab` available through secondary navigation and the existing route instead of removing it.
- Add `llms.txt` as a plain, accurate link index only; do not include hidden instructions.

## Final polish follow-ups

- Custom cursor ring now snaps/outlines every interactive control inside `/ai-workflow` (via `data-cursor-snap`) and summary cards show a nav-like hover background; non-clickable verification table rows no longer highlight.
- Replaced the `Implemented → Verified → Release-ready` heading and arrows with `Three states: implemented, verified, release-ready` and three numbered cards with accent top bars.
- Agent and skill grids use `items-start`, so opening one `<details>` no longer stretches its neighbor.
- Top page navigation stays on one line and scrolls horizontally on narrow screens.
- Skill cards in each row share the same height; the original skill file now opens in one full-width panel below the cards so cards stay aligned.
- Traceback benchmark snapshots now use a numbered flow (how it was tested, what the run found, what it does not prove), a plain-language “In short” summary, and calmer result rows while keeping all metrics, method, limits, run data, and report links.
- Benchmark snapshot text now shares one left edge and full width; limitation bullets use one aligned column with even spacing. Snapshots start closed with clear “Open snapshot” / “Close snapshot” controls. Run metadata is shown as “Recorded 15 Dec 2026, 02:34:01 UTC” and “Commit daab59d”.
- Verified with format, lint, TypeScript, AI workflow tests (6 passed), regenerated AI workflow visual snapshots (5 passed), and bundle check (129.2 KB gzip).

## Final visual refinement (FINAL_PORTFOLIO_VISUALREFINEMENT.md)

- Navigation: desktop nav is now Work, AI Workflow, Writing, About, with the Resume button kept at the right. Contact was removed from the desktop nav and stays in the footer band, footer list, phone menu and command palette. "Writeups" was renamed to "Writing" in the desktop nav, mobile tab bar, footer, home section heading, Writing page title, breadcrumbs, command palette and page metadata; `/writeups` URLs are unchanged. Mobile tab bar: Home, Work, AI, Writing, About.
- Homepage AI Workflow intro replaced four repeated cards with a compact nine-stage list from the real workflow data and a reviewed Tu-Do `CLAUDE.md` excerpt in a code-style panel, plus one primary link and two quiet links.
- Work page: the lead project (Traceback) now spans both columns as a wide card with a larger stage and heading. The wide stage uses a larger centred crop.
- Case studies: added a visible "At a glance" label and a "Jump to" row of section anchors (How it works, What I built, What the tests prove, Benchmarks, Screens, Outcome) that open the folded sections on phones.
- Writing: page title is "Writing"; added a topic filter row with counts (All plus each project) that updates `?project=` and keeps the existing month-grouped cards, reading time and totals.
- AI Workflow: replaced the hero link buttons with a section navigation block after the hero. It wraps at narrow widths and is sticky at 1440px and above, where all nine links fit on one row. Added scroll margins to sections. The section bar now inverts the theme (dark with light text in light mode, light with dark text in dark mode), as an “On this page” label, a divider and a centred row of section tabs on the surface colour. The current section is orange with an underline that follows the scroll position. The phone tab bar is now solid canvas, so its labels keep full contrast when the dark bar passes underneath; all axe checks pass.
- Home section scroll-spy now computes the active section from all tracked sections and clears in the footer, where Contact has no nav item.
- Tests updated for the new nav labels, Writing heading and command palette label; Contact navigation tests use the footer links. Regenerated local visual snapshots after reviewing captures.
- Verification for this pass: `npm run format:check`, `npm run lint`, `npx tsc -b`, `npm run build:test`, `npm run check:bundle` (129.2 KB gzip), `npm run test:e2e` (152 passed), and local visual snapshot run.

## DeepSeek portfolio specification pass (15 Dec 2026)

Specification: `Shervin-Portfolio-DeepSeek.md`, phases 0–5.

| Phase | Deliverable                                                                                           | Status                                    |
| ----- | ----------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| 0     | Baseline, route map, existing checks and screenshots                                                  | Done                                      |
| 1     | Focus, headings, landmarks, contrast, touch targets, readable before hydration                        | Done                                      |
| 2     | Home, Projects, AI Workflow opening, Writing, About, Resume, Contact, Lab, How it's built, navigation | Done                                      |
| 3     | Shared case-study template, limits, examples, all 15 cases reviewed                                   | Done                                      |
| 4     | All nine writeups reviewed and improved                                                               | Done                                      |
| 5     | Format, lint, types, build, tests, bundle, audit, visual review                                       | Done (manual screen-reader checks remain) |

### What changed

- **Home:** tightened hero leads with name, full-stack developer, Vancouver, availability, the suggested intro copy, one primary "View selected work" fragment link, and secondary Resume PDF, GitHub and LinkedIn links. The metrics strip is replaced by three linked achievements (Traceback v1.2.0, six-person Tu-Do team, Top 6 of 36 GitScribe). Selected work shows only Traceback, Tu-Do and SignalDesk; Writing shows only the SkillMatch and Discord articles; AI workflow is a short paragraph with a primary link and explorer link. Scrolling height reduced to 4680px at 1440px wide and 5940px at 390px (measured in the audit).
- **Focus and fragments:** `HashFocus` in `App.tsx` moves focus to destination headings (or to `#main` itself) after fragment clicks, direct `#hash` loads and Back/Forward, with native hrefs and scroll-padding preserved. The hero CTA is a real `<a href="#work">`; next Tab reaches the first link in Selected work. `.rise` entry animation no longer hides scroll-revealed content, and `Reveal` animates only a small translate.
- **Type and header:** type tokens follow the requested scale (home H1 92.2px at 1440 / 48px at 390; page H1 72px / 40px, About 66.2px / 40px; section H2 46.1px / 30px; leads 24px / 19px). Desktop navigation is Work, About, Engineering (native button disclosure with `aria-expanded`, ArrowDown, Escape with focus return, outside click and ordinary links) and Contact, with Resume beside it. Small screens keep the wordmark on one line, the Search icon, Resume (icon-only below 360px) and the menu; the tab bar is unchanged.
- **Projects:** title "Projects", one-sentence lead, two-column flagship cards with name and purpose before the screenshot, compact earlier/more rows, all 15 projects rendered, keyboard-accessible filters derived from existing metadata with live counts and Reset (All 15, Full-stack 7, Developer tools 5, Team projects 4, Experiments 6).
- **Writing:** cumulative reading time removed, per-article times kept, subject filters Backend, Frontend, AI, Testing and Infrastructure via `?subject=` replace project-name controls, with project names kept as card context, concise first-sentence previews and a live count. The nine articles gained a concise opening, timelines/comparisons/diagrams/blocks where required, and links to the lab or AI workflow where relevant.
- **About:** raw GitHub commit feed removed in favour of selected contributions plus one GitHub link; toolkit regrouped into Frontend, Backend, Data and Engineering; photo, personality and three quick-answer FAQs kept.
- **Resume:** visible separators added between project names, descriptions, roles and stacks; one-page US Letter print test still passes.
- **Contact:** required legend and asterisks match the rules (`required` plus `aria-required`), the form column is narrower (max 620px), error association, first-invalid focus, value retention, sending status and error alert are covered by tests.
- **Lab:** explains the scaled 10-requests/10-second window versus ThinkBoard's 50/60; adds a manual clock, "Advance one full window", persistent recent responses in `localStorage`, and Reset.
- **How this site is built:** shorter cards, links to the GitHub repository and CI Actions runs, and a dated production-build measurement (15 Dec 2026, 130.1 KB gzip against the 135 KB budget). Unsupported guarantees removed.
- **AI Workflow:** overview leads with "When human judgement mattered" (three linked correction cases: stalled agent, incomplete plan, Node 22 CI mismatch) and a Define/Build/Verify/Release summary; the nine stages, five cases, documentation explorer, links, model notes and benchmarks are unchanged, and `#explorer` still works.
- **Case studies:** all 15 projects gained `limits` (prerequisites, sample-data/sign-in/pre-recorded limits, shown before the action links) and an `example` worked example near the top. Content covers: Traceback plain-English flow, pre-generated demo and automated-vs-human evaluation; Tu-Do agreement → staff review → calendar, browser-only storage and personal-vs-team split; SignalDesk agreement/disagreement/no-winner; Network Growth pending → accepted with no-account preview; SkillMatch two-users-one-seat atomic fix and remaining review limitation; GitScribe 24-hour constraint and personal part; ThinkBoard 10 vs 50 alignment; LinkLocker single-server diagram; Discord blocking-call before/after; Ollama question/excerpt/answer with planned citations called out; Jicnic two-participant vote; Tic-Tac-Toe one move and 1,200-game result; Warrior's Path premature save message flagged; Job Tracker CLI session and persistence; Jinterest undo/redo/persistence and memory trade-off.

### Commands and results (final)

| Command                                               | Result                                                                                                                                                                                                                                                                                                                       |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run format:check`                                | Pass                                                                                                                                                                                                                                                                                                                         |
| `npm run lint`                                        | Pass                                                                                                                                                                                                                                                                                                                         |
| `npx tsc -b --pretty false`                           | Pass                                                                                                                                                                                                                                                                                                                         |
| `npm run build:test`                                  | Pass (33 routes prerendered)                                                                                                                                                                                                                                                                                                 |
| `npm run check:bundle`                                | Pass — entry chunk 130.1 KB gzip (budget 135 KB)                                                                                                                                                                                                                                                                             |
| `CHROME_PATH=/usr/bin/google-chrome npm run test:e2e` | 151 passed, 0 failed                                                                                                                                                                                                                                                                                                         |
| `npm run test:visual`                                 | 76 passed after regenerating local, gitignored baselines following visual review                                                                                                                                                                                                                                             |
| Custom Playwright audit                               | 33 routes × light/dark: HTTP 200, one visible H1, unique titles, landmarks, alt text, no empty anchors, no console errors, no horizontal overflow at 1440; overflow checks at 320/360/390/768/1024; no-JS readable at 390 (no opacity-zero #work content); 200% zoom equivalent at 720px; forced-colors at 1440 — 0 problems |

### Regression coverage added or updated

- Home CTA focus transfer and next-Tab target; direct `#work` load focus; compact hero, three achievement links and featured-work limits.
- Engineering disclosure open/close, link list, Escape focus return, current-page state.
- Projects filters, counts, Reset and title-before-screenshot order; touch-target filter button.
- Writing subject filters query string, live count and absence of cumulative minutes.
- About selected contributions with GitHub link (no raw commit feed) and updated toolkit headings.
- Contact required fields and labels.
- Lab manual clock, full-window advance, persistence across reload and Reset.
- Case-study limits-before-actions and worked example for all 15 projects.
- Existing axe checks (light/dark, desktop/phone) and layout/overflow/resume-print tests still pass.

### Implemented vs verified vs blocked vs deferred

- **Implemented and verified:** all items above through automated tests, production build checks and Playwright/Chromium inspection at 320, 360, 390, 720 (200% zoom equivalent), 768, 1024, 1280 and 1440 widths, light/dark, reduced motion, forced colours, slow loading and no-JS.
- **Implemented but not verified by me:** manual screen-reader passes (NVDA/VoiceOver). Axe results are automated checks only and are not a claim of WCAG conformance.
- **Blocked:** no production Lighthouse/real-user field metrics were collected; any performance statement uses lab/build conditions only. No real contact messages were sent.
- **Deferred (not started, as scoped):** new project screenshots/recordings for projects that only have labelled illustrations; human evaluation dataset for Traceback; the remaining SkillMatch review route fix; Traceback v1.3.0 release items. No commit, push or deployment was made.

## Next actionable task

None required for this plan; all phases are complete and verified except manual screen-reader checks noted above. Await explicit approval before committing, pushing, or deploying.
