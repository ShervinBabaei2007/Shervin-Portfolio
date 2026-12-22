# Writing audit for shervin-babaei.me

Audit date: 16 December 2026  
Scope: all 36 routes in the current source build (9 static pages, 15 case studies, 11 writeups, 404), plus the documentation explorer section, résumé variants, shared navigation, cards, footer, buttons, captions and form copy.  
Method: I read the router, sitemap, content files, page components and the local prerender, then checked the live site. I did not change repository source files.  
Source of truth: the current repository source and local prerender. The live site is out of date on several pages, so the audit notes those differences separately. Apply the edits to the source files listed.

---

## Read this first: the live site is older than the repo

This is the highest-impact issue on the site, but it is a deployment problem, not a copy edit. Several live pages show old facts that contradict the current source. Recruiters may see the old version.

| Route             | What the live site shows                                                                                                                                                                           | What the current source shows                                                                                                  |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `/`               | Older hero line (“Full-stack developer who goes down the stack”), four selected projects (SignalDesk, Network Growth Assistant, SkillMatch, GitScribe), “All 7 writeups”, 13 projects, older stats | Hero “Full-stack developer in Vancouver.”, featured Traceback, then Tu-Do and SignalDesk, “All 11 writeups”, “All 15 projects” |
| `/projects`       | Title “Everything I’ve built”, 14 projects, no Traceback                                                                                                                                           | Title “Projects”, “Fifteen projects…”, 15 cards including Traceback                                                            |
| `/writeups`       | 8 writeups, 7 projects, reading-minutes stat                                                                                                                                                       | 11 writeups, 8 projects, no minutes stat; 3 newer writeups exist at direct URLs but are missing from the index                 |
| `/about`          | Older layout (“I keep following the request…”, Story / Tools / Quick answers)                                                                                                                      | Current layout: achievements, How I think, Selected contributions, Technical toolkit, 8 Quick answers                          |
| `/resume`         | Older résumé: SkillMatch “Apr 2025 – May 2025”, “1,500+ automated unit and E2E tests”, “GPA: 88%”, no variants                                                                                     | Three variants; SkillMatch “Apr – May 2026”, 1,564 unit tests plus 305 database tests, “88% average”                           |
| Footer            | Varies by cached page: “Open to full-time developer roles in Vancouver or Toronto” and “Available May 2027”                                                                                        | `availabilityLine()` says “Based in Vancouver. Seeking full-time developer roles. Open to relocation across Canada.”           |
| `/work/gitscribe` | “At a glance” leaves Key decision blank                                                                                                                                                            | Key decision is present in source                                                                                              |
| Writeups index    | Does not list `engineering-with-ai-beyond-code-generation`, `tu-do-hidden-required-fields` or `tu-do-client-testing-fixes`                                                                         | All 11 are included                                                                                                            |

**Action:** rebuild from the current source and redeploy. Then recheck those pages, and the three direct writeup URLs, on the live domain. No rewrite makes a stale deploy correct.

---

## Five highest-impact edits

### 1. Show “My part” on every flagship project card

**Routes:** `/` and `/projects`  
**Source files:** `src/components/shared/WorkCard.tsx` (card logic), `src/components/home/WorkSection.tsx` (home cards)  
**Problem:** The featured Traceback card shows “My part”, but the two other home cards (Tu-Do and SignalDesk) are `brief`, so their ownership lines are hidden. Every card on `/projects` gets `meta`, which also hides the “My part” line. A recruiter can see the project name and description but not what you owned.

**Original excerpt (`WorkCard.tsx`):**

```tsx
{
  !brief &&
    !meta &&
    (project.signal ? (
      <p className="m-0 max-w-[52ch] text-control leading-normal text-foreground">
        <span className="font-semibold">My part:</span> {project.cardPart ?? project.signal.ownership}
      </p>
    ) : (
      <p className="m-0 text-control leading-normal text-foreground">{project.cardProof ?? project.result}</p>
    ))
}
```

**Paste-ready replacement:**

```tsx
{
  project.signal
    ? (!brief || project.cardPart) && (
        <p className="m-0 max-w-[52ch] text-control leading-normal text-foreground">
          <span className="font-semibold">My part:</span> {project.cardPart ?? project.signal.ownership}
        </p>
      )
    : !brief && <p className="m-0 text-control leading-normal text-foreground">{project.cardProof ?? project.result}</p>
}
```

The existing copy in `src/data/projects.ts` is already ready to show:

- Tu-Do: “I built the step where staff check each suggested task before it reaches the calendar.”
- SignalDesk: “I built all of it, from the pipeline that groups and compares reports to the React dashboard.”
- Traceback (already visible): “I designed the deterministic pipeline and benchmark, built the web app and VS Code extension, and shipped v1.2.0.”

**Why it reads better:** A recruiter sees what you owned in the first few seconds, before opening a case study.

---

### 2. Rewrite the About intro in the first person and put proof before philosophy

**Route:** `/about`  
**Source file:** `src/pages/AboutPage.tsx`

**Original excerpt (lead and three paragraphs):**

> I'm Shervin, a full-stack developer based in Vancouver with a curiosity for what happens beneath the interface.
>
> I enjoy building applications end to end, understanding the systems that power them, and solving the problems that aren’t immediately visible. My work spans frontend development, backend architecture, databases, security and automated testing.
>
> I was Development Lead on a real client project, contributed to open-source software, and built applications that have taught me as much about engineering decisions as they have about code.
>
> I’m graduating from BCIT in May 2027 and looking to join a team that values thoughtful engineering, collaboration and continuous improvement.

**Paste-ready rewrite:**

> I'm Shervin, a full-stack developer in Vancouver. I like finding out why something broke, fixing the rule behind it, and writing down what I changed.
>
> I'm finishing BCIT's Diploma in Full-Stack Web Development in May 2027 with an 88% average. I build with React, TypeScript, Python and Node.js, and I test the parts that are easy to get wrong: capacity checks, database permissions, and keyboard access.
>
> On Tu-Do, a six-person BCIT team built a sponsorship tracker for the Tri-Cities Chamber of Commerce. I was one of the three developers: I set up the team's first unit tests, wrote 35 of the team's 75 merged pull requests, and fixed all seven issues from client testing.
>
> I shipped Traceback v1.2.0 to the VS Code Marketplace, wrote the link-safety check in Network Growth Assistant, and fixed a merged documentation bug in Crawlee. I'm looking for a full-time developer role in Vancouver, ideally full-stack or backend, where code review is part of the routine.

**New section order for the whole page:** Hero → Engineering in practice → Selected contributions → How I think → Technical toolkit → Quick answers. Renumber the section headings to match.

**Why it reads better:** The old opening lists qualities any candidate could claim; the rewrite gives specific projects, numbers and a clear role, and the reordered page shows evidence before principles.

---

### 3. Use one Tu-Do title and contribution story everywhere

**Routes:** `/`, `/about`, `/resume`, `/work/tu-do`  
**Source files:** `src/data/projects.ts`, `src/components/home/Hero.tsx`, `src/pages/AboutPage.tsx`, `src/components/about/QuickAnswers.tsx`, `src/data/resume.ts`

**Problem:** The same project is described two different ways:

- `src/data/projects.ts`: `role: 'Developer, six-person team',` and “I was one of the three developers”
- `Hero.tsx`, `AboutPage.tsx`, `QuickAnswers.tsx`, `resume.ts`: “Development Lead” / “led development”

There is also a count problem in `src/data/projects.ts`:

> Set up how the team worked: a phased plan with one branch per person so four of us could build in parallel, a PR template that keeps the docs current, shared Claude Code rules that block pushes to main and reads of .env files, and Vitest with the first 46 unit tests.

**Paste-ready fix (count, regardless of title):**

```ts
'Set up how the team worked: a phased plan with one branch per developer, a PR template that keeps the docs current, shared Claude Code rules that block pushes to main and reads of .env files, and Vitest with the first 46 unit tests.'
```

**Then pick one title and use it everywhere.** Do not mix the two.

- **If “Development Lead” was the agreed team or client title**, keep it in the hero, About, Quick answers and résumé, and change only `projects.ts`:
  ```ts
  role: 'Development Lead, six-person team',
  ```
- **If it was not a formal title**, remove “Development Lead” from all four places:
  - `Hero.tsx` achievement: `value: 'Developer'`, `detail: 'Six-person team · Tri-Cities Chamber'`
  - `resume.ts`: `role: 'Developer, BCIT client project'`; in the summary change “and was Development Lead on a six-person client project” to “and contributed to a six-person client project”; in the Tu-Do bullet change “Development Lead on a six-person BCIT client team” to “Developer on a six-person BCIT client team”
  - `QuickAnswers.tsx`: change “as Development Lead on Tu-Do” to “as one of three developers on Tu-Do”
  - `AboutPage.tsx` achievement card: `value: 'Developer'`, `label: 'Client project'`
  - Keep the About intro from edit #2, which avoids the title and states the PR count.

**Why it reads better:** One role and one contribution story across the site eliminates a contradiction that a recruiter or interviewer will notice.

---

### 4. Reorder the AI workflow page so a real failure comes before the framework

**Route:** `/ai-workflow`  
**Source files:** `src/pages/AIWorkflow.tsx`, `src/components/ai-workflow/*`, `src/data/ai-workflow/case-studies.ts`

**Original excerpt (`AIWorkflow.tsx` hero lead):**

> I use AI to explore solutions, accelerate development and investigate bugs. I define the requirements, review changes and verify what ships.

**Paste-ready rewrite:**

> I use AI to draft code, tests and docs, and I still own what ships. This page shows three times that went wrong on Traceback, what I checked, and what I changed.

**New section order:** Hero → Engineering judgement (`#corrections`; open with “A local agent stayed busy without making progress”) → Verification (`#verification`) → Project examples (`#projects`) → Overview (`#overview`; rename to “How the workflow works” or leave it as a short summary) → Technical documentation (`#explorer`). Update `pageLinks`, the section tabs and the numbered headings to follow that order.

**Also verify and fix the test count in `src/data/ai-workflow/case-studies.ts`:**

Original:

```ts
outcome:
  'Commit 9cf7582 fixed the issue. All 42 extension tests pass on Node 22 and Node 26, and CI is green again.',
```

If the current Traceback extension suite has 55 tests (as `src/data/facts.ts` and the Traceback case study say), rewrite to:

```ts
outcome:
  'Commit 9cf7582 fixed the issue. All 55 extension tests pass on Node 22 and Node 26, and CI is green again.',
```

If 42 is the correct count on commit `9cf7582`, keep 42 and change the 55 elsewhere to explain that it was the count before v1.2.0. Do not leave both numbers unexplained.

**Why it reads better:** A reader sees a concrete failure and your response before being asked to learn a four-stage framework, and the page stops repeating abstract framing before the evidence.

---

### 5. Make the homepage hero and About preview concrete

**Route:** `/`  
**Source files:** `src/components/home/Hero.tsx`, `src/components/home/AboutSection.tsx`

**Hero intro — original:**

> I build web apps and developer tools with React, TypeScript, Python and Node.js. I like figuring out why software breaks and making it more reliable.

**Paste-ready rewrite:**

> I build web apps and developer tools with React, TypeScript, Python and Node.js. I shipped Traceback, a VS Code extension that explains Python and JavaScript errors without sending code off your machine.

**Availability pill — original:**

```ts
const availability = 'Vancouver-based · Open to relocation · Available May 2027'
```

**Paste-ready rewrite:**

```ts
const availability = 'Vancouver-based · Open to relocation across Canada · Graduating May 2027'
```

**About preview — original:**

> I’m Shervin, a full-stack developer based in Vancouver. I value clear communication, honest progress updates, and code a teammate can pick up.

**Paste-ready rewrite:**

> I’m Shervin, a full-stack developer in Vancouver. I build web apps and developer tools, and I write up the bugs I find along the way — like the two browser storage keys that made Tu-Do’s theme flip.

**Why it reads better:** The homepage gives a recruiter a shipped product and a specific debugging story instead of three claimed habits, and “Graduating May 2027” matches the rest of the site’s availability wording.

---

## Page-by-page edit plan

### Homepage — `/` — Light edit

**Source files:** `src/pages/HomePage.tsx`, `src/components/home/Hero.tsx`, `src/components/home/WorkSection.tsx`, `src/components/home/AIWorkflowSection.tsx`, `src/components/home/WriteupsSection.tsx`, `src/components/home/AboutSection.tsx`  
**Why Light edit:** The page structure and strongest lines already work. It needs ownership lines on the cards, one concrete hero detail and a consistent AI call to action.

- Apply edits #1 and #5 above.
- **CTA consistency.** In `src/components/home/AIWorkflowSection.tsx`:
  - Original: `Explore my workflow`
  - Paste-ready rewrite: `See how I build with AI`
  - Why: it says what the reader gets and matches the wording on the About page and Quick answers.
- **Section numbering.** The page currently reads “01 Selected work”, then an unnumbered “How I build with AI” band, then “02 Writing” and “03 About”. Either move the AI band after About, or number it 02 and shift Writing to 03 and About to 04. Pick one so the numbers do not skip.
- **Keep:** “Selected work”, the featured Traceback card, “All 15 projects”, “What broke, why it happened, and what I changed.”, the two featured writeup cards, “I caught three gaps before release.”, and the footer CTA “Have an interesting problem?”
- **Live caveat:** the live homepage is stale; see “Read this first”.

### About — `/about` — Rewrite (opening and order only)

**Source files:** `src/pages/AboutPage.tsx`, `src/components/about/QuickAnswers.tsx`  
**Why Rewrite:** The first four blocks are generic and put principles before proof. The rest of the page is strong and should stay.

1. Apply edit #2 (opening and section order) and the Tu-Do title choice from edit #3.
2. **Quick answers — deadline claim.** In `src/components/about/QuickAnswers.tsx`:
   - Original: `lead: 'Yes, on fixed dates with a team.',`
   - Paste-ready rewrite: `lead: 'I’ve shipped to a team deadline: SkillMatch in four weeks, GitScribe in 24 hours, and Tu-Do at the end of a BCIT term.',`
   - Why: it replaces a one-line yes with three checkable results.
3. **Habit claim about AI.** In `src/pages/AboutPage.tsx`:
   - Original: `I use AI as an engineering tool, not as the author of my work: I set requirements and constraints, keep context in repository files, review and correct generated changes, and verify results before release.`
   - Paste-ready rewrite: `I use AI as an engineering tool, not as the author of my work. On Traceback, that meant writing the requirements first, then catching an incomplete audit and a Node 22-only test failure before release. I set the constraints, review the changes, and verify the result.`
   - Why: one named project and two real incidents make the claim verifiable instead of self-descriptive.
4. **Keep:** the title “When something works, I still want to know why.”, the achievement cards (once the Tu-Do title is fixed), Selected contributions and all six Pull request descriptions, Technical toolkit, the portrait alt text, and all other Quick answers.
5. **Habit claims to check:** “I want to understand the systems behind the tools I use” and “A feature working once isn’t enough” already link to evidence. If you keep “I read the relevant code and restate the problem” style claims on the AI workflow page, add the named artifact there too (see Facts to verify).

### Contact — `/contact` — Light edit

**Sources:** `src/pages/ContactPage.tsx`, `src/components/shared/ContactForm.tsx`  
**Why Light edit:** The page is direct and complete. Two small details are inaccurate or redundant.

1. **Résumé link label.** The card says “PDF”, but the link opens the résumé page, not a PDF.
   - Original (`ContactPage.tsx`): `detail: 'Full-Stack, Backend or Frontend PDF',`
   - Paste-ready rewrite: `detail: 'Full-Stack, Backend or Frontend versions',`
   - Why: the label now matches where the link actually goes.
2. **Form intro.**
   - Original (`ContactForm.tsx`): `All fields are required. * marks a required field.`
   - Paste-ready rewrite: `All fields are required.`
   - Why: every field is already marked required, so the second sentence repeats the first.
3. **Keep:** the hero “Have an interesting problem?”, the `availabilityLine()` lead, “Or send a message”, the labels Name / Email / Topic / Message, the topic choices, “Sent straight to my inbox. I reply within two business days.”, the email/copy button, the Vancouver clock and the form success/error messages.

### Résumé — `/resume` — Light edit

**Source files:** `src/data/resume.ts`, `src/pages/ResumePage.tsx`, generated PDFs in `public/`  
**Why Light edit:** The three one-page variants are clear and specific. Fix the Tu-Do title, one incomplete sentence and one vague variant note.

1. Apply the Tu-Do title choice from edit #3 across all three variants.
2. **Open-source line.** In `src/data/resume.ts`:
   - Original: `text: 'corrected keepAlive stop() draining docs; merged by maintainers.',`
   - Paste-ready rewrite: `text: 'Fixed the keepAlive stop() draining docs; merged by maintainers.',`
   - Why: a complete verb phrase reads better than a lowercase fragment.
3. **Full-stack variant note.**
   - Original: `note: 'Default portfolio resume, full-stack breadth',`
   - Paste-ready rewrite: `note: 'Best all-round version; use this unless a role asks for backend or frontend focus.',`
   - Why: it tells the reader when to choose this version instead of describing it.
4. **After editing:** regenerate the three PDFs (`npm run resume:pdf`) so the page and PDFs stay word for word.
5. **Keep:** “All three are one page. Full-Stack Developer is the default.”, the project bullets and metrics, the skills lines, and the one-page layout.
6. **Verify before publishing:** the live PDF/page is stale (“Apr 2025 – May 2025”, “GPA: 88%”, “1,500+ tests”), and the source uses “Award:” for the Hack the Break placement. See Facts to verify.

### Projects archive — `/projects` — Light edit

**Sources:** `src/pages/ProjectsPage.tsx`, `src/components/shared/WorkCard.tsx`, `src/data/projects.ts`  
**Why Light edit:** The filters, counts and card structure work. The cards just hide your ownership, and the lead can be more concrete.

1. Apply edit #1 so every card shows “My part”.
2. **Lead.**
   - Original: `Fifteen projects, from client apps to developer tools, each with the code and the story behind it.`
   - Paste-ready rewrite: `Fifteen projects I built alone or with a team, from a client sponsorship tracker to a VS Code extension. Each has a case study and a source link.`
   - Why: the range is now concrete, and the sentence says who built them.
3. **Keep:** the title “Projects”, the filters, “Showing all 15 projects.”, the flagship-first order, the “More projects” and “Earlier projects” sections, and the closing GitHub link.
4. **Check:** Tu-Do is categorised as `Frontend`, so it does not appear under `Full-stack`; decide whether that is the label you want (see Facts to verify).

### Writing index — `/writeups` — Light edit

**Source files:** `src/pages/WriteupsIndexPage.tsx`, `src/data/notes.ts`  
**Why Light edit:** The index is clean and scannable. The lead should describe the article structure you actually use, and one card preview is truncated by the teaser logic.

1. **Lead.**
   - Original: `Each writeup starts from real code in one of my projects, explains what it actually does, and ends with what I would change.`
   - Paste-ready rewrite: `Each writeup starts with a bug, a surprising result, or a decision from one of my projects. I explain what happened, what I changed, and how I checked it.`
   - Why: it matches the symptom-first structure of the strongest articles and uses first person.
2. **Card preview for `sign-in-behind-a-proxy`.** The index shows only the first sentence of each summary, so this summary currently previews as “LinkLocker runs behind Nginx.” Change it in `src/data/notes.ts`:
   - Original: `'LinkLocker runs behind Nginx. That one fact touches the rate limiter, the secure cookie, and the Google callback address. Here is why each setting exists.'`
   - Paste-ready rewrite: `'LinkLocker runs behind Nginx, and that one fact touches the rate limiter, the secure cookie, and the Google callback address. Here is why each setting exists.'`
   - Why: the card now shows the full setup instead of a four-word sentence.
3. **Keep:** “Writing”, the writeups/projects totals, the subject filters, the month grouping, the “Featured” badges and the reading times.

### AI workflow — `/ai-workflow` — Rewrite (structure and opening only)

**Sources:** `src/pages/AIWorkflow.tsx`, `src/components/ai-workflow/*`, `src/data/ai-workflow/*`  
**Why Rewrite:** The evidence is strong, but the page leads with a framework and repeats itself across five sections. The technical excerpts should stay.

1. Apply edit #4 (hero lead, new section order and the 42/55 test-count fix).
2. **Keep:** “Three real mistakes I caught, and how I handled them.”, the agent-loop story, the verification states and seven-layer table, the project examples, the benchmark caveats, the nine-stage workflow, the skills and agents lists, the model-selection dimensions, the security controls and the Documentation explorer excerpts.
3. **Documentation explorer:** It is a section (`#explorer`) inside this page, not a separate route. Keep the quoted repository documentation as written; do not paraphrase source excerpts.
4. **Trim:** once the page opens with the cases, avoid repeating the same benchmark caveat in the overview, verification and explorer sections. One full explanation plus links is enough.
5. **Habit claims to illustrate:** see Facts to verify for the specific sentences that still need one named example or link.

### Rate-limiter lab — `/lab` — Light edit

**Sources:** `src/pages/LabPage.tsx`, `src/components/shared/RateLimiterDemo.tsx`  
**Why Light edit:** The interactive demo and story are good. The hero uses a habit claim where it could set up the experiment.

1. **Hero lead.**
   - Original (`LabPage.tsx`): `Break the assumption. I learn fastest when a system disagrees with me, so here's one mistake you can reproduce yourself.`
   - Paste-ready rewrite: `In ThinkBoard, I gave every visitor the same Redis rate-limit key. One busy visitor could spend everyone else's request budget. Send the requests below to see it happen, then switch to one key per visitor.`
   - Why: it explains the bug and the action before asking the visitor to click, and it replaces a habit claim with a concrete failure.
2. **Keep:** “Rate-limiter lab”, “ThinkBoard · interactive”, the manual-clock hint, the labels “One shared key” and “One key per visitor”, “The assumption that failed”, “What changed in my model”, and the closing line “The interesting part isn't the mistake. It's being able to reproduce it, explain the system behind it, and ship the better design.”

### How this site is built — `/how-its-built` — Keep

**Source file:** `src/pages/BuiltPage.tsx`  
**Why Keep:** It is specific, honest about trade-offs and uses measured numbers. Only re-measure the bundle after any code changes and update “130.1 KB gzip” and the budget line if they move. Keep the `I` inspect-mode instruction and the alt text.

### 404 — `/404` — Keep

**Source files:** `src/pages/NotFoundPage.tsx`, `scripts/prerender.mjs`  
**Why Keep:** “This page doesn't exist.”, “The link may be old, or the address may have a typo.”, “Go to the home page” and the four straight links are direct and useful. No rewrite needed. Not in `sitemap.xml`; that is correct.

---

## Project case studies

All 15 case studies use `src/data/projects.ts` for copy and `src/pages/CaseStudyPage.tsx` for the shared layout (“At a glance”, “What I built”, “The trade-off”, “Known limitations”, etc.). Where a case study page already has a strong example, keep it.

### Traceback — `/work/traceback` — Light edit

**Source:** `src/data/projects.ts`  
**Why Light edit:** This is the strongest case study on the site: the example, fingerprint explanation, tests, benchmarks and trade-off all do their jobs. Only reconcile the missed-error count with the writeup.

**Fact check first:** the writeup `engineering-with-ai-beyond-code-generation` says ten false negatives came from Python `ExceptionGroup` traces, one from a Node `uncaughtException` ENOENT format and one from a truncated log. The case study says “9 of them Python ExceptionGroup traces”. Check the committed report; then make both pages agree.

**If the report says 10**, change the `learned` field in `src/data/projects.ts`:

- Original:
  > A benchmark is only useful when it reports what failed. The committed report lists the 12 missed errors, 9 of them Python ExceptionGroup traces, and the four fingerprint collisions, which turned into clearer next steps than a single pass rate would have. Measuring the model separately from the deterministic pipeline also made the product rule easy to defend: determinism decides, and the model only explains.
- Paste-ready rewrite:
  > A benchmark is only useful when it reports what failed. The committed report lists 12 missed errors: 10 Python ExceptionGroup traces, one Node uncaughtException ENOENT trace and one intentionally truncated log. It also lists four fingerprint collisions, which turned into clearer next steps than a single pass rate would have. Measuring the model separately from the deterministic pipeline also made the product rule easy to defend: determinism decides, and the model only explains.
- Why: it gives the specific split a reader can check instead of repeating one category count.

**Keep:** the subtitle, “One error in, one explanation out”, “The problem”, the fingerprint section, the code snippet, “What the tests prove”, the benchmarks, screenshots and “Outcome and trade-off”.

### Tu-Do — `/work/tu-do` — Light edit

**Source:** `src/data/projects.ts` and the shared files in edit #3  
**Why Light edit:** The case study opens with a real client problem and shows your owned step clearly. The only writing issues are the role title and the “four of us” line.

1. Apply edit #3 (title and branch count).
2. **Keep:** the client problem (“Chamber staff tracked sponsor payments and promises by hand…”), “Agreement → staff review → calendar”, “Who built what” in the example, the screenshot points, “Our unit tests passed while staff still hit bugs…”, the trade-off about browser storage, and the honest outcome (“We have no usage or time-saved figures from the Chamber yet.”).
3. **Check:** “All data is stored in the browser” in limitations still matches the demo, which skips Auth.js sign-in. Keep that distinction.

### SignalDesk — `/work/signaldesk` — Light edit

**Source:** `src/data/projects.ts`  
**Why Light edit:** The problem, “No winner” rule, claim comparison and trade-off are specific and useful. One evidence line names the wrong module.

1. **Evidence name.** The code shown below is `backend/app/netguard.py`, not Network Growth Assistant’s `safe-fetch.ts`.
   - Original: `evidence: 'A live app, a public repository with CI, and the safe-fetch source shown below.',`
   - Paste-ready rewrite: `evidence: 'A live app, a public repository with CI, and the netguard.py source shown below.',`
   - Why: the label now matches the file the reader is about to see.
2. **Keep:** “Agreement and disagreement side by side”, “No winner”, the pipeline walkthrough, the DNS rebinding story, “When a tool compares sources, the honest part is what it refuses to say.”, the 5% tolerance explanation, and “Built solo in nine days, with 332 automated tests…” (then verify 332 in Facts to verify).

### SkillMatch — `/work/skillmatch` — Light edit

**Source:** `src/data/projects.ts`  
**Why Light edit:** “Two people, one last seat” is memorable, and the writeup explains the fix. The “Key decision” currently mixes capacity with a MongoDB keepalive, and the outcome does not say which change is only in your fork.

1. **At a glance — Key decision.**
   - Original: `'Protect every write route (attend, review, host) with JWT middleware, and keep MongoDB warm with a keepalive ping so the first request of the day is less likely to stall.'`
   - Paste-ready rewrite: `'Treat workshop capacity as a server rule, not only a disabled button. In my fork, I made the attend route atomic and added a test that fires eight requests at one seat.'`
   - Why: it names the decision that makes the project memorable and states where the fix lives.
2. **Outcome.**
   - Original: `'Shipped registration, reviews and workshop publishing, with the Express routes behind them, on a live marketplace.'`
   - Paste-ready rewrite: `'Shipped registration, reviews and workshop publishing on the live team marketplace. Later, in my fork, I made the attend route atomic and added the backend’s first tests.'`
   - Why: a recruiter can tell what the team shipped from what you did afterwards in your own copy.
3. **Keep:** “Two people, one last seat”, the read-then-write explanation, the `$convert` code snippet, the 8-request test in the writeup, the owner-check bug, and the honest “Remaining limitation” about reviews.
4. **Verify:** confirm that “in my fork” is accurate and whether the team repo or live app ever received the fix (see Facts to verify).

### Network Growth Assistant — `/work/network-growth-assistant` — Keep

**Source:** `src/data/projects.ts`  
**Why Keep:** It explains the invitation rule, row-level security, the safe-fetch checks, the tests and the limits in plain language. The ownership and outcome lines are already concrete. Do not touch the security explanation or the test numbers; just verify the test counts and “no hosted CI” statement before any rebuild.

### GitScribe — `/work/gitscribe` — Light edit

**Source:** `src/data/projects.ts`  
**Why Light edit:** The 24-hour constraint and your sign-in contribution are clear. One bullet makes a claim nobody can check.

1. **What I built — third bullet.**
   - Original: `'Kept the front end merging cleanly in a shared repo with several teammates pushing during a 24-hour sprint.'`
   - Paste-ready rewrite: `'Worked in the shared repo while teammates pushed during the 24-hour sprint; my changes were the sign-in card, navigation bar and profile screens.'`
   - Why: it replaces an unverifiable claim with the actual work, matching the first two bullets.
2. **Keep:** “24 hours, top six of 36”, the Auth0 trade-off, “In a 24-hour build, the useful contribution is often removing friction at the edges…”, the limitations and the sign-in screenshot caption.
3. **Check:** the “UI/UX lead” role and the live page’s blank Key decision (the source has one).

### ThinkBoard — `/work/thinkboard` — Light edit

**Source:** `src/data/projects.ts`  
**Why Light edit:** The lab connection is strong, but “At a glance” starts with “My part” and has no Problem row, and the `why` section repeats the overview.

1. **Add a Problem row before My part.**
   - Original:
     ```ts
     signal: {
       ownership: 'React UI, Express CRUD API, MongoDB model, and Redis rate-limit middleware.',
     ```
   - Paste-ready rewrite:
     ```ts
     signal: {
       problem:
         'A notes API needs a limit so one busy visitor cannot use up the request budget or overload the app for everyone else.',
       ownership: 'React UI, Express CRUD API, MongoDB model, and Redis rate-limit middleware.',
     ```
   - Why: every flagship’s “At a glance” should answer “what was the problem?” in the same order.
2. **Remove the duplicate `why` field.**
   - Original: `why: 'I wanted a small app where I owned every layer, so I could follow a single request from a button click to the database and back.',`
   - Paste-ready fix: delete that field (or delete the second overview paragraph instead). The overview already says, “I built every part myself so I could follow one action all the way from a button click to the database and back.”
   - Why: one idea should not take two sections.
3. **Keep:** “One limiter, two budgets”, the IP-key fix, the lab link, and the honest limitation about shared IPs.

### LinkLocker — `/work/linklocker` — Light edit

**Source:** `src/data/projects.ts`  
**Why Light edit:** The two-person split on the project is more specific than a generic overview, and “I built the app” overstates it.

1. **Overview.**
   - Original: `'It was a two-person course project. I built the app and the sign-in, and my teammate set up the server it runs on, so it is really online.'`
   - Paste-ready rewrite: `'It was a two-person course project. I built the shortener UI and Express routes, plus Google sign-in; my teammate set up the Azure VM, Nginx and HTTPS.'`
   - Why: it matches the 15-of-49 commit split and names what each person actually owned.
2. **Keep:** the proxy/sign-in example, “One server, two doors”, the limitation about Milestone C and test accounts, and the link to the proxy writeup. Verify Milestone C status before publishing.

### Discord AI Bridge — `/work/discord-ai-bridge` — Keep

**Source:** `src/data/projects.ts`  
**Why Keep:** This is a model case study: the symptom comes first (“while the model worked, the bot answered nobody”), the cause is one blocking call, the trade-off is stated honestly, and “What is still wrong” lists real limits. The card and writeup are already consistent. Do not rewrite this one.

### Jicnic — `/work/jicnic` — Keep

**Source:** `src/data/projects.ts`  
**Why Keep:** Short, concrete and clear about what is yours. The illustration caption and limits are direct. No change needed.

### Local LLM and RAG Experiments — `/work/ollama-rag` — Light edit

**Source:** `src/data/projects.ts`  
**Why Light edit:** The explanation is clear, but “retrieval-augmented generation” appears before it is defined, and the definition arrives later in “What I learned”.

1. **Why.**
   - Original: `why: 'I wanted to see how retrieval-augmented generation works under the hood, using models on my own machine instead of a hosted API.',`
   - Paste-ready rewrite: `why: 'I wanted to see how retrieval-augmented generation (RAG) works under the hood: the program finds the relevant parts of a document before the model answers, using models on my own machine instead of a hosted API.',`
   - Why: the term is explained where a reader first meets it.
2. **What I learned.**
   - Original: `'Most of a RAG system’s quality (RAG means the AI looks up the relevant part of a document before it answers) comes from how the document is chunked and retrieved, not from the model.'`
   - Paste-ready rewrite: `'Most of a RAG system’s quality comes from how the document is chunked and retrieved, not from the model.'`
   - Why: removes the second definition after the first one now does the job.
3. **Keep:** “Answers only from the document”, the five-step “How it works”, the trade-off and the illustration caption.

### Tic-Tac-Toe Minimax AI — `/work/tic-tac-toe-minimax` — Keep

**Source:** `src/data/projects.ts`  
**Why Keep:** The 1,200-game check, tie-breaking rule and limits (“against a random player, not a perfect opponent”) are specific and honest. No change needed.

### Warrior’s Path — `/work/warriors-path` — Light edit

**Source:** `src/data/projects.ts`  
**Why Light edit:** Strong systems story, but the reason for the project and the save bug are each stated twice.

1. **Remove the duplicate `why` field.**
   - Original: `why: 'Games are a compact way to practise state: health, inventory, levels, and saves all have to stay consistent.',`
   - Paste-ready fix: delete `why`; the second overview paragraph already says, “Games are a good way to practise keeping many things in step: health, items, levels, and saves all have to agree with each other.”
   - Why: one idea should not have its own section.
2. **Stop repeating the save bug in Known limitations and What I’d fix next.**
   - Original limitation: `'Known issue: the save menu prints “saved successfully” before the file is written, so a failed write can still report success. Moving the message after the write and adding a failed-save test is the planned fix; it remains open in the project.'`
   - Paste-ready rewrite: `'Known issue: a failed save can still report success. The fix is under “What I’d fix next”.'`
   - Why: the limits list warns the reader, and the next-step section keeps the detailed fix without saying it twice.
3. **Keep:** the pity counters, loot odds, screenshot/snippet caption, “Keeping game rules separate from printing made the rules testable without running the game.” and the rich-test coverage.

### Job Application Tracker — `/work/job-application-tracker` — Light edit

**Source:** `src/data/projects.ts`  
**Why Light edit:** “Nothing to install” and “no dependencies” are inaccurate if Python is not already installed. The rest explains a small tool well.

1. **Overview.**
   - Original: `'It keeps everything in one place on your own computer, with no account and nothing to install.'`
   - Paste-ready rewrite: `'It keeps everything in one SQLite file on your own computer. It needs Python, but no account, no server and no extra packages.'`
   - Why: it states the real requirement instead of overstating the setup.
2. **Non-technical summary.**
   - Original: `'When you apply to many places, it is easy to forget where you applied, when, and what happened since. This tool is for job seekers who want a simple record with no account and nothing to install.'`
   - Paste-ready rewrite: `'When you apply to many places, it is easy to forget where you applied, when, and what happened since. This tool is for job seekers who want a simple record with no account and no extra software beyond Python.'`
3. **Result.**
   - Original: `result: 'Runs on your own computer with nothing else to install',`
   - Paste-ready rewrite: `result: 'Runs on your own computer with Python and no extra packages',`
4. **Highlight.**
   - Original: `highlight: 'SQLite-backed, no dependencies',`
   - Paste-ready rewrite: `highlight: 'SQLite-backed, no extra packages',`
5. **Keep:** the example session, status choices, validation, trade-off and “Add editing and deleting, sorting by date, CSV export…” next step.

### Jinterest — `/work/jinterest` — Keep

**Source:** `src/data/projects.ts`  
**Why Keep:** It has a memorable concrete detail (“The page itself calls the board ‘Mood Jorts’.”), a clear example, and a sensible trade-off. Do not touch it.

---

## Writing / engineering articles

All 11 live at `/writeups/<slug>` and use `src/data/notes.ts` for copy and `src/pages/WriteupPage.tsx` for the shared layout. The index cards show each summary’s first sentence or setup, so keep the hook in the first sentence.

### `engineering-with-ai-beyond-code-generation` — `/writeups/engineering-with-ai-beyond-code-generation` — Rewrite (opening and order only)

**Source:** `src/data/notes.ts`  
**Why Rewrite:** The technical material is strong, but the article opens with a product description and a slogan, and the real incident (“A local agent stayed busy without making progress”) arrives after three setup sections. The body does not need rewriting.

1. **Callout.**
   - Original: `'Built with AI assistance. Guided by engineering decisions. Validated through measurable results.'`
   - Paste-ready rewrite: `'I used AI to draft code, tests and docs. I chose the requirements and architecture, reviewed every change, and checked the result with tests and benchmarks.'`
   - Why: it replaces a three-part slogan with the specific split of work.
2. **New order for the sections.** Current order: What I used AI for… → Translating an idea into actionable requirements → Experimenting with local AI infrastructure → Recognizing when an agent is not making progress → Adapting the development strategy → Designing around the limitations of AI → Validating AI-generated work → Learning from community feedback → What this experience taught me.
   - Recommended order: Recognizing when an agent is not making progress (move the agent-loop section up and open with its story) → What I used AI for, and what stayed mine → Translating an idea into actionable requirements → Experimenting with local AI infrastructure → Adapting the development strategy → Designing around the limitations of AI → Validating AI-generated work → Learning from community feedback → What this experience taught me.
   - Why: the article then starts with the unexpected result a reader came for, then explains the setup and the engineering response.
3. **Numbers:** reconcile “Ten false negatives came from Python `ExceptionGroup`” with Traceback’s “9” (see Facts to verify), and check the 42-vs-55 extension test count before publishing.
4. **Keep:** the technical detail on `AGENTS.md`, the local model setup, the strategy change, the validation sections, the community feedback and the limitations. Do not simplify the code or benchmark explanations.

### `skillmatch-attend-race-condition` — `/writeups/skillmatch-attend-race-condition` — Light edit

**Source:** `src/data/notes.ts`  
**Why Light edit:** The article already has the right symptom-first opening and a good “Update, December 2026: fixed” section. A reader should see the status before the proposed code.

1. **Heading.**
   - Original: `{ type: 'h2', text: 'The fix: let MongoDB decide in one step' },`
   - Paste-ready rewrite: `{ type: 'h2', text: 'The fix I proposed: let MongoDB decide in one step' },`
   - Why: the code block is explicitly “the fix as I first proposed it”; the heading should not imply it is the final code.
2. **Add one status sentence after the opening paragraph.**
   - Paste-ready addition: `'I fixed this in my fork of the team repository (commit \`109983a\`). The code below is the first version I proposed; the final version uses \`$convert\` and is described at the bottom.'`
   - Why: a reader knows immediately that the fix exists and that the proposal below changed.
3. **Keep:** the opening, the two-people/one-seat timeline, the read-then-write explanation, the `$toInt` explanation, the host-check bug, “How I tested it” and the December update. Do not remove the update.

### `sign-in-behind-a-proxy` — `/writeups/sign-in-behind-a-proxy` — Light edit

**Source:** `src/data/notes.ts`  
**Why Light edit:** The article is strong. Only its index-card preview needs the summary fix shown under the Writing index (combine the first two sentences so the card does not show only “LinkLocker runs behind Nginx.”). Keep the body, the three settings and the lessons.

### The other eight writeups — Keep

| Route                                               | Why keep it                                                                                                                            |
| --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `/writeups/tu-do-hidden-required-fields`            | Best example of symptom-first writing: staff hit invisible validation errors, the tests protected the bug, then the fix and follow-up. |
| `/writeups/tu-do-client-testing-fixes`              | Concrete client feedback → grouped fixes → verification. The seven items and PR #61 are easy to follow.                                |
| `/writeups/tu-do-theme-switching-at-random`         | Starts with the “ghost” symptom, narrows to two storage keys, then shows the migration and tests.                                      |
| `/writeups/when-two-outlets-give-different-numbers` | The agreement/disagreement examples and the 5% rule make an abstract comparison concrete, and the limits are clear.                    |
| `/writeups/stopping-an-ai-from-inventing-facts`     | Starts with a real embarrassing failure mode, then rules, code and limits.                                                             |
| `/writeups/fetching-links-you-dont-trust`           | Explains SSRF and DNS rebinding in plain language, then the four checks and tests.                                                     |
| `/writeups/one-blocking-call-froze-my-bot`          | Symptom first, root cause, one-line fix, why not aiohttp, and what is still wrong.                                                     |
| `/writeups/sliding-window-rate-limiting`            | Starts from a misconception about `slidingWindow`, then shows the Lua estimate and the trade-off.                                      |

---

## Shared UI, navigation and form copy (reviewed once)

| Element                                                                                                                  | Source                                 | Decision           | Note                                                                                                                                                                                                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------ | -------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Desktop nav: Work, About, Engineering (Writing, AI Workflow, Lab, How it's built), Contact                               | `src/components/shared/SiteHeader.tsx` | Keep               | Labels are recruiter-friendly. Only optional nits: “AI Workflow” in the menu vs “AI workflow” in the footer, and “Work” in nav vs “Projects” as the page H1. Pick one casing if you touch the header; keep “Work” otherwise.                                                                      |
| Mobile tabs and menu: Home, Work, AI, Writing, About; Contact, Lab, Resume, How it's built; GitHub, LinkedIn, Resume PDF | `SiteHeader.tsx`                       | Keep               | Short tab labels work; menu descriptions (“Try the rate limiter in your browser”, “The stack and tests behind this site”) are direct.                                                                                                                                                             |
| Footer CTA and availability                                                                                              | `src/components/shared/SiteFooter.tsx` | Light edit         | The CTA “Have an interesting problem?” and “Send a message →” are good. Fix the ambiguous availability line below.                                                                                                                                                                                |
| Project cards and buttons                                                                                                | `WorkCard.tsx`, case study components  | Light edit         | Apply edit #1 so “My part” is always visible. CTA labels are consistent: “Case study”, “Try the live demo”/“Live app”, “Code”/“Team repo”. Keep.                                                                                                                                                  |
| Search / command palette                                                                                                 | `CommandPaletteDialog.tsx`             | Keep, one question | Placeholder “Search projects, writing, skills, pages…” and empty state are good. Check whether About and How it's built are intentionally missing from the Pages list.                                                                                                                            |
| Screenshot captions and alt text                                                                                         | `src/data/projects.ts`                 | Keep               | Captions are specific (“Staff check a suggested task against its source sentence”, “The same error on Linux and Windows produces one fingerprint”). Alt text describes the actual screen. One exception is the SignalDesk “safe-fetch” wording in the evidence line (fixed above), not a caption. |
| Contact form copy and labels                                                                                             | `ContactForm.tsx`                      | Light edit         | Field labels and topic choices are clear; simplify the required note as shown under Contact. Keep the privacy line and reply time.                                                                                                                                                                |
| 404 and footer legal row                                                                                                 | `NotFoundPage.tsx`, `SiteFooter.tsx`   | Keep               | No change.                                                                                                                                                                                                                                                                                        |

**Footer availability edit.** In `src/components/shared/SiteFooter.tsx`:

- Original: ``const available = `Available ${site.availability.from || site.graduation}` ``
- Paste-ready rewrite: ``const available = `Graduating ${site.graduation} · Open to relocation across Canada` ``
- Why: “Available May 2027” sounds like a start date even though `site.availability.from` is empty; “Graduating May 2027” matches the Contact and Quick answers wording.

---

## Route inventory

Source of routes: `src/routes.ts`, `src/seo.ts` (`staticRoutes`), `src/data/projects.ts`, `src/data/notes.ts`, and `sitemap.xml`. Total: **36 routes** (9 static + 15 project case studies + 11 writeups + 404). The sitemap lists 35 and correctly excludes 404. Variant states not in the router: `/resume?variant=backend`, `/resume?variant=frontend`; in-page anchors on `/ai-workflow` include `#overview`, `#corrections`, `#verification`, `#projects`, `#explorer`. Redirects in `vercel.json`: `/notes` → `/writeups`; old `/work/mini-rpg-battle` → `/work/warriors-path`.

### Static pages

| Route            | Source                                           | Status     | Rendered check                                              | Short reason                                                                               |
| ---------------- | ------------------------------------------------ | ---------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `/`              | `src/pages/HomePage.tsx` + home components       | Light edit | Live read; live differs from source                         | Hero/About preview need concrete details; two cards hide “My part”; fix section numbering. |
| `/about`         | `src/pages/AboutPage.tsx`, `QuickAnswers.tsx`    | Rewrite    | Live read; live differs from source                         | Generic opening and principles before proof; rest is strong.                               |
| `/contact`       | `src/pages/ContactPage.tsx`, `ContactForm.tsx`   | Light edit | Live read; close to source                                  | Fix PDF label mismatch and redundant required-field sentence.                              |
| `/resume`        | `src/data/resume.ts`, `src/pages/ResumePage.tsx` | Light edit | Live read; live is older and differs                        | Fix Tu-Do title, open-source fragment and variant note; redeploy the three PDFs.           |
| `/how-its-built` | `src/pages/BuiltPage.tsx`                        | Keep       | Live read; matches source closely                           | Specific, measured and honest; only re-measure after changes.                              |
| `/projects`      | `src/pages/ProjectsPage.tsx`, `WorkCard.tsx`     | Light edit | Live read; live differs from source                         | Lead gets concrete; show “My part” on every card.                                          |
| `/ai-workflow`   | `src/pages/AIWorkflow.tsx` + components          | Rewrite    | Live read; matches source closely                           | Lead with a real failure, move framework later, fix 42/55 test count.                      |
| `/writeups`      | `src/pages/WriteupsIndexPage.tsx`, `notes.ts`    | Light edit | Live read; live differs from source                         | Lead should match symptom-first articles; one summary preview is too short.                |
| `/lab`           | `src/pages/LabPage.tsx`, `RateLimiterDemo.tsx`   | Light edit | Live read; close to source                                  | Hero states a habit claim instead of the experiment.                                       |
| `/404` (`*`)     | `src/pages/NotFoundPage.tsx`                     | Keep       | Live returns HTTP 404; body checked in local prerender only | Direct and useful; not in sitemap.                                                         |

### Project case studies

| Route                            | Source                 | Status     | Rendered check            | Short reason                                                         |
| -------------------------------- | ---------------------- | ---------- | ------------------------- | -------------------------------------------------------------------- |
| `/work/traceback`                | `src/data/projects.ts` | Light edit | Live read; source checked | Reconcile 9 vs 10 ExceptionGroup count; keep the rest.               |
| `/work/tu-do`                    | `src/data/projects.ts` | Light edit | Live read; source newer   | Fix role title and “four of us” line; example and limits are strong. |
| `/work/signaldesk`               | `src/data/projects.ts` | Light edit | Live read; source newer   | Evidence names `safe-fetch`; code is `netguard.py`.                  |
| `/work/skillmatch`               | `src/data/projects.ts` | Light edit | Live read; source newer   | “Key decision” mixes two ideas; outcome must state fork vs team app. |
| `/work/network-growth-assistant` | `src/data/projects.ts` | Keep       | Live read; source checked | Clear security story, ownership, tests and limits.                   |
| `/work/gitscribe`                | `src/data/projects.ts` | Light edit | Live read; source newer   | Replace vague “kept merging cleanly” claim; verify role title.       |
| `/work/thinkboard`               | `src/data/projects.ts` | Light edit | Live read; source newer   | Add Problem row; remove duplicate `why`.                             |
| `/work/linklocker`               | `src/data/projects.ts` | Light edit | Live read; source newer   | “I built the app” overstates; make the two-person split specific.    |
| `/work/discord-ai-bridge`        | `src/data/projects.ts` | Keep       | Live read; source checked | Symptom-first, clear trade-off and remaining bugs.                   |
| `/work/jicnic`                   | `src/data/projects.ts` | Keep       | Live read; source checked | Short and concrete.                                                  |
| `/work/ollama-rag`               | `src/data/projects.ts` | Light edit | Live read; source checked | Define RAG at first mention, remove second definition.               |
| `/work/tic-tac-toe-minimax`      | `src/data/projects.ts` | Keep       | Live read; source checked | Measured result and honest limits.                                   |
| `/work/warriors-path`            | `src/data/projects.ts` | Light edit | Live read; source checked | Duplicate `why` and duplicate save-bug explanation.                  |
| `/work/job-application-tracker`  | `src/data/projects.ts` | Light edit | Live read; source checked | “Nothing to install” is inaccurate; Python is required.              |
| `/work/jinterest`                | `src/data/projects.ts` | Keep       | Live read; source checked | Memorable “Mood Jorts” detail and clear trade-off.                   |

### Writing / engineering articles

| Route                                                  | Source              | Status                       | Rendered check                              | Short reason                                                                |
| ------------------------------------------------------ | ------------------- | ---------------------------- | ------------------------------------------- | --------------------------------------------------------------------------- |
| `/writeups/engineering-with-ai-beyond-code-generation` | `src/data/notes.ts` | Rewrite (opening/order only) | Live read directly; missing from live index | Starts with product description and slogan; move agent-loop incident first. |
| `/writeups/sliding-window-rate-limiting`               | `src/data/notes.ts` | Keep                         | Live read                                   | Strong misconception → Lua → trade-off structure.                           |
| `/writeups/one-blocking-call-froze-my-bot`             | `src/data/notes.ts` | Keep                         | Live read                                   | Symptom first; one-line fix and limits.                                     |
| `/writeups/fetching-links-you-dont-trust`              | `src/data/notes.ts` | Keep                         | Live read                                   | Plain-language SSRF explanation and tests.                                  |
| `/writeups/stopping-an-ai-from-inventing-facts`        | `src/data/notes.ts` | Keep                         | Live read                                   | Clear risk, rules, code and limits.                                         |
| `/writeups/sign-in-behind-a-proxy`                     | `src/data/notes.ts` | Light edit                   | Live read                                   | Fix first-sentence card preview only.                                       |
| `/writeups/when-two-outlets-give-different-numbers`    | `src/data/notes.ts` | Keep                         | Live read                                   | Good illustrative examples and limits.                                      |
| `/writeups/tu-do-theme-switching-at-random`            | `src/data/notes.ts` | Keep                         | Live read                                   | Ghost symptom → two keys → migration and tests.                             |
| `/writeups/tu-do-hidden-required-fields`               | `src/data/notes.ts` | Keep                         | Live read directly; missing from live index | Strongest symptom-first article; tests protected the bug.                   |
| `/writeups/tu-do-client-testing-fixes`                 | `src/data/notes.ts` | Keep                         | Live read directly; missing from live index | Concrete seven-item fix and PR #61.                                         |
| `/writeups/skillmatch-attend-race-condition`           | `src/data/notes.ts` | Light edit                   | Live read                                   | Surface fix status before proposed code; rename heading.                    |

---

## Facts to verify — and questions I need you to answer

I did not invent details for the gaps below. Each one needs a yes/no answer, a number check or one example from you before publishing.

| #   | Claim or conflict                                                | Where it appears                                                                                                                       | Question / action                                                                                                                                                                                                                                                                                                                                           |
| --- | ---------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Live site is missing current source content                      | `/`, `/projects`, `/writeups`, `/about`, `/resume`, `/work/gitscribe`, footers                                                         | Rebuild and redeploy from the current source, then recheck those pages and the three missing writeups.                                                                                                                                                                                                                                                      |
| 2   | Tu-Do title: “Development Lead” vs “Developer, six-person team”  | `Hero.tsx`, `AboutPage.tsx`, `QuickAnswers.tsx`, `resume.ts`, `projects.ts`                                                            | Was “Development Lead” a title the team or client agreed on, or are you describing work you led? Choose one wording and apply it everywhere.                                                                                                                                                                                                                |
| 3   | “so four of us could build in parallel”                          | `src/data/projects.ts` Tu-Do `mine` bullet                                                                                             | The team had three developers and six people total. Who were the four? Replace with “one branch per developer” unless four people really worked in that repo.                                                                                                                                                                                               |
| 4   | Traceback missed errors: 9 vs 10 Python `ExceptionGroup` traces  | `projects.ts` says “9 of them”; `notes.ts` engineering article says ten + one ENOENT + one truncated                                   | Check the committed benchmark report. If it is 10, update the case study; if it is 9, update the article and the “12 failures” breakdown.                                                                                                                                                                                                                   |
| 5   | Traceback extension tests: 42 vs 55                              | AI workflow case study says “All 42 extension tests pass”; facts and Traceback case study say 55                                       | Which count applies to commit `9cf7582`? Update the other reference or explain the before/after.                                                                                                                                                                                                                                                            |
| 6   | SkillMatch atomic attend fix: where does it run?                 | `projects.ts` says “in my copy of the repo”; writeup shows proposed `$toInt` and final `$convert`; live app status not checked         | Is the fix only in your fork, or was it merged to the team repo and deployed? Confirm commit `109983a` uses `$convert` with the fallback and that the 8-request test exists. Update the outcome and writeup status sentence to match.                                                                                                                       |
| 7   | SignalDesk test total                                            | Source derives 233 backend + 99 frontend = 332; older live pages said 310                                                              | Confirm the latest CI run still gives 233 and 99. Also confirm “nine days” against commit dates.                                                                                                                                                                                                                                                            |
| 8   | Network Growth Assistant counts and status                       | 1,564 unit tests, 305 database tests, 265 commits, “no hosted CI”; resume says “Oct 2026 – Present”, project says “Oct 2026 – Current” | Recheck counts against the repo and whether CI is still absent. Pick “Present” or “Current” and use it consistently (note the card date logic strips “Current”).                                                                                                                                                                                            |
| 9   | SkillMatch dates                                                 | Source: “Spring 2026” / “late April to late May 2026”; old live résumé: “Apr 2025 – May 2025”                                          | Confirm 2026 and redeploy.                                                                                                                                                                                                                                                                                                                                  |
| 10  | “88% average” vs “GPA: 88%”                                      | Source résumé and About use “average”; old live résumé says “GPA”                                                                      | Use the term on your transcript. “88% average” is the current source wording.                                                                                                                                                                                                                                                                               |
| 11  | Hack the Break listed under “Award”                              | `src/data/resume.ts` education `award` field                                                                                           | Was this an award or a placement/result? If it was a placement, rename the label to “Hackathon” or “Result” so it does not oversell.                                                                                                                                                                                                                        |
| 12  | The Vibe 100 feature                                             | Traceback page links to the Vibe 100; date “14 December 2026”                                                                          | Check the live link includes the `#app-traceback` anchor (or the correct page) and that the feature date and wording are still live.                                                                                                                                                                                                                        |
| 13  | AI workflow habit claims need one concrete example each          | `/ai-workflow` “Engineering judgement” and “How I work” copy                                                                           | Which PR or test demonstrates “I read the diff, keep changes small, check that tests fail without the change and pass with it”? Which artifact shows “I restate the problem in my own words” and “I measure performance”? Which release check shows “I publish only with explicit approval”? Add one named link or sentence per claim, or soften the claim. |
| 14  | Traceback benchmark rubric numbers                               | Engineering article says “39 of 40” and the benchmark snapshot says 4.49/5                                                             | Confirm both refer to the same run and label the rubric clearly as same-model scoring, not human review.                                                                                                                                                                                                                                                    |
| 15  | GitScribe role title and blank live field                        | Source: `role: 'UI/UX lead and front-end developer'`; old live page omits Key decision                                                 | Confirm the team gave you the “UI/UX lead” title. Redeploy so the source Key decision appears.                                                                                                                                                                                                                                                              |
| 16  | LinkLocker “Milestone C is not reached yet” and 15-of-49 commits | `src/data/projects.ts`                                                                                                                 | Confirm Milestone C status at publication and that the 15/49 split is still what the repo shows.                                                                                                                                                                                                                                                            |
| 17  | Tu-Do is categorised as `Frontend`                               | `src/data/projects.ts` `category` and the `/projects` filters                                                                          | If Tu-Do belongs under `Full-stack` too, change the category or filter mapping. It is currently absent from the Full-stack filter.                                                                                                                                                                                                                          |
| 18  | Command palette has no About or How it’s built entry             | `CommandPaletteDialog.tsx` Pages list                                                                                                  | Is that intentional? If not, add both pages so search matches the header and footer.                                                                                                                                                                                                                                                                        |
| 19  | Job Application Tracker requires Python                          | `projects.ts` overview / nonTechnicalSummary / result                                                                                  | Confirm `python main.py` runs with only the standard library and no extra packages; if so, the rewritten wording is accurate.                                                                                                                                                                                                                               |
| 20  | Dated Traceback statements                                       | v1.3.0 “not yet released”, feedback issues #1 and #2 from a product designer and Reddit reader                                         | Recheck the release state and issue numbers right before publishing; dated claims go stale.                                                                                                                                                                                                                                                                 |
| 21  | “Available May 2027”                                             | `Hero.tsx`, `SiteFooter.tsx`; `site.availability.from` is empty                                                                        | Do you want to advertise a start date? If not, use “Graduating May 2027” on the hero and footer. If yes, fill `site.availability.from` with the month and use `availabilityLine()`.                                                                                                                                                                         |
| 22  | “All three are one page”                                         | `resume.ts` / `/resume`                                                                                                                | Verify after regenerating the PDFs that each variant still fits on one page.                                                                                                                                                                                                                                                                                |
| 23  | SignalDesk “safe-fetch source shown below”                       | `projects.ts` evidence                                                                                                                 | Change to `netguard.py` (edit shown under SignalDesk); confirm the link target code is the current one.                                                                                                                                                                                                                                                     |
| 24  | Every case-study claim points to open code                       | Case studies generally                                                                                                                 | After edits, spot-check that every linked code URL still opens and that no claim points to code you cannot show.                                                                                                                                                                                                                                            |

---

## Pages and sections to leave alone

Do not rewrite these unless a fact changes. They already do the job.

- **`/how-its-built`** — keep as written; only refresh measured bundle numbers after any code change.
- **`/404`** — keep all copy and links.
- **`/work/discord-ai-bridge`** — keep the symptom-first example, trade-off and “What is still wrong”.
- **`/work/jicnic`** — keep.
- **`/work/tic-tac-toe-minimax`** — keep, including the 1,200-game caveat.
- **`/work/jinterest`** — keep, including the “Mood Jorts” detail.
- **`/work/network-growth-assistant`** — keep the security explanation, ownership and test sections (just verify counts).
- **All eight kept writeups** listed above — keep their technical reasoning, code blocks, limits and voice.
- **Traceback case study** — keep the fingerprint explanation, benchmark tables, screenshot captions and “Outcome and trade-off”; only fix the 9/10 discrepancy.
- **Tu-Do case study** — keep “Agreement → staff review → calendar”, the ownership notes and the honest “no usage figures yet” outcome.
- **SignalDesk case study** — keep “No winner”, the two-accounts example, the DNS rebinding story and the “compares wording, not meaning” limitation.
- **SkillMatch case study and writeup** — keep the two-people/one-seat scenario, the read-then-write explanation, the `$convert` detail and the December update.
- **About** — keep Selected contributions, the six pull-request descriptions, Technical toolkit and the Quick answers (other than the two edits noted).
- **AI workflow** — keep all reviewed repository documentation excerpts, the verification table, the model-selection dimensions and the security controls; change order and remove repetition, not evidence.
- **Shared UI** — keep nav labels, card CTA labels (“Case study”, “Live app”, “Try the live demo”, “Code”, “Team repo”), screenshot captions/alt text, search empty state, footer profile links and the mobile menu descriptions.
- **Résumé** — keep the three-variant structure, one-page constraint, project bullets and skills groups.

---

## Suggested order of work

1. Answer the Tu-Do title, Traceback 9/10 and 42/55, and SkillMatch fork questions (items 2, 3, 4, 5, 6).
2. Apply the five highest-impact edits and the page-by-page copy changes.
3. Regenerate the résumé PDFs if the résumé copy changes.
4. Rebuild, deploy, and recheck the live routes in “Read this first”, including the three writeups missing from the live index.
5. Re-measure the bundle size for `/how-its-built` only if code changed.
