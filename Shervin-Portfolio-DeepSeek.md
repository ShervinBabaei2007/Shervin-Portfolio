# Improve Shervin Babaei’s portfolio

Act as the senior UX designer, frontend engineer, accessibility specialist and technical editor responsible for implementing these changes in the existing portfolio repository. The public reference is https://shervin-babaei.me/. Work directly in the supplied codebase. Deliver the implementation, tests and verification report. Continue through every phase without waiting for approval between phases. If you can only read files, provide applicable unified diffs against those files. If you lack the source entirely, request the repository or ZIP before proposing code.

## What success looks like

A recruiter can identify Shervin’s role, location, availability, best projects and résumé in 30 seconds. A hiring manager can find client impact, ownership and a technical decision in two minutes. An engineer can still reach source, demos, benchmarks, limitations and detailed writing. Make the first read shorter while preserving the depth.

The previous subjective audit scored the site 8.2/10 overall. Aim for 9.3 overall, 9.3 visual design and UX, 9.4 readability and recruiter experience, and 9.5 accessibility and engineering presentation. These are design goals. Do not publish ratings or claim to have achieved them. Demonstrate improvement through the checks below.

## Phase 0 — Establish the baseline

- Inspect repository instructions, package manager, lockfile, build scripts, uncommitted work, routing, shared templates, content sources, styles, rendering strategy and existing tests. Preserve unrelated edits. Work locally. Do not deploy, push, send real messages or modify linked project repositories.
- Map the 33 routes below to actual source files. Check any additional current routes. The audit is a snapshot. Verify issues against current code, retain newer content and record which issues are already resolved.
- Run the existing checks and a production build where possible. Capture baseline screenshots of the home, work, Traceback, AI workflow, article, about and contact templates at 390px and 1440px. Record the viewport and theme. Use the same settings after implementation.
- Keep a short checklist by phase and route. Work in small batches. After each batch run the relevant tests, inspect the rendered result, fix regressions and continue. If context runs short, save a local progress note outside public assets with completed routes, changed files, test results and exact next task. Resume from that note.
- Preserve the existing framework, URLs, deep links, SEO, metadata, prerendering, contact delivery, résumé download, search shortcuts, theme persistence and meaningful interactions. Reuse existing components and tokens. Avoid unnecessary dependencies, sweeping rewrites and edits to generated output.
- Keep Shervin’s first-person voice and Canadian English. Verify dates, titles, project status, team ownership and results from source material. Never fabricate metrics, screenshots, testimonials, adoption or technical fixes. Flag conflicts you cannot resolve. Keep verified figures in one shared data source where practical.

## Phase 1 — Fix shared usability and accessibility

1. Reproduce the homepage keyboard issue. Tab to “See my work”, press Enter, then Tab again. The old page scrolled to Selected work but returned keyboard navigation to the hero résumé link. Use a real fragment link, transfer focus to the destination heading with tabindex="-1" when needed, respect reduced motion, and account for sticky navigation. The next Tab must reach the first link in Selected work. Preserve Back, Forward and direct fragment loading. Test other section links and skip navigation.
2. Use one descriptive H1 per route, logical heading levels, native landmarks and accessible link names. Avoid duplicate tab stops for the same card destination. Keep the demo and code links independent, with no nested interactive elements. Ensure hover actions also work by keyboard and touch.
3. Target WCAG 2.2 AA. Measure text contrast in both themes, including orange text, muted metadata and interaction states. Aim for at least 4.5:1 for ordinary text and 3:1 for large text and essential UI graphics. Provide visible, unobscured focus indicators. Prefer 44px touch targets and meet applicable 24px minimum sizing or spacing rules.
4. Keep core content readable before hydration and if JavaScript fails. Avoid opacity-zero content waiting for scroll. Reduce decorative motion. Respect reduced motion and forced colours. Avoid unexpected layout shifts.
5. Preserve the warm off-white, burnt orange, near-black palette, type families, terminal details and dark theme. Avoid adding decorative widgets, busy backgrounds, badges on every item or unnecessary animation.

### Shared design targets

Use responsive design tokens and relative units. Adjust these starting values for the existing fonts and actual wrapping. Never shrink text to hit a page-height goal.

| Element               | Desktop                           | Mobile                             |
| --------------------- | --------------------------------- | ---------------------------------- |
| Name                  | 84–96px, tracking around -0.035em | 48–60px, relax tracking if cramped |
| Page heading          | 64–76px                           | 40–48px                            |
| Section heading       | 40–48px                           | 30–36px                            |
| Subheading            | 26–32px                           | 22–26px                            |
| Intro                 | 21–24px, 1.5 line height          | 18–20px                            |
| Body                  | 17–18px, 1.6–1.7 line height      | 16–18px                            |
| Metadata and code     | 13–14px metadata, 14–16px code    | Preserve legibility                |
| Major section spacing | 80–112px                          | 48–72px                            |

Use a page width around 1280px, prose around 68ch, introductions around 60ch and card descriptions around 50ch. Several introductions previously stretched across 1,252px. Keep diagrams and images wider. Use 8–12px between labels and titles, 16–24px between headings and copy, 24–32px card padding and 32–48px between related groups. Keep controls close to their content. Handle long URLs, code and tables without page-wide overflow.

## Phase 2 — Simplify navigation and the nine main pages

- [ ] **/** — Lead with Shervin Babaei, full-stack developer, location, availability and one primary “View selected work” link. Keep résumé and GitHub secondary. Suggested copy if still accurate: “I build web apps and developer tools with React, TypeScript, Python and Node.js. I like figuring out why software breaks and making it more reliable.” Show “Available May 2027 · Vancouver or Toronto” only if current. Tighten excessive hero height. Replace the dense metrics strip with three linked achievements covering the published extension, six-person client team and top-six hackathon finish. Feature only Traceback, Tu-Do and SignalDesk, then link to all projects. Show two articles on SkillMatch and Discord, a short AI workflow link, brief personal introduction and contact. Remove the nine-stage list and repository excerpt from home. Aim for roughly 30–40% less scrolling at the same viewport, subject to readability.
- [ ] **/projects** — Use “Projects”, a one-sentence intro and a responsive two-column grid collapsing to one. Make the first project identifiable before a large screenshot occupies the viewport. Show role, title, one-sentence purpose, readable crop, up to four key technologies and one obvious case-study link. Keep all 15 discoverable. Use compact rows for earlier projects. Add simple keyboard-accessible filters for All, Full-stack, Developer tools, Team projects and Experiments if supported by accurate metadata. Announce counts and provide reset.
- [ ] **/ai-workflow** — Lead with evidence of human judgement. Show the stalled agent, incomplete plan and local-versus-CI mismatch if verified. Avoid attributing a bug to AI without evidence. Summarize Define, Build, Verify, Release. Retain the nine stages, five examples, explorer, source links, model choices and benchmarks as optional depth. Preserve #explorer and open relevant disclosures for direct links.
- [ ] **/writeups** — Remove cumulative reading time. Keep per-article times. Replace project-name topic controls with accurate subject filters such as Backend, Frontend, AI, Testing and Infrastructure. Keep project names as context. Use concise previews.
- [ ] **/about** — Keep the photo, personality and roughly 80–100 introductory words. Prioritize leadership, hackathon result, merged Crawlee contribution and resolved client issues. Group verified skills by Frontend, Backend, Data and Engineering. Replace the raw commit feed with selected contributions and a GitHub link. Retain three concise FAQs on roles, location and problem solving. Preserve useful history behind an optional link.
- [ ] **/resume** — Preserve HTML and PDF access. Add real whitespace or separators between adjacent project names, descriptions, roles and technologies. Verify copied text, assistive reading order, print layout and ownership wording.
- [ ] **/contact** — Prioritize email and keep form width around 560–640px. Match required indicators and native semantics to real validation rules. Associate errors with fields, focus the first invalid field, retain entered values, announce submission states and test with mocked responses.
- [ ] **/lab** — Explain that the demo uses 10 requests while the original app used 50 if confirmed. Preserve the two-visitor comparison and live announcements. Offer untimed operation or manual advance, persistent results and reset. Verify both modes.
- [ ] **/how-its-built** — Shorten prose. Link verified CI evidence and report dated measurements with conditions only when available. Remove unsupported guarantees.

Use Work, About, Engineering, Contact and Resume in the main navigation. Group Writing, AI Workflow, Lab and How it’s built under an accessible Engineering disclosure. Use a native button, expanded state, ordinary links, Escape and predictable focus return. Keep search and theme easy to find. On small screens prioritize identity, résumé and menu. Keep footer links and a direct contact route.

## Phase 3 — Improve all 15 case studies

Use shared templates with different levels of detail. Start with purpose, owner, status, timeline, actions and one readable product example. Follow with the problem, personal contribution, two or three decisions, results, trade-offs and next step. Put long implementation excerpts and methodology behind accessible disclosures. Consolidate “Jump to” and “On this page” into one responsive contents navigation. Omit it for short pages. Keep related writing, source, demos and next-project links. Disclose sign-in requirements, prerecorded examples and sample-data limits before users click.

Use real screenshots, meaningful crops, concise alt text, captions and accessible enlargement with Escape and focus return. Give diagrams a text equivalent. Include captions and transcripts for relevant videos where source material is available. Report missing assets honestly.

### Flagship pages

- [ ] **/work/traceback** — Explain local error diagnosis in plain English before technical terms. Show one input and explanation. Present verified results once. Audit figures were 174/186 detected, 135/137 exact exception types, 131/134 exact categories and 38/40 automated model checks. Preserve different denominators, 12 misses and four fingerprint collisions. Separate automated checks from human evaluation. Clarify extension prerequisites and demo limitations.
- [ ] **/work/tu-do** — Show agreement → staff review → calendar. Surface team of six, 35 of 74 merged PRs authored and seven client issues resolved if verified. Distinguish personal and team work. Explain browser-only storage and lack of cross-device sharing early if still true. Describe delivery status accurately.
- [ ] **/work/signaldesk** — Show one actual example of agreement and disagreement before the pipeline. Explain uncertainty and why the app avoids declaring a winner.

### Supporting pages

- [ ] **/work/network-growth-assistant** — Show pending → accepted with a no-account preview. Explain the counting rule once.
- [ ] **/work/skillmatch** — Show two people competing for one seat, the fix and proof. Separate remaining review limitations from resolved registration issues.
- [ ] **/work/gitscribe** — Highlight the 24-hour constraint, top-six finish and Shervin’s authentication and navigation work.
- [ ] **/work/thinkboard** — Centre the interactive comparison. Reuse the lab and align original versus simulated limits across all references.
- [ ] **/work/linklocker** — Add a compact, accurate deployment diagram and explain the single-server trade-off.
- [ ] **/work/discord-ai-bridge** — Show a before-and-after timeline of bot responsiveness during a model request.

### Compact archive pages

- [ ] **/work/jicnic** — Demonstrate two participants seeing a vote update.
- [ ] **/work/ollama-rag** — Show a verified question, retrieved excerpt and answer. Distinguish planned citations from shipped features.
- [ ] **/work/tic-tac-toe-minimax** — Explain one move and the verified 1,200-game results.
- [ ] **/work/warriors-path** — Explain save behaviour accurately. If the premature success message remains, flag the project fix and regression test as follow-up.
- [ ] **/work/job-application-tracker** — Show one short CLI session and the persistence decision.
- [ ] **/work/jinterest** — Demonstrate undo, redo and persistence. Mention the memory trade-off.

## Phase 4 — Edit all nine articles

Preserve technical accuracy, source links, dates and corrections. Give each a concise opening covering the problem and finding, reading time, scannable headings and one useful illustration or example where appropriate. Avoid duplicating the entire case study.

- [ ] **/writeups/skillmatch-attend-race-condition** — Add a two-user timeline and highlight the verified fix.
- [ ] **/writeups/one-blocking-call-froze-my-bot** — Feature prominently. Explain the symptom before the event loop.
- [ ] **/writeups/tu-do-theme-switching-at-random** — Compare the two storage keys and explain migration.
- [ ] **/writeups/when-two-outlets-give-different-numbers** — Open with a captured comparison.
- [ ] **/writeups/sliding-window-rate-limiting** — Link the interactive lab and clarify the two budgets.
- [ ] **/writeups/stopping-an-ai-from-inventing-facts** — Show an accepted and rejected example using verified or clearly labelled illustrative data.
- [ ] **/writeups/sign-in-behind-a-proxy** — Add a simple infrastructure diagram.
- [ ] **/writeups/fetching-links-you-dont-trust** — Start with a plain-language summary and make the existing explanation easier to scan.
- [ ] **/writeups/engineering-with-ai-beyond-code-generation** — Focus on the Traceback experience and link to the general workflow instead of repeating it.

## Phase 5 — Verify, repair and deliver

- Run formatting, lint, type checks, unit tests, integration tests and a production build using available project commands. Add regression coverage for the fixes. Never disable failing checks to obtain a pass.
- Crawl all current routes in light and dark modes. Check status, unique titles, a single visible H1, landmarks, image alternatives, internal anchors, résumé links, unexpected console errors and horizontal overflow. Run automated accessibility checks where supported. Verify old deep links and navigation history.
- Inspect representative templates at 320, 390, 768, 1024 and 1440px. Check text zoom at 200%, narrow reflow, keyboard-only use, reduced motion, high contrast, slow loading and reading without JavaScript. Review actual screenshots for clipping, tiny images, tight tracking, awkward wrapping, spacing and obscured focus. Fix issues and rerun.
- Test search with “Tu-Do”, Escape and focus restoration. Test the mobile menu, filters, disclosures, image viewer, skip link, homepage CTA, theme persistence, form states and lab. Record manual NVDA and VoiceOver checks as pending if unavailable.
- Preserve responsive images, dimensions, self-hosted fonts and route splitting. Defer below-fold media and heavy widgets. Avoid eagerly fetching all routes on constrained connections. Compare representative production pages under the same conditions. Aim for Lighthouse performance 90+ and accessibility 100 where measurable. Target field LCP ≤2.5s, INP ≤200ms and CLS ≤0.1 at the 75th percentile. Distinguish lab results from real-user metrics. Never infer WCAG conformance from a score.
- Review the final diff for accidental content loss, unverified claims, unnecessary dependencies and unrelated edits. Deliver changed code and tests, a concise change summary, route checklist, commands and results, before/after evidence, and remaining manual checks. Clearly separate implemented, verified, blocked and deferred items. Do not claim a fix in an external project from a portfolio copy change.
