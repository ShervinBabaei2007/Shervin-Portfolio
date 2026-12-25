/*
 * Every claim here was checked against the project's source code and git history (October 2026; Tu-Do, the test
 * and commit counts and the code excerpts again in December 2026). If you change a claim, keep it something you can
 * point to in a repo, a commit, or a live demo during an interview.
 */

import {
  commitsLine,
  facts,
  hackathonLine,
  mergedPrsLine,
  signaldeskTestsLine,
  signaldeskTotalTests,
  tracebackTestsLine,
  tudoPrsLine,
} from './facts'

/** A real screenshot of the project, shown on its case study. */
export type Screenshot = {
  src: string
  alt: string
  caption: string
  /** A narrower crop of the same screen, shown on phones so its text stays readable. */
  narrowSrc?: string
}

/** One card-face result: an optional number or short fact set in heavier type, then the sentence that explains it. */
export type Accomplishment = { figure?: string; text: string }

/** One key engineering decision: the constraint, the choice, why, what it cost and what came of it. */
export type Decision = {
  title: string
  /** The problem or constraint that forced a choice. */
  problem: string
  /** What I decided to build or do. */
  decision: string
  /** Why this approach, in plain language. */
  why: string
  /** What the approach costs or leaves out. */
  tradeoff: string
  /** What the choice produced, checked against a repo or benchmark. */
  outcome: string
}

/** A drawn mock-up for projects with no real screenshots. It is labelled as an illustration on the page. */
export type Illustration = { src: string; alt: string; caption: string }

/** A short piece of real code from the repo, shown on the case study. */
export type Snippet = {
  /** Path inside the repo, shown as the code block's title. */
  file: string
  /** Link to the file on GitHub. */
  href: string
  language: 'js' | 'ts' | 'tsx' | 'python'
  code: string
  /** One sentence on why this code matters. */
  caption: string
}

/** A labelled link to the evidence behind a claim, such as a pull request or a commit. */
export type ProofLink = { label: string; href: string }

/** One row in a benchmark bar list: how many cases passed out of the cases that were scored. */
export type BenchmarkBar = { label: string; passed: number; total: number }

/** One measured group on a case study's benchmarks section, with its headline numbers, bars and method note. */
export type BenchmarkGroup = {
  kicker: string
  title: string
  metrics: { value: string; label: string; detail?: string }[]
  bars: BenchmarkBar[]
  note?: string
}

/** Reproducible measurements from the project's committed reports, shown as metric cards and bars. */
export type BenchmarkSummary = {
  title: string
  intro: string
  groups: BenchmarkGroup[]
  /** What the numbers do not prove, stated beside them. */
  caveat: string
}

/** One thing I built, optionally with links to the pull requests or commits that show it. */
export type Contribution = string | { text: string; links: ProofLink[] }

/** Everything one case study page and its cards show. */
export type Project = {
  slug: string
  name: string
  category: 'Full-stack' | 'Frontend' | 'AI tools' | 'Systems' | 'Hackathon'
  /** Flagship projects get a large card on the home page; the rest are listed compactly. */
  flagship: boolean
  /** The one flagship shown wide at the top of the home page's selected work; the line above its name, before the date. */
  featured?: string
  /** "Worth a look" in the Work page's list of more projects: the one thing to open the case study for. */
  worthALook?: string
  /** A course or practice project, listed last on the Work page with this short line instead of a card. */
  earlierLine?: string
  date: string
  /** Who built it, above a case study's title ("Client project, team of six"). Defaults from `role`. */
  kicker?: string
  subtitle: string
  /** A short brand line shown under the case study's opening picture. */
  catchphrase?: string
  /** One plain-English line for the card face, with no jargon. */
  tagline: string
  /** Two plain sentences: the problem it solves, then who it is for. Shown on the card face. */
  nonTechnicalSummary: string
  summary: string
  /** Who the project was for, in a few words: the first answer in a case study's "At a glance" row. */
  audience?: string
  /** Plain-language introduction for someone who has never heard of the project: what it is and who it is for. */
  overview?: string[]
  /** The heading over `overview`, when "What it is" is not the right frame (for client work, the client's problem). */
  overviewTitle?: string
  /** What it can do, one short everyday-language point each. */
  features?: { title: string; text: string }[]
  /** How it works from the user's side, in order, with no jargon. */
  howItWorks?: string[]
  role: string
  /** Team context, for example who else worked on it and how the work was split. */
  team: string
  highlight: string
  /** The same proof as `highlight`, in plain words, for the card face (a hiring manager reads it too). */
  result: string
  /** "My part" on the picture cards: one short, plain sentence. Falls back to `signal.ownership`. */
  cardPart?: string
  /** A shorter proof line for the picture cards on the home and Work pages, when `result` is too long for one line. */
  cardProof?: string
  /** Two or three scannable results on the card face, between "My part" and the tools. */
  accomplishments?: Accomplishment[]
  /** A dark stage behind the card picture, for screenshots that are dark themselves. */
  cardStage?: 'ink'
  /** The 16:9 wordmark cover shown on the project's home and Projects page cards. */
  cover?: { src: string; alt: string }
  /**
   * What the card shows when the project has no screenshot on its card: a file name and a few real lines from the
   * repo or a recorded session. Lines starting with `$` are commands and lines starting with `#` are comments.
   */
  preview?: { file: string; lines: string[] }
  /** Recruiter/senior-engineer scan: what I owned, the decision I made, and evidence someone can inspect. */
  signal?: {
    /** The problem in one sentence, for the case study's opening scan row. */
    problem?: string
    ownership: string
    decision: string
    evidence: string
  }
  /** Why it exists. Left out when the overview already says it, so the page does not repeat itself. */
  why?: string
  /** What I personally built. On team projects this is the part interviewers ask about. */
  mine: Contribution[]
  /** What shipped, in a sentence. Without it, the Outcome section shows `result`. */
  outcome?: string
  /** One change made after testing with real users: what went wrong, why, and what I changed. */
  feedback?: { problem: string; cause: string; change: string; links: ProofLink[] }
  tradeoff: string
  learned: string
  next: string
  /** Request path through the system, left to right. */
  architecture: { label: string; detail: string }[]
  /** Every tool the project uses. Feeds the Tools section counts and the page keywords, and is not shown on the page. */
  stack: string[]
  /** The 4 to 6 most important tools, the only ones shown as badges. Each must also be in `stack`. */
  mainStack: string[]
  github?: string
  teamRepo?: string
  live?: string
  /**
   * What a visitor needs before the live app's main workflow works: nothing (`open`), a no-account guest route
   * (`guest`), or an account (`account`). `note` is shown beside the live link; `cta` replaces its "Live app" label.
   */
  access?: { kind: 'open' | 'guest' | 'account'; note: string; cta?: string }
  /** For apps behind a sign-in: the main workflow in steps, each optionally pointing at a screenshot by index. */
  walkthrough?: { step: string; shot?: number }[]
  /** The walkthrough's heading and header button, when a project-specific label says more than the default. */
  walkthroughLabel?: string
  /** The sentence under the walkthrough heading, when the default (the live app needs a sign-in) does not apply. */
  walkthroughIntro?: string
  /**
   * The picture on the home and Work page cards, when a crop of a real screen reads better at card size than the
   * first screenshot. `portrait` is for a tall, narrow crop, drawn at full height instead of full width.
   */
  cardShot?: Screenshot & { fit?: 'wide' | 'portrait'; narrowSrc?: string }
  /**
   * One real example shown straight under the case study's introduction: a readable crop of a real screen, with what
   * the screen shows and what it means. Only describe what is visible in the image.
   */
  evidence?: {
    src: string
    /** A narrower crop of the same screen, drawn instead on phones so its text stays readable. */
    narrowSrc?: string
    alt: string
    title: string
    /** A short note under the picture. */
    caption?: string
    /** The first point's text introduces the picture; the rest are boxes under it, each with its label. */
    points: { label: string; text: string }[]
  }
  /** What the automated tests check, each line backed by a named test in the repository, and a note on where they run. */
  testsProve?: { summary?: string; points: string[]; note?: string }
  /** The main screenshot shown right under the introduction, before the long sections. */
  previewShot?: Screenshot
  /** Two to four engineering decisions, each with its constraint, choice, trade-off and outcome. */
  decisions?: Decision[]
  /** One pull request worth reading, for team projects. Checked against the repository. */
  keyPr?: { number: number; title: string; href: string; note: string }
  screenshots?: Screenshot[]
  illustration?: Illustration
  snippet?: Snippet
  /** A real recorded terminal session, used for command-line projects. */
  terminal?: { title: string; transcript: string }
  /**
   * One worked example shown before the long sections: a flow, timeline or comparison of real behaviour.
   */
  example?: { title: string; intro?: string; steps: { label: string; text: string }[]; note?: string }
  /** Limits, prerequisites or sample-data notes shown before the external actions. */
  limits?: string[]
  /**
   * A short silent screen recording of the real app. Record one with
   * `npm run record`, then add it here. `poster` is shown before it plays.
   */
  video?: {
    src: string
    poster: string
    caption: string
    type?: 'video/mp4' | 'video/webm'
    /** WebVTT captions or scene descriptions; required so every video has a caption track. */
    captions: string
  }
  /** Committed benchmark results, shown as metric cards and bars on the case study. */
  benchmarks?: BenchmarkSummary
  /** Other public links beside the main actions, such as a Marketplace listing or a demo video. */
  links?: ProofLink[]
  /** A compact link shown beside the case study on cards, such as a walkthrough or the interactive lab. */
  cardLink?: ProofLink
  /** An interactive demo rendered on the case-study page. */
  demo?: 'rate-limiter'
}

const tudoRepo = 'https://github.com/Tinabcit/IDSP-3380-Group-6'
const tracebackRepo = 'https://github.com/ShervinBabaei2007/Traceback'
const tracebackMarketplace = 'https://marketplace.visualstudio.com/items?itemName=ShervinBabaei2007.traceback-debugger'
const tracebackVibe100 = 'https://thevibe100.benchcraftdesk.co.uk/new/#app-traceback'

/** All case studies, best work first. The home page, the Work page and the case-study pager all follow this order. */
const allProjects: Project[] = [
  {
    slug: 'traceback',
    name: 'Traceback',
    cover: {
      src: '/projects/traceback-wordmark.webp',
      alt: 'The Traceback title on a deep plum background, with a dark code window showing a ZeroDivisionError, a large coral magnifying glass, a cream plain-English explanation card and a local-first badge.',
    },
    limits: [
      'The public demo uses pre-generated analyses, not a live model.',
      'The VS Code extension needs the local FastAPI backend running; it is not a hosted service.',
      'Benchmarks ran on one development machine, and the 40-case model evaluation is automated checks, not a human study.',
    ],
    example: {
      title: 'One error in, one explanation out',
      intro:
        'A developer pastes a Python traceback into the web app or the VS Code sidebar. Here is what happens, without sending code off the machine.',
      steps: [
        { label: 'Input', text: 'A Python ZeroDivisionError traceback from a Linux or Windows path.' },
        {
          label: 'Deterministic parse',
          text: 'The pipeline extracts the exception type, category, severity, frames and a SHA-256 fingerprint; no model is involved yet.',
        },
        {
          label: 'Local explanation',
          text: 'A local model answers six plain-language questions. If it is down or returns invalid JSON, a labelled baseline answer is used instead.',
        },
        {
          label: 'Grouping',
          text: 'The same error from a different path or line number gets the same fingerprint, so it joins earlier analyses of that error.',
        },
      ],
      note: 'The public demo replays pre-generated analysis data produced by the same backend pipeline.',
    },
    category: 'AI tools',
    flagship: true,
    featured: 'Solo project · VS Code Marketplace',
    date: 'Dec 2026',
    kicker: 'Solo project, v1.2.0 on the VS Code Marketplace',
    subtitle:
      'A debugging assistant that turns Python and JavaScript errors into plain-English explanations on your own computer. Your code never leaves the machine.',
    catchphrase: 'Stop guessing what error messages mean.',
    tagline: 'Paste a Python or JavaScript error. Get a plain-English explanation on your own computer.',
    nonTechnicalSummary:
      'A stack trace tells a beginner what failed, but not where the bug is, why it happened, or how to fix it. Traceback reads the error on the user’s own computer, explains it through six plain-language questions, and helps them practise instead of copying an answer.',
    summary:
      'A debugging assistant that runs on your own computer: a FastAPI and SQLite backend, a React and TypeScript web app, a backend-free public demo, and a VS Code extension on the Marketplace. I designed it and shipped v1.2.0 in December 2026.',
    role: 'Solo project, design to release',
    team: 'Built on my own. I set the requirements, architecture, benchmark criteria and release scope. I wrote and reviewed the code, tests and docs myself, using local LLMs and Claude as AI assistants.',
    highlight: `${tracebackTestsLine} · ${facts.traceback.benchmarkCases}-case benchmark · v1.2.0 on the VS Code Marketplace`,
    result:
      'Detection accuracy: 174 of 186 decisions correct (135 of 147 expected errors, 0 false positives), with 180 tests in CI and v1.2.0 on the VS Code Marketplace',
    cardProof: '186-case benchmark · 174/186 detection accuracy · v1.2.0 on the VS Code Marketplace',
    cardPart:
      'I designed the deterministic pipeline and benchmark, built the web app and VS Code extension, and shipped v1.2.0.',
    accomplishments: [
      { figure: '93.5%', text: 'detection accuracy across 186 benchmark cases' },
      { figure: '180', text: 'automated tests in CI' },
      { figure: 'v1.2.0', text: 'published on the VS Code Marketplace' },
    ],
    previewShot: {
      src: '/projects/traceback-demo.webp',
      alt: 'The Traceback interactive demo: a list of example Python and JavaScript errors on the left, with the Python ZeroDivisionError log on the right above what the deterministic pipeline found: exception type ZeroDivisionError, category runtime, severity Medium and fingerprint 83bc4e389b744153.',
      caption: 'The interactive demo: paste an error, see what the deterministic pipeline found',
    },
    decisions: [
      {
        title: 'Keep detection deterministic and let the model only explain',
        problem:
          'A local model can be slow, down, or return invalid JSON, and an explanation should never decide whether two errors are the same.',
        decision:
          'Parse, categorize and fingerprint with rules, and send only the explanation step to the model. When the model is down or invalid, return a labelled baseline answer.',
        why: 'The same error gets the same fingerprint on every machine, and a broken model still leaves the user with a usable analysis.',
        tradeoff:
          'Regex parsers cover common Python, JavaScript and Node traces, not every runtime. Four documented cross-group fingerprint collisions remain.',
        outcome:
          '174 of 186 detection decisions correct (93.5%), 0 false positives, 0.06 ms median pipeline latency, and 40 of 40 schema-valid responses in the live-model run.',
      },
      {
        title: 'Group duplicates with one stable fingerprint',
        problem:
          'The same error shows different file paths and line numbers on different machines, so naive grouping splits duplicates.',
        decision:
          'Hash the language, exception type, normalized message and top-frame file basename and function name with SHA-256, then keep the first 16 hex characters.',
        why: 'A short, inspectable key that stays stable when the file path or line number changes.',
        tradeoff:
          'The top frame only keeps the key simple but not collision-free: chain structure and caret position are not inputs.',
        outcome:
          'All 6 duplicate groups were grouped correctly in the benchmark. A ZeroDivisionError from Linux and Windows shares one fingerprint, while a TypeError stays separate.',
      },
      {
        title: 'Run slow local inference as a background job',
        problem: 'A local model can take 15 to 60 seconds to answer, far too long for a blocking request.',
        decision:
          'Run analysis as an asynchronous job with polling, a hard timeout, Pydantic validation on every response and bounded JSON repair.',
        why: 'Requests never block, and bad model output becomes a labelled fallback instead of an error.',
        tradeoff:
          'Background jobs add moving parts, and the VS Code extension needs the local backend running for a live analysis.',
        outcome:
          '180 automated tests (76 backend, 49 frontend, 55 extension) run in CI; the extension ships on the Marketplace as v1.2.0.',
      },
    ],
    signal: {
      problem:
        'Beginners hit raw stack traces they cannot explain, and cloud AI tools ask them to upload code and logs.',
      ownership:
        'The whole product: FastAPI and SQLite backend, React and TypeScript web app, VS Code extension, benchmark suite and release pipeline.',
      decision:
        'Keep parsing and duplicate grouping separate from the AI: the rules decide, and the local model only explains. A missing or broken model answer falls back to a labelled basic answer.',
      evidence:
        'A 186-case benchmark (26 of them synthetic edge cases) with committed CSV, JSON and Markdown reports, 180 automated tests in CI, and a v1.2.0 listing on the VS Code Marketplace.',
    },
    audience: 'Beginner programming students, and developers who want to debug without uploading code',
    overviewTitle: 'The problem',
    overview: [
      'Stack traces are the first wall many programming students hit. Python prints a wall of file paths and an exception name, and a JavaScript error is often one cryptic line. Beginners can usually name the error, but they cannot say where it started, why it happened, how to fix it, or whether a classmate is seeing the same thing.',
      'Cloud AI tools can explain errors, but they ask you to paste logs, and sometimes source code, into a third-party server. For students working on private or university code, that is a real barrier. Traceback keeps the whole loop on the machine: ingest, parse, categorize, store, group and explain, with no telemetry and no cloud account.',
      'It ships as a React and TypeScript web app, a FastAPI and SQLite backend, a backend-free public demo, and a VS Code extension published on the Marketplace. Every analysis is framed as six questions: what happened, where, why, how to fix it, what concept to learn, and how to prevent it. Analyses are cached per error group, and analysis jobs run asynchronously because a local model can take 15 to 60 seconds.',
      'After the first public release, feedback from a product designer and another reader on Reddit turned into two GitHub issues: one asked how the product stops people from skipping straight to the answer, and one asked for more than 21 benchmark cases and raw CSV output. v1.2.0 added an optional guided mode and expanded the benchmark to 186 cases with committed per-case CSV.',
      'The Vibe 100, a field guide to apps built with AI, featured Traceback in its list of new vibe-coded apps on 14 December 2026.',
      'Earlier local AI experiments: PDF question-answering with Ollama and ChromaDB, kept on GitHub.',
    ],
    evidence: {
      src: '/projects/traceback-fingerprint.webp',
      alt: 'Traceback duplicate detection: a ZeroDivisionError from a Linux path and one from a Windows path at different line numbers both show fingerprint 83bc4e389b744153 with a match badge, while a different TypeError shows a different fingerprint and no match.',
      title: 'The same error, one fingerprint',
      points: [
        {
          label: 'Correctness across platforms',
          text: 'The same ZeroDivisionError on a Linux path and a Windows path, at different line numbers, produces the same fingerprint and a match badge. Duplicate detection does not depend on where the code was saved.',
        },
        {
          label: 'Kept apart',
          text: 'A different exception type gets a different fingerprint and no match, so unrelated errors are not grouped together just because they happened near each other.',
        },
        {
          label: 'Deterministic core',
          text: 'Fingerprinting runs in the deterministic pipeline, before the local model sees anything. The model explains a grouped error; it does not decide whether two errors are the same.',
        },
      ],
    },
    cardShot: {
      src: '/projects/traceback-fingerprint.webp',
      alt: 'Traceback duplicate detection: the same ZeroDivisionError on Linux and Windows shows the same fingerprint and a match badge, while a TypeError shows a different fingerprint.',
      caption: 'One error, one fingerprint across platforms',
      fit: 'wide',
    },
    architecture: [
      { label: 'Log in', detail: 'Paste, upload, or VS Code selection' },
      { label: 'Deterministic core', detail: 'Parse, categorize, SHA-256 fingerprint' },
      { label: 'Local AI layer', detail: 'Async job, schema check, baseline fallback' },
      { label: 'Web app + VS Code', detail: 'Shared backend, one analysis path' },
    ],
    mine: [
      {
        text: 'Designed the deterministic pipeline: regex parsers for Python and JavaScript/Node traces, a categorizer with exception and message rules, and a conservative SHA-256 fingerprint over language, exception type, normalized message and top frame.',
        links: [
          { label: 'parsers.py', href: `${tracebackRepo}/blob/main/backend/app/parsers.py` },
          { label: 'categorizer.py', href: `${tracebackRepo}/blob/main/backend/app/categorizer.py` },
          { label: 'fingerprint.py', href: `${tracebackRepo}/blob/main/backend/app/fingerprint.py` },
        ],
      },
      {
        text: 'Built the local AI layer: a six-question prompt in beginner and advanced modes, JSON extraction and bounded truncation repair, Pydantic schema validation on every response, a hard timeout, and a deterministic baseline when the server is down or the output is invalid. Analyses run as background jobs with polling so requests never block.',
        links: [
          { label: 'ai.py', href: `${tracebackRepo}/blob/main/backend/app/ai.py` },
          { label: 'main.py', href: `${tracebackRepo}/blob/main/backend/app/main.py` },
          { label: 'AI security tests', href: `${tracebackRepo}/blob/main/backend/tests/test_ai_security.py` },
        ],
      },
      {
        text: 'Built the React and TypeScript web app and the backend-free public demo. The demo reuses the real components and is generated by a script that runs the actual backend pipeline, so its examples cannot be hand-edited.',
        links: [
          { label: 'Frontend', href: `${tracebackRepo}/tree/main/frontend/src` },
          { label: 'Demo generator', href: `${tracebackRepo}/blob/main/frontend/scripts/generate_demo_data.py` },
          { label: 'Demo app', href: `${tracebackRepo}/blob/main/frontend/src/demo/demo-app.tsx` },
        ],
      },
      {
        text: 'Built the VS Code extension as a thin HTTP client with no analysis logic: analyze a selection, clipboard or log, publish diagnostics to the Problems panel, resolve files only inside the workspace, and render results in a strict-CSP webview using text-only DOM helpers.',
        links: [
          { label: 'Extension source', href: `${tracebackRepo}/tree/main/extension/src` },
          { label: 'diagnostics.ts', href: `${tracebackRepo}/blob/main/extension/src/diagnostics.ts` },
          { label: 'paths.ts', href: `${tracebackRepo}/blob/main/extension/src/paths.ts` },
        ],
      },
      {
        text: 'Wrote the test suites and CI: 76 backend tests with pytest, 49 frontend tests with Vitest, and 55 extension tests under node:test with a small vscode stub. GitHub Actions runs lint, type checks, tests, production and demo builds, and packages the VSIX on every push and pull request.',
        links: [
          { label: 'ci.yml', href: `${tracebackRepo}/blob/main/.github/workflows/ci.yml` },
          { label: 'Backend tests', href: `${tracebackRepo}/tree/main/backend/tests` },
          { label: 'Extension tests', href: `${tracebackRepo}/tree/main/extension/test` },
        ],
      },
      {
        text: 'Built the reproducible benchmark suite: 186 cases from captured logs, executable fixtures and synthetic edge cases, with a frozen 151/35 dev and holdout split, committed CSV, JSON and Markdown reports, and a separate 40-case live-model evaluation with a selection frozen before any output was seen.',
        links: [
          { label: 'Benchmark method', href: `${tracebackRepo}/blob/main/benchmarks/README.md` },
          { label: 'Manifest', href: `${tracebackRepo}/blob/main/benchmarks/fixtures/manifest.json` },
          { label: 'AI selection', href: `${tracebackRepo}/blob/main/benchmarks/sources/ai-selection.json` },
          { label: 'Results', href: `${tracebackRepo}/tree/main/benchmarks/results` },
        ],
      },
      {
        text: 'Published v1.2.0 to the VS Code Marketplace with a tag-triggered GitHub Actions workflow that uses Trusted Publishing (OIDC, no stored secret), verifies the tag matches the manifest, runs the tests, publishes, and creates the GitHub release with the VSIX attached.',
        links: [
          { label: 'publish.yml', href: `${tracebackRepo}/blob/main/.github/workflows/publish.yml` },
          { label: 'v1.2.0 release', href: `${tracebackRepo}/releases/tag/v1.2.0` },
        ],
      },
    ],
    testsProve: {
      summary: `${tracebackTestsLine} run in CI: 76 backend, 49 frontend and 55 extension tests.`,
      points: [
        'A dead local AI server still returns a clean baseline analysis instead of an error',
        'Non-JSON, unparseable and schema-invalid model responses fall back to the baseline',
        'Prompt injection stays confined to the user content section of the prompt',
        'Paths that escape the workspace are refused before the extension opens a file',
        'The VS Code webview uses a strict CSP and text-only rendering helpers',
        'The 40-case AI selection is frozen, balanced and covers declared known limitations',
        'The 186 benchmark cases are unique, their files exist, and duplicate groups never cross the dev and holdout split',
      ],
      note: 'Backend, frontend and extension suites run in GitHub Actions on every push to main and pull request, together with ruff, TypeScript type checks, the production and demo builds, and VSIX packaging.',
    },
    benchmarks: {
      title: 'Benchmarks',
      intro:
        'Every number below comes from a committed run report. The deterministic pipeline and the live model are measured separately and never blended.',
      groups: [
        {
          kicker: 'Deterministic pipeline · 186 cases',
          title: 'Parsing, categorization and grouping',
          metrics: [
            {
              value: '174 / 186',
              label: 'detection accuracy',
              detail: '93.5% of detection decisions; 26 cases are synthetic',
            },
            {
              value: '135 / 147',
              label: 'expected errors detected',
              detail: '91.8% recall; 0 false positives, 12 missed',
            },
            {
              value: '135 / 137',
              label: 'exception types exact',
              detail: '137 supported cases; separate from detection',
            },
            { value: '131 / 134', label: 'categories exact', detail: '134 cases with a declared category' },
            {
              value: '0.06 ms',
              label: 'median latency',
              detail: 'P95 0.39 ms, P99 0.94 ms; pipeline only, no model inference',
            },
          ],
          bars: [
            { label: 'Detection accuracy', passed: 174, total: 186 },
            { label: 'Expected errors detected', passed: 135, total: 147 },
            { label: 'Exception type', passed: 135, total: 137 },
            { label: 'Categorization', passed: 131, total: 134 },
            { label: 'Duplicate groups', passed: 6, total: 6 },
            { label: 'Unsupported handled', passed: 33, total: 33 },
            { label: 'Holdout overall pass', passed: 34, total: 35 },
          ],
          note: 'Detection accuracy counts every case with an expected detection or no-detection result: 147 expected a detection and 39 expected none. Sources: 21 executable fixtures, 74 CPython traceback cases, 45 MIT-licensed browser and Node captures, 20 reproduced scenarios and 26 synthetic edge cases. Exception-type and category scores use different cases. The holdout split was frozen before the final run.',
        },
        {
          kicker: 'Live local model · 40 cases',
          title: 'Qwen4 explanations, automated checks',
          metrics: [
            { value: '40 / 40', label: 'schema-valid responses', detail: '0 baseline fallbacks' },
            { value: '38 / 40', label: 'automated checks passed', detail: '2 answers exceeded the 500-word budget' },
            { value: '37 / 37', label: 'expected exceptions named', detail: '36 / 36 expected top files named' },
            { value: '15.8 s', label: 'median latency', detail: 'P95 20.8 s, P99 21.2 s' },
          ],
          bars: [
            { label: 'Schema-valid response', passed: 40, total: 40 },
            { label: 'Six questions complete', passed: 38, total: 40 },
            { label: 'Causal claims hedged', passed: 40, total: 40 },
            { label: 'Expected exception named', passed: 37, total: 37 },
            { label: 'Expected top file named', passed: 36, total: 36 },
          ],
          note: 'These checks are heuristics: they verify schema validity, question completeness, hedging and whether cited files and lines exist in the log. They do not prove an explanation is factually correct.',
        },
      ],
      caveat:
        'Measured on one development machine (Python 3.14.4, Node 26.13, Linux x86_64) with Qwen4 35B-A3B served locally by PolyStrata. The live model run is one snapshot and is not guaranteed to reproduce across hardware or sampling. A separate rubric pass was scored by the same model, not by people. Known limits remain: Python ExceptionGroup and Node uncaughtException ENOENT are not parsed, and four CPython pairs share a fingerprint because chain structure and caret position are not fingerprint inputs. No adoption, download or user-study numbers are claimed.',
    },
    tradeoff:
      'Parsing is regex-based and covers common Python, JavaScript and Node formats, not every runtime. Fingerprinting uses only the top frame and normalized message, tuned to avoid splitting duplicates; the cost is four documented cross-group collisions. The VS Code extension needs the local backend running, which keeps one implementation of parsing and prompts at the price of a setup step. The fallback returns a labelled baseline instead of retrying the model, so the user always gets an answer and knows where it came from.',
    learned:
      'A benchmark is only useful when it reports what failed. The committed report lists 12 missed errors: 10 Python ExceptionGroup traces, one Node uncaughtException ENOENT trace and one intentionally truncated log. It also lists four fingerprint collisions, which turned into clearer next steps than a single pass rate would have. Measuring the model separately from the deterministic pipeline also made the product rule easy to defend: determinism decides, and the model only explains.',
    next: 'Add a strict fingerprint mode with more frames in the hash, parse Python ExceptionGroup and Node uncaughtException ENOENT logs, add JSON and CSV history export, and run a human evaluation of AI explanations to compare with the automated checks and the same-model rubric.',
    snippet: {
      file: 'backend/app/fingerprint.py',
      href: `${tracebackRepo}/blob/main/backend/app/fingerprint.py`,
      language: 'python',
      caption:
        'Fingerprinting is deliberately simple and inspectable. Volatile parts of a message are normalized, the top frame contributes only its file basename and function name, and the first 16 hex characters of SHA-256 become the group key.',
      code: `def compute_fingerprint(parsed: ParsedTrace) -> str:
    top = parsed.frames[0] if parsed.frames else None
    identity = "|".join(
        [
            parsed.language or "unknown",
            (parsed.exception_type or "<no-exception>").lower(),
            normalize_message(parsed.message),
            frame_signature(
                top.file if top else None,
                top.function if top else None,
            ),
        ]
    )
    digest = hashlib.sha256(identity.encode("utf-8")).hexdigest()
    return digest[:16]`,
    },
    links: [
      { label: 'Marketplace listing', href: tracebackMarketplace },
      { label: 'Demo video', href: 'https://shervinbabaei2007.github.io/Traceback/traceback-demo.mp4' },
      { label: 'Featured on The Vibe 100', href: tracebackVibe100 },
    ],
    github: tracebackRepo,
    live: 'https://shervinbabaei2007.github.io/Traceback/#/demo',
    access: { kind: 'open', cta: 'Explore sample errors', note: 'No install: pre-generated demo analyses' },
    video: {
      src: '/projects/traceback-promo.mp4',
      poster: '/projects/traceback-wordmark.webp',
      caption:
        'The narrated Traceback promo: a 25-line Python script and a 25-line JavaScript script with one bug each. Traceback explains the error, the code is fixed, and a big check mark confirms it. Plus how fingerprints and the safety checks work.',
      captions: '/projects/traceback-promo.vtt',
    },
    screenshots: [
      {
        src: '/projects/traceback-wordmark.webp',
        alt: 'The Traceback title on a deep plum background, with a dark code window showing a ZeroDivisionError, a large coral magnifying glass, a cream plain-English explanation card and a local-first badge.',
        caption: 'The Traceback wordmark and debugging illustration',
      },
      {
        src: '/projects/traceback-demo.webp',
        alt: 'The Traceback interactive demo: a list of example Python and JavaScript errors on the left, with the Python ZeroDivisionError log on the right above what the deterministic pipeline found: exception type ZeroDivisionError, category runtime, severity Medium and fingerprint 83bc4e389b744153.',
        caption: 'The error log and what the deterministic pipeline found',
      },
      {
        src: '/projects/traceback-analysis.webp',
        alt: 'The Traceback interactive demo page with the ZeroDivisionError log, its parsed fields, two stack frames and the start of a six-question analysis labelled Baseline and “Demo data, pre-generated, not live AI”.',
        caption: 'A full analysis view in the public demo',
      },
      {
        src: '/projects/traceback-practice.webp',
        alt: 'A Traceback practice exercise for an empty-list ZeroDivisionError: the explanation, two of three progressive hints, and side-by-side before and after code with fix steps, the concept Edge Case and prevention advice.',
        caption: 'A guided exercise with hints and before and after code',
      },
      {
        src: '/projects/traceback-fingerprint.webp',
        alt: 'Traceback duplicate detection: a ZeroDivisionError from a Linux path and one from a Windows path at different line numbers both show fingerprint 83bc4e389b744153 with a match badge, while a different TypeError shows a different fingerprint and no match.',
        caption: 'The same error on Linux and Windows produces one fingerprint',
      },
      {
        src: '/projects/traceback-dark.webp',
        alt: 'The Traceback interactive demo in the dark theme, showing the example list, the ZeroDivisionError log and the parsed fields.',
        caption: 'The interactive demo in the dark theme',
      },
      {
        src: '/projects/traceback-vscode.webp',
        alt: 'The Traceback Error Analysis sidebar in VS Code: Backend connected and AI ready indicators for a local Qwen4 model, an error textarea, a Beginner mode selector, an Analyze button and a local-first privacy note.',
        caption: 'The VS Code extension sidebar, connected to a local backend and model',
      },
    ],
    stack: [
      'Python',
      'FastAPI',
      'Pydantic',
      'SQLAlchemy',
      'SQLite',
      'SQL',
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'shadcn/ui',
      'VS Code Extension API',
      'Local LLMs',
      'Claude',
      'PolyStrata',
      'Qwen4',
      'Docker',
      'Git',
      'GitHub Actions',
      'pytest',
      'Vitest',
    ],
    mainStack: ['Python', 'FastAPI', 'React', 'TypeScript', 'SQLite'],
  },
  {
    slug: 'tu-do',
    name: 'Tu-Do',
    cover: {
      src: '/projects/tu-do-wordmark.webp',
      alt: 'The Tu-Do logo in cream and yellow on a deep blue background, above a signed sponsorship agreement with a highlighted logo-files clause, two floating task cards and a December 2026 calendar with December 7 checked.',
    },
    limits: [
      'The live app asks you to sign up; the screenshot walkthrough on this page shows the workflow without an account.',
      'All data is stored in the browser. Staff on different computers do not share a calendar yet.',
      'The public demo uses sample sponsors, agreements and amounts. The agreements and amounts are made up.',
      'The contract reader is teammate work; my part is the review step and the team delivery workflow.',
    ],
    example: {
      title: 'Agreement → staff review → calendar',
      intro: 'One sponsorship promise, followed through the real app: the sponsor will send logo files by December 7.',
      steps: [
        {
          label: 'Upload',
          text: 'Staff upload the signed agreement. Teammates’ contract reader suggests tasks, each tied to the sentence it came from.',
        },
        {
          label: 'Staff review',
          text: 'I connected upload to the Review tasks dialog (PR #41), where staff keep, edit or dismiss each suggestion. Only saved tasks are created with the contract.',
        },
        {
          label: 'Calendar',
          text: 'Saving creates the contract, its kept tasks and a reminder for each payment on the calendar.',
        },
      ],
      note: 'The screenshot walkthrough under “Follow one commitment” shows the same flow in four screens.',
    },
    category: 'Frontend',
    flagship: true,
    date: 'Sep – Dec 2026',
    kicker: 'Client project, six-person team',
    subtitle:
      'A sponsorship tracker for the Tri-Cities Chamber of Commerce: upload a signed agreement, check what it asks for, and every payment and promise lands on one calendar.',
    catchphrase: 'Every sponsorship promise, on one calendar.',
    tagline:
      'For the Tri-Cities Chamber of Commerce: turn a signed sponsorship agreement into a calendar of payments and promises to sponsors.',
    nonTechnicalSummary:
      'The Chamber’s sponsorship payments and promises were spread across contracts, spreadsheets and email, so one could be missed. Tu-Do turns each signed agreement into dated tasks on one calendar for staff and interns.',
    summary:
      'A Next.js app our BCIT team of three developers and three designers built for the Tri-Cities Chamber of Commerce and handed over in December 2026. I was one of the three developers.',
    role: 'Developer, six-person team',
    team: `A BCIT team of three developers and three designers. On the developer side I wrote ${tudoPrsLine}. Tina Shabestari built the payment and renewal reminder dashboards.`,
    highlight: 'Client project, handed over December 2026',
    result:
      'Developer on a six-person team: set up its testing workflow, resolved all seven client-reported issues, and delivered a sponsorship tracker to the Tri-Cities Chamber of Commerce',
    cardProof: 'Developer, six-person team · fixed all seven client-reported issues · handed over December 2026',
    cardPart: 'I built the step where staff check each suggested task before it reaches the calendar.',
    accomplishments: [
      { figure: '35', text: 'of the team’s 75 merged pull requests were mine' },
      { figure: '7 / 7', text: 'client-reported issues resolved' },
      { figure: '6-person', text: 'client team for the Tri-Cities Chamber of Commerce' },
    ],
    previewShot: {
      src: '/projects/tu-do-review.webp',
      narrowSrc: '/projects/tu-do-review-card-narrow.webp',
      alt: 'Tu-Do’s Review tasks dialog: choose which tasks to keep. “Get logo files from the partner”, due December 7, 2026, is expanded to show the contract sentence it came from; two other suggested tasks are shown as not yet saved.',
      caption: 'Review tasks: staff check each suggestion against the sentence it came from',
    },
    decisions: [
      {
        title: 'Put every unpaid contract payment on the calendar, in sync both ways',
        problem:
          'Payments and promises lived across contracts, spreadsheets and email, so a due date or a sponsor promise could be missed.',
        decision:
          'Saving a contract creates one calendar task per unpaid payment. Ticking either the task or the payment updates the other, and deleting the contract removes its tasks.',
        why: 'Staff already check one calendar each morning, so payments and promises belong there instead of in a second reminders list.',
        tradeoff:
          'Data stays in the browser, so staff on different computers do not share a calendar yet. The types use ids so the store can move to a database later.',
        outcome:
          'Unit tests on the planner store pin each case: payments and tasks stay in sync, and deleting a contract removes its tasks.',
      },
      {
        title: 'Review suggested tasks before they reach the calendar',
        problem:
          'A contract reader can misread an agreement or suggest tasks staff do not want, and a wrong date on the calendar is worse than no suggestion.',
        decision:
          'After upload, the Review tasks dialog shows each suggestion with the sentence it came from. Staff keep, edit or dismiss each one, and only saved tasks are created with the contract.',
        why: 'Staff stay in control and can check every task against the signed agreement in one step.',
        tradeoff:
          'Review adds a step before saving. The reader itself is teammate work, so my part is the review step, the save flow and the tests around it.',
        outcome:
          'Pull request #41 connected upload to the review dialog; the four-screen walkthrough shows one task kept while two other suggestions never reach the calendar.',
      },
      {
        title: 'Make the team workflow and tests part of the delivery',
        problem:
          'Six people worked on the client app, and unit tests passed while staff still hit bugs such as the theme switching between light and dark.',
        decision:
          'Set up the Git workflow, pull-request template, rules against pushing to main or reading .env files, and the first 46 Vitest tests. Fixed all seven client-reported items in one pull request with regression tests.',
        why: 'A shared workflow keeps a six-person team moving, and tests protect the fixes that came out of real client testing.',
        tradeoff:
          'Early process work takes time away from features, and the theme fix had to migrate an existing storage key so staff kept their choice.',
        outcome:
          'Authored 35 of the team’s 75 merged pull requests, resolved all 7 client-reported issues and handed the app to the Chamber in December 2026.',
      },
    ],
    signal: {
      problem:
        'Chamber staff tracked sponsor payments and promises by hand across contracts, spreadsheets and email, so details could be missed.',
      ownership: `On a team of three developers: set up the team’s Git workflow and first unit tests, and wrote ${tudoPrsLine}, including the staff review step for uploaded contracts.`,
      decision:
        'Make every unpaid contract payment a task on the calendar, kept in sync both ways with the payment, instead of a separate reminders list.',
      evidence: `${tudoPrsLine}, all 7 client-reported issues fixed in #61, the store tests that keep contracts and tasks in sync, and a walkthrough that needs no account.`,
    },
    audience: 'Sponsorship staff and interns at the Tri-Cities Chamber of Commerce',
    overviewTitle: 'The problem',
    overview: [
      'The Tri-Cities Chamber of Commerce funds its events through sponsorships, and every signed agreement carries payment dates and promises to the sponsor: logo files, tables, tickets, recognition. In our first meeting, staff told us those details were typed in by hand and then lived across contracts, spreadsheets and email. A payment could be missed or a promise forgotten, and short-term interns struggled to find what was due.',
      'Tu-Do keeps each agreement, its payments and its promises on one calendar and task list. We built it during our BCIT term and revised it after a round of usability testing and a round of client testing.',
    ],
    walkthroughLabel: 'Follow one commitment',
    walkthroughIntro:
      'One promise from a sample agreement, followed through the real app: the sponsor will send logo files by December 7. The agreement, partner and amounts are sample data.',
    walkthrough: [
      {
        step: 'Upload the signed agreement. Review tasks lists what the contract asks for, each with the sentence it came from. Staff keep “Get logo files from the partner” and leave the other two unsaved.',
        shot: 2,
      },
      {
        step: 'Check the form before saving. The reader filled in the event, total, dates and both payments; in this sample it missed the partner, so it was picked by hand.',
        shot: 3,
      },
      { step: 'Save. The contract is created with the kept task and a reminder for each payment.', shot: 4 },
      {
        step: 'Open the calendar. December 7 holds the logo task, tied to the gala and the partner.',
        shot: 1,
      },
    ],
    evidence: {
      src: '/projects/tu-do-review.webp',
      narrowSrc: '/projects/tu-do-review-narrow.webp',
      alt: 'Tu-Do’s Review tasks dialog with three tasks read from a sample sponsorship agreement for the Business Excellence Gala. “Get logo files from the partner”, due December 7, 2026, is marked to keep and expanded to show its source: “The Sponsor will provide high-resolution logo files by December 7, 2026.” Two more, reserving a table and recognizing the partner online, are due December 10 and not yet saved.',
      title: 'How staff decide what reaches the calendar',
      points: [
        {
          label: 'Compare with the agreement',
          text: 'Each suggested task shows the sentence it came from. Here: “The Sponsor will provide high-resolution logo files by December 7, 2026.” I connected upload to this review step and wrote what happens on Save (PR #41); the contract reader that fills it is teammates’ work.',
        },
        {
          label: 'Keep, edit or dismiss',
          text: 'Only saved tasks are created with the contract, as the footer says. The other two suggestions never reach the calendar.',
        },
      ],
    },
    cardShot: {
      src: '/projects/tu-do-review-card.webp',
      narrowSrc: '/projects/tu-do-review-card-narrow.webp',
      alt: 'Tu-Do’s Review tasks dialog: “Choose which tasks to keep.” The task “Get logo files from the partner”, due December 7, 2026, is expanded to show the contract sentence it came from.',
      caption: 'Staff check a suggested task against its source sentence',
      fit: 'wide',
    },
    mine: [
      {
        text: 'Set up the team’s Git workflow and wrote its first 46 unit tests with Vitest. Also added a PR template that keeps the docs current and shared Claude Code rules that block pushes to main and reads of .env files.',
        links: [{ label: 'PR #4', href: `${tudoRepo}/pull/4` }],
      },
      {
        text: 'Connected contract upload to a Review tasks step. Choosing a file opens a dialog of suggested tasks; staff save, edit or dismiss each one, and only the saved ones are created with the contract or event. I wrote the suggestion logic test-first.',
        links: [{ label: 'PR #41', href: `${tudoRepo}/pull/41` }],
      },
      {
        text: 'Turned contract payments into calendar tasks. Saving a contract creates one task per unpaid payment, ticking either the task or the payment updates the other, and deleting the contract removes its tasks. Unit tests on the store pin each of those cases.',
        links: [
          { label: 'Commit 19e16be', href: `${tudoRepo}/commit/19e16be` },
          { label: 'Store tests', href: `${tudoRepo}/blob/main/tri-cities-chamber/hooks/use-planner-store.test.ts` },
        ],
      },
      {
        text: 'Applied both rounds of feedback. After usability testing, an event can have several sponsors, and a hidden email and phone requirement that made the form impossible to submit is gone. After client testing, I fixed all seven reported items in one pull request.',
        links: [
          { label: 'PR #47', href: `${tudoRepo}/pull/47` },
          { label: 'PR #61', href: `${tudoRepo}/pull/61` },
        ],
      },
    ],
    feedback: {
      problem: 'In client testing, staff reported that the app switched between light and dark mode at random.',
      cause:
        'The Settings page saved the theme under one browser storage key (theme), while the theme menu and the startup script read another (chamber-theme). Each page kept overriding the other.',
      change:
        'I moved everything to one key, carried over any value saved under the old one, and made “Default” follow the computer when it changes mode. New tests cover how the saved choice is picked from the two keys.',
      links: [
        { label: 'PR #61', href: `${tudoRepo}/pull/61` },
        { label: 'lib/theme.test.ts', href: `${tudoRepo}/blob/main/tri-cities-chamber/lib/theme.test.ts` },
      ],
    },
    outcome:
      'Handed over to the Tri-Cities Chamber of Commerce in December 2026; it is now theirs to use and build on. We have no usage or time-saved figures from the Chamber yet.',
    tradeoff:
      'We kept Tu-Do’s data in the browser, with no database or API of its own (the only server piece is a small Auth.js sign-in route, and the public demo skips it), so the client could react to working screens within weeks instead of waiting on a database. The cost is that staff on different computers do not share data yet. The types refer to each other by id, like database tables, so the store can be swapped for database calls without changing the screens.',
    learned:
      'Our unit tests passed while staff still hit bugs, such as the theme switching because two keys each worked on their own. Testing with the people who will use the app found problems that code review did not.',
    next: 'Move the data from the browser to a shared database, building on a teammate’s database sandbox (a Prisma schema mapped to Supabase tables), so every staff member sees the same calendar. Then check the contract reader against more of the Chamber’s own agreements.',
    architecture: [
      { label: 'Upload', detail: 'PDF or Word, read in the browser' },
      { label: 'Contract reader', detail: 'Pattern rules, no AI' },
      { label: 'Review tasks', detail: 'Staff keep, edit or dismiss' },
      { label: 'Planner store', detail: 'Contracts, payments, tasks in sync' },
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'shadcn/ui',
      'Vitest',
      'Vercel',
      'Git',
      'Figma',
      'Claude Code',
    ],
    mainStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vitest'],
    teamRepo: tudoRepo,
    live: 'https://tu-do-tricities.vercel.app',
    access: { kind: 'account', note: 'Sign-up required' },
    cardLink: { label: 'View walkthrough', href: '/work/tu-do#walkthrough' },
    links: [{ label: 'Project brochure (PDF)', href: '/projects/tu-do-brochure.pdf' }],
    video: {
      src: '/projects/tu-do-promo.mp4',
      poster: '/projects/tu-do-wordmark.webp',
      caption:
        'The two-minute Tu-Do promo video: a Chamber staff member before and after Tu-Do, the team behind it, and the real app screens.',
      captions: '/projects/tu-do-promo.vtt',
    },
    keyPr: {
      number: 41,
      title: 'Open Review tasks dialog after a document upload',
      href: `${tudoRepo}/pull/41`,
      note: 'Where upload meets review. It turned the hard-coded Review tasks mock-up into a dialog that takes real tasks, opened it after a file is chosen on Add Event and New contract, and creates the saved tasks when the form is submitted.',
    },
    screenshots: [
      {
        src: '/projects/tu-do-wordmark.webp',
        alt: 'The Tu-Do logo in cream and yellow on a deep blue background, above a signed sponsorship agreement with a highlighted logo-files clause, two floating task cards and a December 2026 calendar with December 7 checked.',
        caption: 'The Tu-Do wordmark and contract-to-calendar illustration',
      },
      {
        src: '/projects/tu-do-calendar-light.webp',
        alt: 'The full Tu-Do calendar in light mode: the December 2026 month grid with Monday, December 7 selected, the day panel showing “Get logo files from the partner” for the Business Excellence Gala and Coastline Credit Union, and the Coming up task list.',
        caption: 'The full calendar in the light theme, with the day panel and tasks',
      },
      {
        src: '/projects/tu-do-review-step.webp',
        alt: 'Review tasks dialog listing three tasks from a sample agreement. The logo-files task, due December 7, is marked to keep and expanded to show the contract sentence it came from.',
        caption: 'Staff keep the logo task after checking it against its sentence',
      },
      {
        src: '/projects/tu-do-contract-form.webp',
        alt: 'New contract form filled from the uploaded agreement: Coastline Credit Union, the Business Excellence Gala, a total of 4000, signed 2026-11-24, expiring 2027-11-24, and two payments of 2000 due December 4 and December 18.',
        caption: 'Staff check what the reader filled in before saving',
      },
      {
        src: '/projects/tu-do-contract.webp',
        alt: 'The saved contract for Coastline Credit Union: $4,000 for the Business Excellence Gala on December 10, nothing received yet, and Deposit and Balance payments due Friday December 4 and Friday December 18.',
        caption: 'The saved contract, with both payments waiting',
      },
    ],
    snippet: {
      file: 'tri-cities-chamber/lib/theme.ts',
      href: `${tudoRepo}/blob/main/tri-cities-chamber/lib/theme.ts`,
      language: 'ts',
      caption:
        'The fix for the theme that switched at random. Two keys each worked on their own; this reads the old one once, moves its value to the shared key and deletes it, so the Settings page and the theme menu always agree.',
      code: `/** The key the old Settings page used. Read once so people keep their
 * choice, then removed. */
export const LEGACY_THEME_STORAGE_KEY = 'theme';

export function pickSavedTheme(
  current: string | null,
  legacy: string | null,
): ThemeChoice {
  if (current === 'default' || current === 'light' || current === 'dark') {
    return current;
  }
  return parseThemeChoice(legacy);
}

export function readThemeChoice(): ThemeChoice {
  try {
    const current = window.localStorage.getItem(THEME_STORAGE_KEY);
    const legacy = window.localStorage.getItem(LEGACY_THEME_STORAGE_KEY);
    const choice = pickSavedTheme(current, legacy);
    if (legacy !== null) {
      window.localStorage.setItem(THEME_STORAGE_KEY, choice);
      window.localStorage.removeItem(LEGACY_THEME_STORAGE_KEY);
    }
    return choice;
  } catch {
    // Storage can be blocked; fall back to following the computer.
    return 'default';
  }
}`,
    },
  },
  {
    slug: 'signaldesk',
    name: 'SignalDesk',
    cover: {
      src: '/projects/signaldesk-wordmark.webp',
      alt: 'The SignalDesk title on a warm yellow background, above a folded newspaper and a review card comparing agreement and difference across outlets, with a blue lightning-bolt card and a “Group same story” badge.',
    },
    limits: [
      'The public demo is read-only; choose “Browse read-only”, open a story, and compare two reports about the same event.',
      'Claim matching compares wording, not meaning, so two outlets saying the same thing differently may not be linked.',
      'Optional AI and embedding features fall back to rules when they are missing or fail.',
    ],
    example: {
      title: 'Agreement and disagreement side by side',
      intro: 'Before the pipeline, here is what the app is trying to tell apart on one event.',
      steps: [
        {
          label: 'Agreement',
          text: 'Two or more outlets make the same claim and their figures are within 5% of each other, so the claim counts as agreed.',
        },
        {
          label: 'Disagreement',
          text: 'Every pair of outlets differs by more than 5%, so the claim is marked disputed and each outlet’s figure is shown as evidence.',
        },
        {
          label: 'No winner',
          text: 'The app never declares an outlet right or wrong; it shows the conflicting figures and points to the source reports.',
        },
      ],
      note: 'Sentence matching removes the numbers before comparing wording, so different figures on the same claim are examined together.',
    },
    category: 'Full-stack',
    flagship: true,
    date: 'Nov 2026',
    subtitle: 'A news dashboard that groups reports of one event and shows where outlets agree and disagree.',
    catchphrase: 'Cut through the noise. See the story behind the headlines.',
    tagline: 'See what news outlets agree on, and where their numbers differ, for the same event.',
    audience: 'Readers who want to compare how outlets cover the same event',
    nonTechnicalSummary:
      'One event is covered by many outlets in different words, so it is hard to tell what they all say and what only one claims. SignalDesk reads their feeds, puts reports of the same event together, and lists the claims they agree on and the figures they dispute.',
    summary:
      'A news dashboard that groups reports of one event, compares claims across outlets, and shows where they agree and where their figures differ. Built with FastAPI and React.',
    role: 'Solo project, design to deployment',
    team: 'Built solo.',
    highlight: `${signaldeskTestsLine}, ${facts.signaldesk.commits} commits, works with no API keys`,
    result:
      'Shows where outlets agree and where their numbers differ, with evidence for every claim and a page that monitors the pipeline',
    cardProof: 'Shows where outlets agree and differ · safe web fetches · private workspaces',
    outcome: `Built solo, with ${signaldeskTotalTests} automated tests and a dashboard of its own pipeline health.`,
    cardPart: 'I designed and built the whole product alone, from the backend and data model to deployment.',
    accomplishments: [
      { text: 'Built the end-to-end news comparison pipeline, from feed ingestion to claim matching' },
      { text: 'Built the React dashboard for stories, claims and pipeline health' },
      { figure: '332', text: 'automated tests with fakes for the network and model' },
    ],
    previewShot: {
      src: '/projects/signaldesk-story.webp',
      alt: 'SignalDesk story page for “What happened overnight with the Microsoft global outage?”, 12 reports from 9 outlets, with a story brief listing what everyone agrees on and where outlets differ, and a claim-by-claim list below.',
      caption: 'One story, compared: what outlets agree on and where their figures differ',
    },
    decisions: [
      {
        title: 'Compare claims by wording so the app works with no API keys',
        problem:
          'Outlets describe one event in different words and with conflicting figures, and paid AI services would make the core feature fragile and costly.',
        decision:
          'Match claims across outlets by normalized wording with numbers removed, group stories by shared headline words with a 48-hour gap limit, and mark a figure disputed only when two or more outlets differ by more than 5%. AI and embeddings are optional and fall back to rules.',
        why: 'The app runs with no keys or paid services, works offline, and every brief can be traced back to source sentences.',
        tradeoff:
          'Wording matching misses two outlets saying the same thing in different words. Matching by meaning would need an embedding for every sentence.',
        outcome:
          'The live demo and public repository work without API keys; 332 automated tests use fakes for the network and model so they run in CI.',
      },
      {
        title: 'Show disagreement instead of a verdict, and withhold thin scores',
        problem:
          'Readers want to see where outlets differ, but a score built on too little evidence would mislead them.',
        decision:
          'Show each outlet’s figure beside the claim, never declare an outlet right or wrong, and withhold a source score when the evidence is thin.',
        why: 'A comparison tool is only useful if the user can see what supports each claim and what does not.',
        tradeoff:
          'Fewer scores and conclusions: a claim only one outlet makes stays separate rather than looking like a dispute.',
        outcome:
          'Tests pin that a source score is withheld on thin evidence; the story brief keeps single-outlet figures apart from agreed and disputed claims.',
      },
      {
        title: 'Check every visitor-supplied feed URL and pin the connection',
        problem:
          'Visitors can add their own feed URLs. A hostile DNS server could answer one address for the safety check and a private address for the real connection.',
        decision:
          'Validate every URL and redirect hop, refuse non-public addresses, then connect to the exact address that was checked while keeping the hostname for the Host header and TLS.',
        why: 'Checking a name once is not enough; the connection must go to the address the guard approved.',
        tradeoff:
          'Redirects are followed by hand with a body size cap, and the guard needs tests with a fake resolver that changes its answer.',
        outcome:
          'Fixed in commit 0437a86. Tests cover a private address refusal and a resolver that switches answers; netguard.py is shown on this page.',
      },
    ],
    signal: {
      problem:
        'Reports of one event arrive from many outlets in different words, so readers cannot easily see what outlets agree on or where figures differ.',
      ownership:
        'The whole product: FastAPI backend, React dashboard, database models, CI, and the Docker and Vercel setup.',
      decision:
        'Show disagreement between outlets instead of a verdict, and withhold a source score when the evidence is thin.',
      evidence:
        'Runs with no API keys and falls back to rules when optional AI or embeddings are missing. A live app, a public repository with CI, and the netguard.py source shown below.',
    },
    overview: [
      'SignalDesk is a website that reads dozens of news feeds and does the comparing for you. It puts the reports about one event into a single story, then shows what the outlets agree on and where they give different figures.',
      'I built it because reading five outlets about one event to see who says what is slow, and I wanted every claim and score to show how it was reached. It works with no keys or paid services. A language model and an embeddings service are optional upgrades, and each one falls back cleanly when it is missing or fails.',
    ],
    features: [
      {
        title: 'Stories, not a pile of articles',
        text: 'Reports of the same event are grouped by the words in their headlines and, when embeddings are on, by meaning. With embeddings on, a guard splits groups that grew too large.',
      },
      {
        title: 'Claim by claim',
        text: 'For each story it lists claims that two or more outlets make, claims where outlets give different figures, and figure claims only one outlet makes.',
      },
      {
        title: 'Coverage over time',
        text: 'A story keeps its identity across days, so you can see reports per day, which outlets joined when, and who was first.',
      },
      {
        title: 'Outlet profiles that show their working',
        text: 'Each outlet gets a profile from bylines, dates, linked sources and corrections. It describes how an outlet publishes, not whether it is right, and it withholds a score when there is too little evidence.',
      },
      {
        title: 'Its own health page',
        text: 'Every fetch cycle and feed is recorded: failures, response times, throughput and backlog. A dead feed counts as a failure, not as “0 new articles”.',
      },
      {
        title: 'Private workspaces',
        text: 'A visitor can add their own feeds and watchlist in a workspace nobody else can see, or take a one-click tour of the shared data.',
      },
    ],
    howItWorks: [
      'The server fetches the RSS feeds on a schedule, drops duplicates and analyses each article.',
      'It reads each article’s page for the text, image and signs of transparency such as a byline.',
      'If embeddings are on, it adds a meaning vector for each headline.',
      'Headlines are grouped into stories by shared words and, when available, by meaning.',
      'For each story it compares claims across outlets and writes a brief, with a model if one is set up, or by rules if not.',
      'The dashboard shows the stories, the claims, the outlet profiles, and a page with the health of the pipeline.',
    ],
    mine: [
      'Built the FastAPI backend: feed ingestion, page enrichment, a scheduler, SQLite by default and PostgreSQL through one variable, and automatic migrations.',
      'Grouped reports of the same event by shared headline words, with a 48-hour gap limit and an optional meaning-based match when embeddings are on. Groups over 25 reports get a stricter split.',
      'Wrote the claim comparison: it picks sentences with figures, quotes or attributed statements, matches them across outlets by wording, and marks two outlets’ figures as disputed when they differ by more than 5%.',
      'Built private workspaces with signed, stateless tokens, per-visitor limits, and an SSRF guard (a check that stops the server fetching private addresses) on every feed a stranger adds.',
      {
        text: 'Closed a security gap in that guard: a hostile DNS server could answer one address for the check and another for the connection. Each request now connects to the exact address that was checked, keeps the name for the Host header and the certificate check, and has tests with a fake resolver that changes its answer.',
        links: [
          {
            label: 'Commit',
            href: 'https://github.com/ShervinBabaei2007/SignalDesk/commit/0437a86aaf92582fb537fc9ed7beefc732fe7289',
          },
        ],
      },
      'Added pipeline observability: run history, per-feed failures, p50 and p95 latency, and the page-read rate.',
      `Built the React 19, Tailwind and shadcn/ui dashboard, wrote ${signaldeskTestsLine} with fakes for the network and the model (they check, for example, that a source score is withheld when the evidence is thin, and that one visitor’s workspace feeds stay invisible to another), and set up Docker and GitHub Actions CI.`,
    ],
    tradeoff:
      'Claim matching is by wording, not by meaning. It catches conflicting numbers well, but it misses two outlets saying the same thing in different words. Matching by meaning would be better, but it would need an embedding for every sentence, and I wanted the app to work offline.',
    learned:
      'When a tool compares sources, the honest part is what it refuses to say. Withholding a score on thin evidence and calling a claim “single” instead of “agreed” made the results smaller but more believable.',
    next: 'Embed sentences instead of headlines so claims match by meaning, and share the rate limits across instances; today they are kept in memory, so on serverless they are best-effort.',
    architecture: [
      { label: 'RSS feeds', detail: 'Fetch, dedupe, analyse' },
      { label: 'Enrich + embed', detail: 'Page text, optional vectors' },
      { label: 'Cluster + compare', detail: 'Stories, claims, events' },
      { label: 'FastAPI + React', detail: 'Dashboard, API, pipeline page' },
    ],
    stack: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'shadcn/ui',
      'SQL',
      'PostgreSQL',
      'SQLite',
      'Docker',
      'Git',
      'GitHub Actions',
      'Vercel',
    ],
    mainStack: ['Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'Docker'],
    github: 'https://github.com/ShervinBabaei2007/SignalDesk',
    live: 'https://signaldesk-lemon.vercel.app',
    access: { kind: 'guest', cta: 'Try the demo', note: 'No sign-up needed: choose “Browse read-only”' },
    video: {
      src: '/projects/signaldesk-promo.mp4',
      poster: '/projects/signaldesk-wordmark.webp',
      caption:
        'The narrated SignalDesk promo in plain words: how reports group into one story, what counts as agreed, disputed or single, the real demo screens, and what p50 and p95 mean for pipeline health.',
      captions: '/projects/signaldesk-promo.vtt',
    },
    cardShot: {
      src: '/projects/signaldesk-brief.webp',
      narrowSrc: '/projects/signaldesk-differ.webp',
      alt: 'SignalDesk story brief for the Microsoft outage, with the claims outlets agree on, on the left, and the figures only one outlet reports on the right.',
      caption: 'Where outlets agree, and where their figures differ',
      fit: 'wide',
    },
    evidence: {
      src: '/projects/signaldesk-brief.webp',
      narrowSrc: '/projects/signaldesk-differ.webp',
      alt: 'SignalDesk story brief for “What happened overnight with the Microsoft global outage?”, 12 reports from 9 outlets. Left: what everyone agrees on, with 5 outlets citing 365 and 2 citing 430 million. Right: where outlets differ, with single figures from CNBC (100 million), The Guardian (90%) and Ars Technica (450 million).',
      title: 'One story, compared',
      caption: 'Single-outlet figures are kept apart, not marked as disputes.',
      points: [
        {
          label: 'What the outlets reported',
          text: 'The Microsoft outage: 12 reports from 9 outlets. Five cite Microsoft 365 and two cite its 430 million users, but CNBC, The Guardian and Ars Technica each give a figure no other outlet does: 100 million, 90% and 450 million.',
        },
        {
          label: 'The rule',
          text: 'A claim counts as disputed only when two or more outlets make it and their figures differ by more than 5%. CNBC’s 100 million has no second outlet to disagree with, so nothing in this story is marked disputed.',
        },
      ],
    },
    testsProve: {
      summary: `${signaldeskTotalTests} automated tests: ${signaldeskTestsLine}, with fakes for the network and model.`,
      points: [
        'A source score is withheld when the evidence is thin',
        'One visitor’s workspace feeds stay invisible to another',
        'A dead feed is recorded as a failure, not as “0 new articles”',
        'A feed URL that resolves to a private address is refused',
      ],
      note: 'The backend and frontend suites run in GitHub Actions on every push to main and on pull requests, with fakes for the network and the model.',
    },
    screenshots: [
      {
        src: '/projects/signaldesk-wordmark.webp',
        alt: 'The SignalDesk title on a warm yellow background, above a folded newspaper and a review card comparing agreement and difference across outlets, with a blue lightning-bolt card and a “Group same story” badge.',
        caption: 'The SignalDesk wordmark and news comparison illustration',
      },
      {
        src: '/projects/signaldesk-story.webp',
        alt: 'A story page about a Microsoft outage with a brief, what outlets agree on, and a claim-by-claim list.',
        caption: 'One story, compared across outlets',
      },
      {
        src: '/projects/signaldesk-dashboard.webp',
        alt: 'SignalDesk dashboard with article totals, a sentiment trend, a daily brief and a feed of grouped stories.',
        caption: 'Dashboard',
      },
      {
        src: '/projects/signaldesk-reader.webp',
        alt: 'An article page with a plain summary, key points, and a list of the other outlets that covered the same event.',
        caption: 'One article, with a summary and key points',
      },
      {
        src: '/projects/signaldesk-landing.webp',
        alt: 'The SignalDesk home page with buttons to open a private workspace or take a demo tour, above a preview of the dashboard.',
        caption: 'Home page',
      },
      {
        src: '/projects/signaldesk-mobile.webp',
        alt: 'SignalDesk dashboard on a phone.',
        caption: 'On a phone',
      },
    ],
    snippet: {
      file: 'backend/app/netguard.py',
      href: 'https://github.com/ShervinBabaei2007/SignalDesk/blob/main/backend/app/netguard.py',
      language: 'python',
      caption:
        'Strangers can add feed URLs, so the server checks every address before it fetches: a name that resolves to a private address is refused, and so is any redirect to one. The request then goes to the exact address that was checked, so a DNS answer that changes between the check and the connection cannot reach a private host.',
      code: `def resolve_public(url: str) -> str:
    """Check \`url\` like :func:\`check_url\` and return one of the public
    addresses it resolved to."""
    parsed = urlparse(url)
    if parsed.scheme not in ("http", "https") or not parsed.hostname:
        raise UnsafeURL("Only public http(s) URLs are allowed")
    try:
        port = parsed.port
    except ValueError:
        raise UnsafeURL("Invalid port") from None
    if port not in ALLOWED_PORTS:
        raise UnsafeURL("That port is not allowed")
    try:
        infos = socket.getaddrinfo(
            parsed.hostname, port or 443, proto=socket.IPPROTO_TCP
        )
    except OSError:
        raise UnsafeURL("That host could not be resolved") from None
    # Take each resolved IP from the sockaddr tuple, stripping any IPv6
    # zone id ("%eth0").
    addresses = {info[4][0].split("%")[0] for info in infos}
    if not addresses or not all(
        ipaddress.ip_address(a).is_global for a in addresses
    ):
        raise UnsafeURL("That address is not public")
    return sorted(addresses)[0]


def fetch(
    url: str,
    *,
    headers: dict | None = None,
    timeout: float = 12.0,
    max_bytes: int = 3_000_000,
) -> httpx.Response:
    """GET \`url\`, validating the URL and every redirect hop, and reading
    at most \`max_bytes\`."""
    # trust_env=False: a proxy from the environment would look the name up
    # again itself.
    with httpx.Client(
        timeout=timeout, follow_redirects=False, trust_env=False
    ) as client:
        # The first request plus up to MAX_REDIRECTS hops, each re-checked
        # before it is requested.
        for _ in range(MAX_REDIRECTS + 1):
            target, host_header = _pinned(url, resolve_public(url))
            request = client.build_request(
                "GET",
                target,
                headers={**(headers or {}), "Host": host_header},
                extensions={"sni_hostname": urlparse(url).hostname},
            )
            resp = client.send(request, stream=True)
            # ... then follow redirects (each one goes back through
            # resolve_public) and cap the body size`,
    },
  },
  {
    slug: 'skillmatch',
    name: 'SkillMatch',
    cover: {
      src: '/projects/skillmatch-wordmark.webp',
      alt: 'The SkillMatch title above a Design Fundamentals workshop card surrounded by purple and pink puzzle pieces, a review badge and floating accents on a lavender background.',
    },
    limits: [
      'Remaining limitation: the review route still checks attendee status separately from the write; the planned fix is the same atomic update as the attend fix.',
      'The team repository holds the released app; my pull requests are linked from both the team repo and my fork.',
    ],
    example: {
      title: 'Two people, one last seat',
      intro: 'A workshop has 20 seats and 19 attendees. Alice and Bob both click Attend at the same moment.',
      steps: [
        {
          label: 'Before',
          text: 'Both requests read the workshop document with 19 attendees, and neither finds its own user in the list.',
        },
        { label: 'Race', text: 'Both push and save. The workshop ends up with 21 attendees for 20 seats.' },
        {
          label: 'Fix, later in my fork',
          text: 'One database update checks “not already attending” and “a free seat is left” together, then adds the user only if both hold.',
        },
        {
          label: 'Proof',
          text: 'A test fires eight concurrent requests at a one-seat workshop: exactly one gets 200 and seven get 409. Commit 109983a is in my fork, not the team repo.',
        },
      ],
    },
    category: 'Full-stack',
    flagship: true,
    date: 'Spring 2026',
    subtitle: 'A workshop marketplace for BCIT students: find a short class, sign up, or host your own.',
    catchphrase: 'Find a short workshop, sign up, or host your own.',
    tagline: 'Find a short workshop, sign up, or host your own.',
    audience: 'Students looking for short workshops, and anyone with a skill to teach',
    nonTechnicalSummary:
      'Students wanted an easy way to find focused workshops outside their regular courses, and to teach one if they had a skill to share. SkillMatch lets them browse, register, leave a review and host a class.',
    summary: `A workshop marketplace for BCIT students, built with React, TypeScript, Express and MongoDB. I built registration, reviews and workshop hosting, and wrote ${mergedPrsLine}.`,
    role: 'Backend & DevOps lead, 3-person team',
    team: `Three-person BCIT team with Clayton Liang and Ky Thai. I wrote ${mergedPrsLine} and ${commitsLine}.`,
    highlight: `${mergedPrsLine}, ${commitsLine}`,
    result:
      'On a three-person team: built registration, reviews and hosting. Later, in my own fork, fixed an overbooking race: 8 requests for 1 seat, exactly 1 booking',
    cardProof: '28 of 64 merged PRs · fixed an overbooking race in my fork: 8 requests, 1 seat',
    outcome:
      'Shipped registration, reviews and workshop publishing on the live team marketplace. Later, in my fork, I made the attend route atomic and added the backend’s first tests.',
    cardPart: 'I built registration, reviews and workshop publishing, and the Express routes behind them.',
    accomplishments: [
      { figure: '28 of 64', text: 'merged pull requests on a three-person team' },
      { figure: '8 requests, 1 seat', text: 'atomic attend fix in my fork: exactly one booking' },
      { text: 'Added the backend’s first tests' },
    ],
    previewShot: {
      src: '/projects/skillmatch-workshop-details.webp',
      alt: 'Workshop Info for Design Fundamentals Workshop: a Nearly Full badge, 2.6 stars from 38 reviews, the host, date, time and location, a $45 ticket price, 38 of 40 seats taken with an attendee list, and reviews.',
      caption: 'A workshop with 38 of 40 seats taken, marked Nearly Full',
    },
    decisions: [
      {
        title: 'Keep capacity in the API, not only in the disabled button',
        problem:
          'The Attend button switched off when a workshop was full, but the attend route only checked whether the user was already attending. Two people could take the last seat at the same moment.',
        decision:
          'Months later, in my fork, I replaced the read-then-write route with one conditional findOneAndUpdate that checks the host, duplicate attendance and seat count together before pushing the user.',
        why: 'A disabled button is a hint, not a rule. One database update leaves no gap between reading the seat count and writing the attendee.',
        tradeoff:
          'The fix is in my fork, not the team repository, and the review route still has the same kind of gap. The query also needs a type conversion because seats is stored as a string.',
        outcome:
          'A test fires eight concurrent requests at a one-seat workshop: exactly one gets 200 and seven get 409. The same change fixed a host check that compared an ObjectId to a string.',
      },
      {
        title: 'Build hosting a workshop as one guided flow',
        problem:
          'Hosting needs several fields, a preview and a confirmation, and losing the form when you go back makes it frustrating to use.',
        decision:
          'Build form, preview and confirmation as one sequence that posts to MongoDB, with form state restored when the host goes back to edit.',
        why: 'Hosts can check how the workshop will look before publishing, and do not lose their work if they change their mind.',
        tradeoff:
          'More client state to keep in sync with the form than separate pages, and the flow lives in one route.',
        outcome:
          'The host flow shipped end to end, alongside registration and reviews: 28 of the team’s 64 merged pull requests are mine.',
      },
      {
        title: 'Take shared first-load work off the critical path',
        problem:
          'The first visit waited on shared React and UI code, and a quiet MongoDB Atlas database could be slow on the first request of the day.',
        decision:
          'Preload key routes, split React and UI libraries into separately cached chunks, and ping Atlas every five minutes.',
        why: 'Repeat visits can reuse cached chunks, and a warm database connection avoids a cold first request.',
        tradeoff: 'Chunk splitting adds build configuration, and the keepalive adds a small scheduled request.',
        outcome:
          'Key routes preload, libraries sit in separate cached chunks, and the keepalive runs every five minutes. No before-and-after timing is claimed.',
      },
    ],
    signal: {
      problem:
        'Students needed a simple way to find and join short workshops, and instructors needed a way to publish and manage them.',
      ownership: 'Registration, reviews, and workshop publishing, with their Express routes behind JWT middleware.',
      decision:
        'Treat workshop capacity as a server rule, not only a disabled button. In my fork, I made the attend route atomic and added a test that fires eight requests at one seat.',
      evidence: `PR #70 (linked here), the attend route source, the 8-request test in my fork, and ${mergedPrsLine} and ${commitsLine} in the team repository.`,
    },
    overview: [
      'SkillMatch is a website for short workshops. Instructors can post a class, and students can find one, sign up, and leave a review afterwards.',
      'It was a BCIT course project. Most of it was built in about four weeks, from late April to late May 2026.',
    ],
    features: [
      {
        title: 'Browse by topic',
        text: 'Workshops are grouped by topic, such as front-end, back-end, graphic design, DevOps, and databases. Tap a topic to see only those.',
      },
      {
        title: 'A page for every workshop',
        text: 'Each workshop shows its schedule, its location, who is attending, and what past students said.',
      },
      {
        title: 'Sign up and get a ticket',
        text: 'Registering gives you a reference number and a QR code receipt for the workshop.',
      },
      {
        title: 'Reviews from attendees',
        text: 'Once you have attended a workshop, a star-rating form opens up for it.',
      },
      {
        title: 'Host your own',
        text: 'Anyone with a skill to share can fill in a form, preview how the workshop will look, and publish it.',
      },
      {
        title: 'Seats left at a glance',
        text: 'The attendance card changes colour as a workshop fills up, and the Attend button switches off when it is full.',
      },
    ],
    howItWorks: [
      'You sign in. The site gives you a secure pass that proves who you are each time you do something.',
      'You browse the workshops and open one that looks interesting.',
      'You register, and your name is added to the list of people attending.',
      'After you have attended, the review form opens and you can leave a star rating.',
      'To host a workshop, you fill in a form, check the preview, confirm, and the workshop is saved for everyone to see.',
    ],
    mine: [
      'Built the attend-and-review flow: completing checkout registers you as an attendee, which then unlocks a star-rating review form.',
      'Wrote the Express routes for attending, reviewing, and hosting a workshop, behind the JWT middleware that protects them.',
      'Built the host-a-workshop flow end to end: form, preview, confirmation, and a POST route that saves to MongoDB, with form state restored when you go back to edit.',
      'Added capacity feedback: the attendance card changes colour at 75% and 90% full, and the Attend button is disabled once a workshop is full.',
      'Worked on first-load latency by preloading key routes, splitting React and UI libraries into separately cached chunks, and pinging MongoDB Atlas every five minutes so the first request of the day is less likely to hit a cold database connection.',
      'Replaced browser alert() errors with toast notifications and wrote a seed script for realistic workshop and user data.',
      {
        text: 'Months later, in my copy of the repo, made attending atomic: one conditional update that adds you only while a seat is left, so the last seat cannot be taken twice. It also fixed the host check (an ObjectId compared to a string) and added the backend’s first tests, in which eight people attending a one-seat workshop at once leaves exactly one attendee.',
        links: [
          {
            label: 'Commit',
            href: 'https://github.com/ShervinBabaei2007/SkillMatch/commit/109983a1e4e2b88d2c0019c3a965ae45e5308793',
          },
        ],
      },
    ],
    tradeoff:
      'We first checked workshop capacity only in the interface. That was quick to build and gave instant feedback, but the attend route only checked that you were not already attending, so two people taking the last seat at the same moment would both get in. I have since moved that rule into one database update. Reviews still have the same kind of gap: the form only appears after you attend, but the review route does not check attendance.',
    learned:
      'Reading my own route back months later, I could see the gaps are on the server, not the screen. A disabled button is a hint; the rule has to live in the API.',
    next: 'Give the review route the same treatment: add a review only when the user is in the attendee list, in the same query, with a test. Then run the new backend tests on every push.',
    architecture: [
      { label: 'React + Vite', detail: 'TypeScript SPA, lazy routes' },
      { label: 'Express API', detail: 'Vercel service at /_/backend' },
      { label: 'JWT middleware', detail: 'protectRoute on writes' },
      { label: 'MongoDB Atlas', detail: 'Mongoose models, keepalive ping' },
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Git', 'Vercel'],
    mainStack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    github: 'https://github.com/ShervinBabaei2007/SkillMatch',
    teamRepo: 'https://github.com/ClaisaZ/IDSP-MarketPlace-FSWD',
    live: 'https://skillmatch-web.vercel.app/',
    access: { kind: 'account', note: 'Sign-up required' },
    walkthroughLabel: 'See registration in 3 screens',
    walkthrough: [
      { step: 'Find a workshop. The dashboard lists featured workshops and groups the rest by topic.', shot: 0 },
      {
        step: 'Open one. The details page shows the date, location, price and reviews, and the seats taken: 38 of 40 here, so it is marked Nearly Full.',
        shot: 1,
      },
      {
        step: 'Register. After this form you pick a payment method and confirm, and the receipt shows a reference number and a QR code to download. (Pictured: the form.)',
        shot: 2,
      },
    ],
    keyPr: {
      number: 70,
      title: 'fix: ticket prices in receipt matchup to course prices',
      href: 'https://github.com/ClaisaZ/IDSP-MarketPlace-FSWD/pull/70',
      note: 'The end of that registration flow. It fixed NaN errors in the receipt’s price calculation so the ticket price matches the workshop’s, added View Receipt buttons to the profile, and made the attend route save the attendee’s phone and email.',
    },
    cardShot: {
      src: '/projects/skillmatch-dashboard-card.webp',
      alt: 'The top of SkillMatch’s dashboard on a phone: a search bar and a featured Packaging Design Workshop card with its date, address and host.',
      caption: 'Featured workshops',
      fit: 'portrait',
    },
    screenshots: [
      {
        src: '/projects/skillmatch-wordmark.webp',
        alt: 'The SkillMatch title above a Design Fundamentals workshop card surrounded by purple and pink puzzle pieces, a review badge and floating accents on a lavender background.',
        caption: 'The SkillMatch wordmark and workshop illustration',
      },
      {
        src: '/projects/skillmatch-dashboard.webp',
        alt: 'SkillMatch dashboard on a phone: a search bar, a featured Packaging Design Workshop, topic buttons for Design, Coding, Marketing and UI/UX, and a list of workshops with See More buttons.',
        caption: 'The dashboard: search, featured workshops and topics',
      },
      {
        src: '/projects/skillmatch-workshop-details.webp',
        alt: 'Workshop Info for Design Fundamentals Workshop: a Nearly Full badge, 2.6 stars from 38 reviews, the host, date, time and location, a $45 ticket price, 38 of 40 seats taken with an attendee list, and reviews.',
        caption: 'A $45 workshop with 38 of 40 seats taken, marked Nearly Full',
      },
      {
        src: '/projects/skillmatch-registration.webp',
        alt: 'SkillMatch registration form with Name, Birthday, Age, City, Email and Phone Number fields and a Register button.',
        caption: 'The registration form, before payment',
      },
    ],
    snippet: {
      file: 'backend/routes/workshopRoutes.js',
      href: 'https://github.com/ShervinBabaei2007/SkillMatch/blob/main/backend/routes/workshopRoutes.js',
      language: 'js',
      caption:
        'What happens when someone presses Attend, after the fix. The seat check, the host check and the duplicate check are all part of one update, so two requests at the same moment cannot both pass them. If nothing is updated, a second lookup only works out which answer to give.',
      code: `router.post('/:id/attend', protectRoute, async (req, res) => {
  try {
    const workshopId = req.params.id;

    // Grabing the phone and email sent from Receipt.tsx
    const { phone, email } = req.body;

    // Updating the user's profile with the new contact info
    if (phone || email) {
      await User.findByIdAndUpdate(req.user._id, {
        ...(phone && { phone }), // Only updates phone if it was provided
        ...(email && { email }), // Only updates email if it was provided
      });
    }

    // One conditional update, so two people can never both take the last
    // seat: the user is only added if they are not the host, not already
    // attending, and the attendee count is still below the seat count.
    // Seats is stored as a string; a missing or non-numeric value means no
    // limit, as before.
    const userId = req.user._id;
    const workshop = await Workshop.findOneAndUpdate(
      {
        _id: workshopId,
        hostedBy: { $ne: userId },
        attendees: { $ne: userId },
        $expr: {
          $lt: [
            { $size: '$attendees' },
            {
              $convert: {
                input: '$seats',
                to: 'int',
                onError: Number.MAX_SAFE_INTEGER,
                onNull: Number.MAX_SAFE_INTEGER,
              },
            },
          ],
        },
      },
      { $push: { attendees: userId } },
      { returnDocument: 'after' },
    );
    if (workshop) return res.json(workshop);

    // The update matched nothing: look the workshop up once to say why.
    const existing = await Workshop.findById(workshopId);
    if (!existing) return res.status(404).json({ error: 'Not found' });
    if (existing.hostedBy?.equals(userId))
      return res.status(403).json({
        error: 'You cannot attend your own workshop',
      });
    if (existing.attendees.some((id) => id.equals(userId)))
      return res.status(400).json({ error: 'Already attending' });
    return res.status(409).json({ error: 'This workshop is full' });
  } catch (err) {
    console.error('Attendance Error:', err);
    res.status(500).json({ error: 'Failed to attend' });
  }
});`,
    },
  },
  {
    slug: 'network-growth-assistant',
    name: 'Network Growth Assistant',
    cover: {
      src: '/projects/nga-wordmark.webp',
      alt: 'The Network Growth Assistant title on a deep emerald background, above linked golden profile nodes, a sealed invitation envelope, a “Verified match” badge, a “Follow-up sent” pill and a small potted plant.',
    },
    limits: [
      'The full app needs an account; the walkthrough on this page needs none and uses sample data.',
      'Discovery returns a short list rather than weaker matches, and AI only drafts text: scores and rankings are rules.',
      'A drafted message is refused unless every name in it appears in the record.',
    ],
    example: {
      title: 'Pending → accepted',
      intro: 'A connection counts only once the invitation is accepted, never while it is pending.',
      steps: [
        {
          label: 'Pending',
          text: 'You send an invitation. It is stored as pending and kept out of the connection count.',
        },
        { label: 'Accepted', text: 'The invitation is accepted and the connection moves into the count.' },
        {
          label: 'No-account preview',
          text: 'The walkthrough below shows the same flow in the app without signing in.',
        },
      ],
      note: 'Unit tests keep pending, declined and withdrawn invitations out of connection counts.',
    },
    category: 'Full-stack',
    flagship: true,
    date: 'Oct 2026 – Current',
    subtitle: 'A networking and job-search workspace that counts a connection only once the invitation is accepted.',
    catchphrase: 'Grow your network on purpose. Keep your job search organized.',
    tagline: 'Track outreach and job applications. A connection counts only once the invitation is accepted.',
    audience: 'People growing a professional network while running a job search',
    nonTechnicalSummary:
      'Networking tools often flatter you with vanity numbers or send messages on your behalf. This one keeps track of who to contact and which jobs you applied for, and only counts an invitation once someone accepts.',
    summary:
      'A Next.js and Supabase app for growing a professional network and running a job search: a daily outreach queue, a research assistant that quotes its sources, verified job postings, and an applications board.',
    role: 'Solo project, design to deployment',
    team: `Built on my own. All ${facts.networkGrowth.commits} commits in the repository are mine.`,
    highlight: 'Pending invitations never count as connections',
    result:
      'A networking and job-search platform with explainable matching, row-level security on every table, and checks that keep AI-written text from inventing facts',
    cardProof: 'Explainable matching · database access rules · AI text checked for invented facts',
    outcome: `Built solo over ${facts.networkGrowth.commits} commits, with 1,564 unit tests, including one that checks pending invitations never count as connections.`,
    cardPart: 'I built the whole product: Next.js front end, Supabase schema, job crawler and test suites.',
    accomplishments: [
      { figure: '1,564', text: 'unit tests plus 305 database tests' },
      { text: 'Row-level security on every Supabase table' },
      { text: 'AI drafts refused if they name anything missing from the record' },
    ],
    previewShot: {
      src: '/projects/nga-overview.webp',
      alt: 'Network Growth Assistant overview: a connection total of 396 out of 500, a 45% progress ring, pipeline tiles including 5 pending invitations not counted until accepted, activity counts and progress per discipline.',
      caption: 'The overview: only accepted invitations count toward the goal',
    },
    decisions: [
      {
        title: 'Count a connection only after the invitation is accepted',
        problem:
          'Networking tools inflate progress by counting pending invitations as connections and sending messages on the user’s behalf.',
        decision:
          'Count only accepted invitations, show pending invitations in a separate colour, and never log into LinkedIn or send a message for the user.',
        why: 'Progress should reflect real relationships, and the person using the app stays in control of every message.',
        tradeoff:
          'The numbers look smaller and the app does less automatically; the user sends each invitation and follow-up.',
        outcome:
          'A unit test fails if a pending, declined or withdrawn invitation counts as a connection; the suite has 1,564 unit tests.',
      },
      {
        title: 'Make scores and quotes explainable and verifiable',
        problem:
          'AI-generated matches, summaries and quotes can invent facts, which is risky when the user acts on them.',
        decision:
          'Compute scores and rankings with visible rules. Discover checks each fact against the public source page and drops quotes it cannot find; follow-up drafts come from fixed templates, and the AI only writes text.',
        why: 'Every result can be checked by the user, and a drafted message cannot contain a name that is not in the record.',
        tradeoff:
          'A short verified list feels less impressive than a long loose one, and fixed templates are less varied than model-written prose.',
        outcome:
          'Tests pin that a drafted message is refused unless every name appears in the record; 305 pgTAP tests cover the database rules.',
      },
      {
        title: 'Keep security and counting rules in one place',
        problem:
          'Outside fetches, ownership checks and counting rules spread through the app are easy to get wrong or forget.',
        decision:
          'Use one safe fetch function that refuses private addresses and pins each connection to the checked address, and put row-level security scoped to the owner on every Supabase table.',
        why: 'The database enforces ownership even if a screen or route misses a check, and one fetch helper is easier to test and audit.',
        tradeoff:
          'Row-level security and 305 pgTAP tests add setup work, and the repository has no hosted CI yet, so tests run locally before merging.',
        outcome:
          'Every table has row-level security and the app has one path for outside requests; the French UI has a build check that its keys match the English file.',
      },
    ],
    signal: {
      problem:
        'Networking and job-search tools inflate progress, count pending invitations as connections, and send messages you did not write.',
      ownership:
        'The whole product: Next.js app, Supabase schema and row-level security, job crawler, and test suites.',
      decision:
        'Count a connection only after the invitation is accepted, and show pending invitations apart so progress cannot be inflated.',
      evidence:
        '1,564 unit tests and 305 pgTAP database tests, including one that fails if a pending invitation counts as a connection; all 265 commits are mine.',
    },
    overview: [
      'Network Growth Assistant helps you grow a professional network and run a job search in one place. Its main rule: a connection counts only once the other person accepts your invitation. Pending invitations are shown in a separate colour, so the progress bar never flatters you.',
      'It remembers who you want to contact, which invitations are waiting, and which jobs you applied for. It never logs into LinkedIn for you and never sends a message for you. You do the human parts, and the app does the remembering and the research.',
    ],
    features: [
      {
        title: 'Quick capture',
        text: 'Copy a LinkedIn search page and paste it into the app. It turns the page into a tidy list of people, with their school and program already filled in. It only reads what you paste, and it never visits LinkedIn.',
      },
      {
        title: 'A to-do list for each day',
        text: 'Every day the app builds a short list of people to contact, based on the goals you set. You open each profile, send the invitation yourself, then tick it off.',
      },
      {
        title: 'Honest progress',
        text: 'Your progress bar only moves when someone actually accepts. Invitations that are still waiting are shown in a separate colour, so the numbers never flatter you.',
      },
      {
        title: 'Discover',
        text: 'Type a request like “Find 10 UBC alumni who work at Amazon”. The app searches public websites such as GitHub and ORCID, checks each fact on the person’s own page, and shows the proof next to every result. If it cannot back something up, it leaves it out.',
      },
      {
        title: 'Real jobs only',
        text: 'Jobs come from companies’ own career pages. Every link is checked before the Apply button turns on, and each job shows how well it fits your resume and what is missing.',
      },
      {
        title: 'Follow-ups and applications',
        text: 'When someone accepts, the app suggests a thank-you and later check-ins, with drafts you can edit. A board follows each job from saved to offer, and there is interview preparation for the ones that get that far.',
      },
    ],
    howItWorks: [
      'You add people by pasting a search page or importing a file.',
      'Each day the app sorts the new people and builds your list for the day.',
      'You open each profile and send the invitation yourself, then mark it as sent.',
      'When someone accepts, you record it, and the app creates the follow-up reminders for that person.',
      'The overview shows how close you are to your goals. Only accepted invitations count.',
      'You search for jobs, save the ones you like, track your applications, and prepare for interviews.',
    ],
    mine: [
      'Built the Next.js and React front end, with light and dark themes and lists that turn into cards on a phone.',
      'Designed the Supabase database with access rules (row-level security) on every table, scoped to the owner, plus sign-in (Google, password, emailed link), file storage, and scheduled jobs.',
      'Built one safe function for all outside web requests. It refuses private and internal addresses, keeps the connection on the exact address it checked, and follows redirects by hand.',
      'Built Discover, a research assistant over public sources that verifies each fact against the source page and drops any quote it cannot find, with scores computed by visible rules rather than a model.',
      'Built the Jobs search over employers’ own boards, where a posting gets an Apply button only after its link is verified.',
      'Wrote 1,564 unit tests and 305 pgTAP tests (checks that run inside the database itself), and ran axe-core accessibility scans in the Playwright end-to-end suite. The progress tests pin the counting rule: a pending, declined or withdrawn invitation never counts as a connection. I run all of them locally before merging; the repository has no hosted CI.',
      'Translated every signed-in page into Canadian French, with a build check that fails if the French message file does not have exactly the English keys.',
    ],
    tradeoff:
      'Discover returns fewer people rather than weaker matches, and an AI model only writes text; scores, rankings, and fit are rules. That makes results explainable and checkable, but a short list can feel less impressive than a long, loosely matched one.',
    learned:
      'Security and honesty rules are easiest to keep when they live in one place: one function for outside fetches, one place for counting rules, and row-level security in the database instead of checks scattered through the app.',
    next: 'Run the screen-reader checklist (not done yet, and the README says so) and re-measure Lighthouse on production, which has not been repeated since the newest features landed.',
    architecture: [
      { label: 'Next.js 16', detail: 'App Router, server actions' },
      { label: 'proxy.ts', detail: 'Session refresh, sign-in redirect' },
      { label: 'Supabase', detail: 'Postgres, row-level security, Auth' },
      { label: 'pg_cron + API routes', detail: 'Crawler and alerts' },
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'shadcn/ui',
      'SQL',
      'PostgreSQL',
      'Supabase',
      'Vercel',
      'Vitest',
      'Playwright',
      'axe-core',
      'Git',
      'GitHub Actions',
      'Claude Code',
    ],
    mainStack: ['Next.js', 'React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Playwright'],
    github: 'https://github.com/ShervinBabaei2007/Network-Growth-Assistance',
    live: 'https://linkedin-network-growth-assistance.vercel.app',
    access: { kind: 'account', note: 'Sign-up required' },
    cardLink: { label: 'View walkthrough', href: '/work/network-growth-assistant#walkthrough' },
    cardShot: {
      src: '/projects/nga-candidates.webp',
      alt: 'Network Growth Assistant candidates table with rows selected for a bulk action and a side panel showing the next step and details to confirm.',
      caption: 'Candidates and the next step, with details to confirm',
      fit: 'wide',
    },
    walkthrough: [
      { step: 'The overview counts connections only once someone accepts, against the goal you set.', shot: 0 },
      {
        step: 'Paste a search results page and Quick capture turns it into rows with school and program filled in.',
        shot: 1,
      },
      { step: 'Discover lists only people it could verify, with the reasons each one matches.', shot: 2 },
      { step: 'Jobs come from company career pages, each with a fit score and the matching requirements.', shot: 3 },
      { step: 'The applications board follows each job from saved to closed.', shot: 5 },
    ],
    screenshots: [
      {
        src: '/projects/nga-wordmark.webp',
        alt: 'The Network Growth Assistant title on a deep emerald background, above linked golden profile nodes, a sealed invitation envelope, a “Verified match” badge, a “Follow-up sent” pill and a small potted plant.',
        caption: 'The Network Growth Assistant wordmark and network illustration',
      },
      {
        src: '/projects/nga-overview.webp',
        alt: 'Network Growth Assistant overview: a connection total against a goal, pipeline tiles, and progress per discipline.',
        caption: 'Overview',
      },
      {
        src: '/projects/nga-quick-capture.webp',
        alt: 'Quick capture turning a pasted search results page into rows with school and program already matched.',
        caption: 'Quick capture',
      },
      {
        src: '/projects/nga-discover.webp',
        alt: 'Discover results listing verified matches with a visible score and the reasons each person matches.',
        caption: 'Discover',
      },
      {
        src: '/projects/nga-jobs.webp',
        alt: 'Jobs page with verified postings, a fit score, and the matching requirements on each card.',
        caption: 'Jobs',
      },
      {
        src: '/projects/nga-candidates.webp',
        alt: 'Candidates table with several rows selected for a bulk action, and a side panel showing the next step and a school and discipline to confirm.',
        caption: 'Candidates',
      },
      {
        src: '/projects/nga-applications.webp',
        alt: 'Applications board in the dark theme with columns from Saved to Closed, each holding job cards.',
        caption: 'Applications board, dark theme',
      },
      {
        src: '/projects/nga-mobile-overview.webp',
        alt: 'The overview on a phone: a connection total against a goal, a progress ring, and pipeline tiles.',
        caption: 'Overview on a phone',
      },
      {
        src: '/projects/nga-mobile-applications.webp',
        alt: 'The applications board on a phone in French and the dark theme, showing one stage at a time.',
        caption: 'Applications on a phone, in French',
      },
    ],
    snippet: {
      file: 'src/lib/follow-ups/templates.ts',
      href: 'https://github.com/ShervinBabaei2007/Network-Growth-Assistance/blob/main/src/lib/follow-ups/templates.ts',
      language: 'ts',
      caption:
        'The four follow-up messages the app suggests after someone accepts an invitation, and when each is due. The messages come from fixed templates, not from an AI, so they can never include a made-up fact.',
      code: `/**
 * The follow-up touches after someone accepts an invitation, and a
 * draft message for each. Drafts are built from a template using only
 * what the record holds (the person's name and, if known, their school
 * and field), never claim a conversation that did not happen, and are
 * copied by the user, who sends them. Nothing here calls an AI service,
 * so a draft cannot contain an invented fact.
 */

export const FOLLOW_UP_KINDS = [
  "thank_you",
  "coffee_chat",
  "check_in_30",
  "check_in_90",
] as const;
export type FollowUpKind = (typeof FOLLOW_UP_KINDS)[number];

export const FOLLOW_UP_LABELS: Record<
  FollowUpKind,
  { title: string; when: string }
> = {
  thank_you: {
    title: "Thank them for connecting",
    when: "the day they accept",
  },
  coffee_chat: {
    title: "Ask for a short chat",
    when: "a week after",
  },
  check_in_30: { title: "Check in", when: "30 days after" },
  check_in_90: { title: "Catch up", when: "90 days after" },
};`,
    },
  },
  {
    slug: 'gitscribe',
    name: 'GitScribe',
    cover: {
      src: '/projects/gitscribe-wordmark.webp',
      alt: 'The GitScribe title beneath a glowing orange quill pen with git-branch lines, between two dark code panels labelled old and new on a charcoal background.',
    },
    limits: [
      'Built in 24 hours at Hack the Break 2026; my part was sign-in, navigation, the profile UI and the Auth0-to-GitHub entry path.',
      'Known follow-ups: the hotlinked GitHub logo, inline styles, and a missing loading state while a suggestion is generated.',
    ],
    example: {
      title: '24 hours, top six of 36',
      intro: 'Upload the old and new version of a file, and GitScribe suggests descriptions of what changed.',
      steps: [
        { label: 'Constraint', text: 'The team had 24 hours at Hack the Break 2026.' },
        {
          label: 'My part',
          text: 'I built sign-in through Auth0’s GitHub connection, navigation, the profile UI and the entry path.',
        },
        {
          label: 'Result',
          text: 'The project placed in the top 6 of 36 teams and shipped with a live demo and public repository.',
        },
      ],
    },
    category: 'Hackathon',
    flagship: false,
    worthALook: 'I built sign-in, navigation, the profile UI and the GitHub login path in 24 hours.',
    date: 'March 2026',
    subtitle:
      'AI commit-message suggestions, built by a team in 24 hours at Hack the Break 2026. We placed in the top 6 of 36.',
    catchphrase: 'Upload two versions of a file and get a suggested description of what changed.',
    tagline: 'Upload two versions of a file and get a suggested description of what changed.',
    nonTechnicalSummary:
      'Programmers write a short note whenever they save a change, and it is easy to rush. GitScribe suggests that note for them, and it was built by a team of students in 24 hours.',
    summary: `Compare two versions of your code and get a suggested commit message. Built at ${facts.hackathon.name}, where the team placed in the ${facts.hackathon.placement.toLowerCase()}.`,
    role: 'Front-end developer, hackathon team',
    team: 'Hack the Break 2026 team of five. I built sign-in, navigation, the profile UI and the direct GitHub login; teammates built the FastAPI backend and the OpenAI generation.',
    highlight: hackathonLine,
    result: hackathonLine,
    cardStage: 'ink',
    previewShot: {
      src: '/projects/gitscribe-sign-in.webp',
      alt: 'GitScribe sign-in card with a Continue with GitHub button on a dark background.',
      caption: 'The sign-in screen I built: Continue with GitHub goes straight to GitHub',
    },
    decisions: [
      {
        title: 'Skip the provider chooser in a 24-hour build',
        problem: 'Auth0’s default sign-in makes a visitor choose a provider first, and the team had 24 hours to ship.',
        decision:
          'Pass the GitHub connection option so “Continue with GitHub” goes straight to GitHub, and use managed Auth0 instead of writing OAuth.',
        why: 'Auth0 handled tokens, refresh and sessions safely within the time limit, and one less screen gets visitors into the app faster.',
        tradeoff: 'A third-party dependency and less control over the redirect and the look of the sign-in step.',
        outcome: 'A working live demo and a top 6 of 36 placement at Hack the Break 2026.',
      },
      {
        title: 'Ship the front door first',
        problem: 'The comparison feature is only useful if visitors get past sign-in and into the app.',
        decision:
          'Build the sign-in card, navigation bar and profile layout from the team’s Figma designs, and leave the FastAPI backend and OpenAI generation to teammates.',
        why: 'A 24-hour sprint needs parallel work, and the entry path is where visitors meet the product.',
        tradeoff:
          'My ownership is front-end and auth entry only; the backend comparison and model calls are teammate work.',
        outcome:
          'Sign-in, navigation and the profile UI shipped; known follow-ups (hotlinked logo, inline styles, loading state) are listed on this page.',
      },
    ],
    signal: {
      ownership: 'Sign-in, navigation, profile UI, and the Auth0-to-GitHub entry path.',
      decision:
        'Use managed OAuth (a ready-made “sign in with GitHub” service) in a 24-hour sprint and remove an unnecessary provider-selection step.',
      evidence: `Working live demo; the team placed in the ${facts.hackathon.placement.toLowerCase()}.`,
    },
    overview: [
      'GitScribe suggests commit messages. A commit message is the short note a programmer writes when saving a change to their code, like “Fix the login bug”. Good ones help everyone understand what changed, but they are easy to rush.',
      'We had 24 hours. My part was the website’s front door: the sign-in card, the navigation bar, the profile screens, and a “Continue with GitHub” button that skips Auth0’s choose-a-provider screen. Teammates built the backend that compares the two files and asks an AI model for the message.',
    ],
    features: [
      {
        title: 'Compare two versions',
        text: 'Upload the old version of a file and the new one. GitScribe looks at what changed.',
      },
      {
        title: 'Suggested messages',
        text: 'You choose how many suggestions you want, and each one comes with a copy button.',
      },
      {
        title: 'Sign in with GitHub',
        text: 'One click takes you straight to GitHub to sign in, so there is no new account to create.',
      },
      {
        title: 'A terminal version',
        text: 'Typing gs generate in a project folder does the same job without opening the website.',
      },
    ],
    howItWorks: [
      'You sign in with your GitHub account.',
      'You upload the old version of your file, then the new version.',
      'You choose how many message suggestions you want.',
      'The site sends both versions to the team’s server, which asks an AI model to describe the change in a short message.',
      'The suggestions appear on screen, and you copy the one you like.',
    ],
    mine: [
      'Built the sign-in card, navigation bar, and profile layout from the team’s Figma designs.',
      'Passed Auth0’s connection option so “Continue with GitHub” goes straight to GitHub instead of stopping at Auth0’s choose-a-provider screen, one fewer screen between a visitor and the app.',
    ],
    tradeoff:
      'We used Auth0’s GitHub connection instead of writing our own OAuth flow. Auth0 handled tokens, refresh, and session storage, which we could not have built safely in 24 hours. The cost is a third-party dependency and less control over the redirect and the look of the sign-in step.',
    learned:
      'In a 24-hour build, the useful contribution is often removing friction at the edges, like the first screen someone sees, so the core feature gets used.',
    next: 'Replace the hotlinked GitHub logo with a local SVG, move the inline styles into the component stylesheet, and add a loading state while the suggestion is generated.',
    architecture: [
      { label: 'React + Chakra UI', detail: 'TypeScript front end' },
      { label: 'Auth0', detail: 'GitHub connection' },
      { label: 'FastAPI', detail: 'Upload and compare endpoint' },
      { label: 'OpenAI + Redis', detail: 'Generation, cached messages' },
    ],
    stack: ['React', 'TypeScript', 'Auth0', 'GitHub OAuth', 'Git', 'Figma'],
    mainStack: ['React', 'TypeScript', 'Auth0', 'GitHub OAuth', 'Figma'],
    github: 'https://github.com/adriencyr/GitScribe',
    live: 'https://git-scribe-aybm.vercel.app/',
    access: { kind: 'account', note: 'GitHub sign-in required' },
    walkthrough: [
      { step: '“Continue with GitHub” goes straight to GitHub, with no provider-selection screen.', shot: 1 },
      { step: 'Upload the old version of a file, then the new version.' },
      { step: 'Choose how many suggestions you want.' },
      { step: 'The suggested commit messages appear below, each with a copy button.' },
    ],
    screenshots: [
      {
        src: '/projects/gitscribe-wordmark.webp',
        alt: 'The GitScribe title beneath a glowing orange quill pen with git-branch lines, between two dark code panels labelled old and new on a charcoal background.',
        caption: 'The GitScribe wordmark and quill illustration',
      },
      {
        src: '/projects/gitscribe-sign-in.webp',
        alt: 'GitScribe sign-in card with a Continue with GitHub button on a dark background.',
        caption: 'Sign-in screen I built',
      },
    ],
    snippet: {
      file: 'src/components/LoginpageCard.tsx',
      href: 'https://github.com/adriencyr/GitScribe/blob/main/src/components/LoginpageCard.tsx',
      language: 'tsx',
      caption:
        'Because the button names GitHub directly, people skip an extra “choose how to sign in” screen and go straight to GitHub.',
      code: `const LoginPageCard = () => {
  const { loginWithRedirect } = useAuth0();

  return (
    <div style={cardStyle}>
      <h1>GitScribe</h1>
      <p>Please sign in with your GitHub account to continue.</p>
      <button
        onClick={() =>
          loginWithRedirect({ authorizationParams: { connection: "github" } })
        }
      >
        Continue with GitHub
      </button>
    </div>
  );
};`,
    },
  },
  {
    slug: 'thinkboard',
    name: 'ThinkBoard',
    cover: {
      src: '/projects/thinkboard-wordmark.webp',
      alt: 'The ThinkBoard title above overlapping dark note cards, a frosted glass notebook with a pen and a 50-request rate-limit card on a deep green background.',
    },
    limits: [
      'The interactive lab uses 10 requests per 10-second window; ThinkBoard uses 50 requests per 60 seconds. Both run the same sliding-window script.',
      'Rate limits are keyed by IP address, so visitors behind one shared address share a budget.',
    ],
    example: {
      title: 'One limiter, two budgets',
      intro:
        'The demo on this page and the lab at /lab simulate the same Upstash sliding-window script, scaled down so you can reach the limit by clicking.',
      steps: [
        {
          label: 'Shared key',
          text: 'The first version used one fixed key, so one busy visitor could spend everyone else’s request budget.',
        },
        {
          label: 'Per-visitor key',
          text: 'The fix keys each visitor by IP address (notes:<ip>); on Vercel this comes from x-forwarded-for, elsewhere the socket address.',
        },
        {
          label: 'Try it',
          text: 'Burst Visitor A, then send one request as Visitor B with the shared key and with one key per visitor.',
        },
      ],
    },
    category: 'Full-stack',
    flagship: false,
    worthALook:
      'Redis rate-limit middleware, and an interactive lab on why one shared key let one visitor block everyone.',
    date: 'March – April 2026',
    subtitle: 'A notes app with a rate-limited Express API.',
    catchphrase: 'A notes app that blocks any visitor who sends more than 50 requests a minute.',
    tagline: 'A notes app whose API blocks any visitor who sends more than 50 requests a minute.',
    nonTechnicalSummary:
      'It is a simple place to write, edit and delete notes, and it slows down anyone who sends too many requests at once. I built every part myself, and you can try the slow-down behaviour on this site.',
    summary:
      'A MERN notes app with create, edit, and delete, plus a Redis sliding-window rate limiter that returns HTTP 429 and a matching screen in the UI.',
    role: 'Solo project',
    team: 'Built on my own.',
    highlight: '50 requests per visitor per 60 seconds, then HTTP 429',
    result: 'Refuses a visitor’s requests after 50 a minute, so no one can overload it for everyone else',
    cardProof: 'Refuses a visitor’s requests after 50 a minute',
    preview: {
      file: '~/thinkboard',
      lines: ['$ open mern-thinkboard-plum.vercel.app', '# refuses extra requests after 50 a minute'],
    },
    previewShot: {
      src: '/projects/thinkboard-screen-1.webp',
      alt: 'ThinkBoard dark notes dashboard with existing notes and a New Note action.',
      caption: 'The notes dashboard',
    },
    decisions: [
      {
        title: 'Rate-limit before the route runs',
        problem:
          'One busy visitor could use up the Upstash free-tier budget or overload the notes API for everyone else.',
        decision:
          'Add Express middleware with Upstash Redis sliding-window limiting: 50 requests per visitor per 60 seconds, then HTTP 429. The interface shows a dedicated slow-down screen.',
        why: 'One reusable check protects every route and turns a burst into a clear screen instead of a generic error.',
        tradeoff:
          'The app depends on Redis for limiting, and local development skips the check when Upstash credentials are not set.',
        outcome:
          'The API returns 429 after the limit, the UI has a slow-down screen, and the lab on this site reproduces the behaviour at a smaller scale.',
      },
      {
        title: 'Key the limiter by visitor, not one shared key',
        problem:
          'The first version used one fixed key, so a single visitor could spend everyone else’s 50-request budget.',
        decision:
          'Key each window by client IP (the first x-forwarded-for entry on Vercel, otherwise the socket address), and return a 400 naming a missing note field instead of a generic 500.',
        why: 'A rate limiter is only as fair as its key, and a named field error is easier to fix than a server error.',
        tradeoff: 'One Redis key per visitor, and visitors behind one office address still share a budget.',
        outcome:
          'Commit 7a84117 adds the per-visitor key and tests that need no database or Redis account; the lab shows both modes side by side.',
      },
    ],
    signal: {
      problem:
        'A notes API needs a limit so one busy visitor cannot use up the request budget or overload the app for everyone else.',
      ownership: 'React UI, Express CRUD API, MongoDB model, and Redis rate-limit middleware.',
      decision: 'Use a sliding-window limiter, then question the shared key when fairness broke down.',
      evidence: 'Interactive reproduction on this site plus the exact middleware source.',
    },
    overview: [
      'ThinkBoard is a simple notes app. You can write a note, edit it, and delete it, in a calm dark design with nothing in the way.',
      'I built every part myself. It limits how fast anyone can use it.',
    ],
    features: [
      {
        title: 'Write, edit, and delete notes',
        text: 'Every action updates the page straight away, with no waiting for a reload.',
      },
      {
        title: 'No empty notes',
        text: 'A note needs both a title and some content. The form and the database both check this.',
      },
      {
        title: 'Pop-up messages',
        text: 'Small messages tell you when a note was saved, changed, or deleted, and when something went wrong.',
      },
      {
        title: 'A slow-down screen',
        text: 'If too many requests come in at once, the app shows a friendly screen asking you to wait, instead of a confusing error.',
      },
      { title: 'A dark theme', text: 'A minimal dark design that keeps the focus on your notes.' },
    ],
    howItWorks: [
      'You press a button on the page, such as Save.',
      'The page sends your request to the server.',
      'The server first asks a counting service whether you have sent too many requests in the last minute. The limit is 50 for each visitor.',
      'If there have been too many, the server says no and the page shows the slow-down screen.',
      'If not, the server saves the change to the database.',
      'The page updates and a small message confirms what happened.',
    ],
    mine: [
      'Built the React interface and Express API for full create, read, update, and delete on notes.',
      'Added Upstash Redis sliding-window rate limiting as Express middleware: 50 requests per 60 seconds, then HTTP 429.',
      'Handled 429 in the interface with a dedicated rate-limited screen instead of a generic error.',
      'Required title and content in both the form and the Mongoose schema, and added toast messages so every create, edit, and delete reports its result.',
      {
        text: 'Later fixed the fairness bug the lab on this site reproduces: the limiter now keys each visitor by IP address instead of one shared key, and a note missing a field gets a 400 naming it instead of a generic 500, with tests that need no database or Redis account.',
        links: [
          {
            label: 'Commit',
            href: 'https://github.com/ShervinBabaei2007/thinkboard/commit/7a84117d60c2c2c10e8b00ea8c547182e6b784e8',
          },
        ],
      },
    ],
    outcome:
      'A working notes app where every action gives clear feedback, and the API protects itself (and the Upstash free tier) from bursts of requests.',
    tradeoff:
      'The limiter first used one fixed key, so all visitors shared a single 50-request budget. That kept the code to a few lines and protected the free-tier quota, but one busy client could lock everyone out. It now keys by IP address, which isolates visitors at the cost of one Redis key each. Visitors behind one shared address, such as an office network, still share a budget.',
    learned: 'A rate limiter is only as fair as its key. Choosing what to count matters as much as the limit itself.',
    next: 'Run the new backend tests on every push, and show the field named in the 400 answer next to that field in the form instead of in a general message.',
    architecture: [
      { label: 'React + Tailwind', detail: 'Axios client, toasts' },
      { label: 'Rate limiter', detail: 'Upstash Redis, sliding window' },
      { label: 'Express routes', detail: '/api/notes CRUD' },
      { label: 'MongoDB', detail: 'Mongoose schema, timestamps' },
    ],
    stack: ['React', 'JavaScript', 'Node.js', 'Express', 'MongoDB', 'Redis'],
    mainStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Redis'],
    github: 'https://github.com/ShervinBabaei2007/thinkboard',
    live: 'https://mern-thinkboard-plum.vercel.app/',
    access: { kind: 'open', note: 'Starts with an empty notes list' },
    cardLink: { label: 'Try the rate-limiter lab', href: '/lab' },
    demo: 'rate-limiter',
    screenshots: [
      {
        src: '/projects/thinkboard-wordmark.webp',
        alt: 'The ThinkBoard title above overlapping dark note cards, a frosted glass notebook with a pen and a 50-request rate-limit card on a deep green background.',
        caption: 'The ThinkBoard wordmark and notes illustration',
      },
      {
        src: '/projects/thinkboard-screen-1.webp',
        alt: 'ThinkBoard dark notes dashboard with existing notes and a New Note action.',
        caption: 'Notes dashboard',
      },
      {
        src: '/projects/thinkboard-screen-2.webp',
        alt: 'ThinkBoard create-note form with title and content fields.',
        caption: 'Create a note',
      },
      {
        src: '/projects/thinkboard-screen-3.webp',
        alt: 'ThinkBoard form showing an all-fields-required validation message.',
        caption: 'Validation feedback',
      },
      {
        src: '/projects/thinkboard-screen-4.webp',
        alt: 'ThinkBoard notes dashboard showing a successful note-created notification.',
        caption: 'Successful save',
      },
    ],
    snippet: {
      file: 'backend/src/middleware/rateLimiter.js',
      href: 'https://github.com/ShervinBabaei2007/thinkboard/blob/main/backend/src/middleware/rateLimiter.js',
      language: 'js',
      caption:
        'Every request goes through this check first. It counts each visitor’s requests and turns away any beyond 50 per minute. It used to count everyone together under one key, "my-rate-limit"; the lab below shows what that did. When no Upstash credentials are set, as in local development, the check is skipped.',
      code: `// config/upstash.js: 50 requests per 60 seconds, sliding window
const rateLimit = enabled
  ? new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(50, "60 s"),
    })
  : null;

// middleware/rateLimiter.js
// The visitor's address. On Vercel the platform overwrites
// x-forwarded-for, so its first entry is the client; anywhere else the
// header could be sent by the client itself, so the socket address is
// used instead.
export function clientIp(req) {
  const forwarded = process.env.VERCEL && req.headers["x-forwarded-for"];
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.ip || req.socket?.remoteAddress || "unknown";
}

// Each visitor gets their own window: one shared key let a single
// visitor use up everyone's requests.
export function createRateLimiter(limiter) {
  return async (req, res, next) => {
    if (!limiter) return next(); // Upstash not configured, skip rate limiting

    try {
      const { success } = await limiter.limit(\`notes:\${clientIp(req)}\`);

      if (!success) {
        return res.status(429).json({
          message: "Too many requests, please try again later",
        });
      }

      next();
    } catch (error) {
      console.log("Rate limit error", error);
      next(error);
    }
  };
}

export default createRateLimiter(ratelimit);`,
    },
  },
  {
    slug: 'linklocker',
    name: 'LinkLocker',
    cover: {
      src: '/projects/linklocker-wordmark.webp',
      alt: 'The LinkLocker title above oversized blue chain links, a short-link card with a QR code and a small padlock on an icy blue background.',
    },
    limits: [
      'Everything runs on one Azure VM with Nginx and PM2; there is no redundancy if the VM goes down.',
      'Google sign-in is still in testing mode, so only listed test accounts can sign in.',
      'The course’s third milestone is not finished yet.',
    ],
    example: {
      title: 'One server, two doors',
      intro: 'The deployed shortener is one Azure VM: Nginx is public and Express listens only on loopback.',
      steps: [
        { label: 'Browser', text: 'The request arrives over HTTPS at Nginx on the Azure VM.' },
        {
          label: 'Nginx',
          text: 'Terminates TLS, sets X-Real-IP and X-Forwarded-Proto, and forwards plain HTTP to Express on 127.0.0.1:3000.',
        },
        {
          label: 'Express',
          text: 'trust proxy loopback lets the rate limiter read the real client IP and marks the session cookie secure.',
        },
        {
          label: 'Google',
          text: 'The OAuth callback must exactly match the registered HTTPS address; localhost is used in development only.',
        },
      ],
      note: 'The single-server trade-off is small and simple, at the cost of redundancy.',
    },
    category: 'Full-stack',
    flagship: false,
    worthALook: 'Google sign-in, and one Azure VM running Express behind Nginx with HTTPS.',
    date: 'October 2026',
    subtitle: 'A URL shortener with Google sign-in, deployed on an Azure VM.',
    catchphrase: 'Turn a long web address into a short link you can share.',
    tagline: 'Turn a long web address into a short link you can share.',
    nonTechnicalSummary:
      'Long web addresses are awkward to share. LinkLocker gives signed-in people a short link that sends visitors to the original page, and it runs online on a real server.',
    summary:
      'Built as a two-person course project: paste a long URL, get a short link that redirects to it. I built the shortener page, Express routes and Google sign-in; my teammate set up the Azure VM, Nginx and HTTPS.',
    role: 'Course project, 2-person team',
    team: 'BCIT course project with one teammate, who set up the Azure VM, Nginx and HTTPS.',
    highlight: 'Google OAuth with passport.js, live on Azure',
    result: 'Sign in with Google, and live on Azure',
    previewShot: {
      src: '/projects/linklocker-sign-in.webp',
      alt: 'The live LinkLocker page with a Sign in with Google link and the text Sign in to create short links.',
      caption: 'The live sign-in page: link creation sits behind Google sign-in',
    },
    decisions: [
      {
        title: 'Put Google sign-in and link creation behind a real deployed server',
        problem: 'The course milestone asked for an app in production with HTTPS, not just a localhost demo.',
        decision:
          'Build the shortener and Express routes with MongoDB and passport.js Google OAuth. My teammate set up the Azure VM, Nginx and HTTPS; I registered the production callback and protected link creation.',
        why: 'The OAuth callback and secure cookies must match the deployed HTTPS address, so sign-in only works in production when the pieces agree.',
        tradeoff:
          'Everything runs on one Azure VM with Nginx and PM2, so there is no redundancy if the VM goes down. Google sign-in is still in testing mode.',
        outcome:
          'The shortener is live at its own HTTPS address, with Google sign-in and link creation working in production. Milestone C is not finished.',
      },
      {
        title: 'Validate the address and retry short codes in the database',
        problem: 'Users can paste something that is not a web address, and random short codes can collide.',
        decision:
          'Accept only http and https URLs, generate a 6-byte random base64url code, retry up to three times on a duplicate-key error, and limit each person to 20 links every 15 minutes.',
        why: 'Bad input gets a clear 400, rare collisions stay invisible to the user, and the rate limit keeps one person from creating links endlessly.',
        tradeoff: 'The retry loop is simple but bounded, and the rate limit lives in the single app process.',
        outcome:
          'The route returns 201 with the code and path, 400 for an invalid URL and 503 if storage is unavailable; the source is linked on this page.',
      },
    ],
    preview: {
      file: '~/linklocker',
      lines: ['$ open linklocker.northcentralus.cloudapp.azure.com', '# sign in with Google · live on Azure'],
    },
    overview: [
      'LinkLocker is a link shortener. You paste a long web address and get a short one. When someone opens the short link, they are sent to the original page.',
      'It was a two-person course project. I built the shortener UI and Express routes, plus Google sign-in; my teammate set up the Azure VM, Nginx and HTTPS.',
    ],
    features: [
      { title: 'Short links', text: 'Paste any web address and get a short link back.' },
      {
        title: 'Sign in with Google',
        text: 'Only signed-in people can create links, so there is no need to make a new password.',
      },
      { title: 'Spam protection', text: 'Each person can create only 20 links every 15 minutes.' },
      {
        title: 'Checks the address',
        text: 'It only accepts web addresses that start with http or https, and turns anything else away.',
      },
      { title: 'Really online', text: 'It runs on a server in Azure with a secure HTTPS address.' },
    ],
    howItWorks: [
      'You sign in with your Google account.',
      'You paste a long web address.',
      'The app checks it is a real web address, makes a short random code, and saves the pair.',
      'If that code is already taken, it quietly tries a new one.',
      'When anyone opens the short link, the app looks up the code and sends them to the original page.',
    ],
    why: 'The course asked for an app that is actually deployed, so the work was as much about getting a real server and sign-in flow running as about the shortener itself.',
    mine: [
      'Built the front end and the Express backend for URL shortening, backed by MongoDB (Milestone A).',
      'Implemented Google OAuth with passport.js, the auth routes, user sessions, and login-protected link creation (Milestone B).',
      'Registered the production OAuth callback and wrote the Milestone B write-up.',
    ],
    outcome:
      'A live shortener at its own HTTPS address. Google sign-in and link creation work in production; the course’s third milestone is not finished.',
    tradeoff:
      'Everything runs on one Azure VM: Nginx terminates HTTPS and forwards to Express on 127.0.0.1:3000, managed by PM2. It keeps the setup small and only Nginx is public, but there is no redundancy if the VM goes down.',
    learned:
      'Sign-in works locally long before it works in production: the OAuth callback and environment variables have to match the deployed address exactly.',
    next: 'Finish Milestone C, which the README lists as not reached yet, and add tests around the redirect and the login-protected routes.',
    architecture: [
      { label: 'Visitor', detail: 'HTTPS' },
      { label: 'Nginx', detail: 'Reverse proxy, Let’s Encrypt cert' },
      { label: 'Express', detail: '127.0.0.1:3000, PM2' },
      { label: 'MongoDB', detail: 'Links and users' },
    ],
    stack: ['Node.js', 'Express', 'MongoDB', 'JavaScript', 'Google OAuth', 'Git', 'Azure', 'Nginx'],
    mainStack: ['Node.js', 'Express', 'MongoDB', 'Google OAuth', 'Azure', 'Nginx'],
    snippet: {
      file: 'src/app.js',
      href: 'https://github.com/ShervinBabaei2007/linklocker/blob/main/src/app.js',
      language: 'js',
      caption:
        'What happens when a signed-in person pastes a web address. It checks the address is real, makes a short random code, and saves it. If the code is already taken, it tries again.',
      code: `// Create a new short code and store the target URL in MongoDB.
// Only signed-in users may create links.
app.post("/api/links", requireAuth, async (req, res) => {
  const destination = req.body?.url;

  if (typeof destination !== "string") {
    return res.status(400).json({ error: "Enter a valid HTTP or HTTPS URL." });
  }

  let parsedDestination;
  try {
    parsedDestination = new URL(destination);
  } catch {
    return res.status(400).json({ error: "Enter a valid HTTP or HTTPS URL." });
  }

  if (!["http:", "https:"].includes(parsedDestination.protocol)) {
    return res.status(400).json({ error: "Enter a valid HTTP or HTTPS URL." });
  }

  // Retry a few times if a generated short code collides with an existing one.
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const code = crypto.randomBytes(6).toString("base64url");

    try {
      await Link.create({
        code,
        url: parsedDestination.toString(),
        owner: req.user._id,
      });
      return res.status(201).json({ code, path: \`/l/\${code}\` });
    } catch (error) {
      if (error.code !== 11000 || attempt === 2) {
        return res.status(503).json({
          error: "Link storage is temporarily unavailable.",
        });
      }
    }
  }
});`,
    },
    github: 'https://github.com/ShervinBabaei2007/linklocker',
    live: 'https://linklocker.northcentralus.cloudapp.azure.com/',
    access: { kind: 'account', note: 'Google sign-in required' },
    screenshots: [
      {
        src: '/projects/linklocker-wordmark.webp',
        alt: 'The LinkLocker title above oversized blue chain links, a short-link card with a QR code and a small padlock on an icy blue background.',
        caption: 'The LinkLocker wordmark and chain-link illustration',
      },
      {
        src: '/projects/linklocker-sign-in.webp',
        alt: 'The live LinkLocker page with a Sign in with Google link and the text Sign in to create short links.',
        caption: 'Live sign-in page (link creation is behind login)',
      },
    ],
  },
  {
    slug: 'discord-ai-bridge',
    name: 'Discord AI Bridge',
    cover: {
      src: '/projects/discord-ai-bridge-wordmark.webp',
      alt: 'The Discord AI Bridge title above a blue chat icon and a glowing AI orb joined by a curved bridge, with floating message tiles on a dark navy background.',
    },
    limits: [
      'The local model runs in LM Studio; answers need that server running on my machine.',
      'No timeout is set on the model request yet, and replies longer than 2,000 characters are not split yet.',
    ],
    example: {
      title: 'Before and after: answering while the model thinks',
      intro:
        'The symptom was simple: while the model worked, the bot answered nobody. The cause was one blocking HTTP call inside an async function.',
      steps: [
        {
          label: 'Before, one user',
          text: 'The handler calls requests.post inside the asyncio event loop while the local model generates a reply.',
        },
        {
          label: 'Before, everyone',
          text: 'The event loop is blocked until the model answers, so other messages wait and heartbeats stall.',
        },
        {
          label: 'After',
          text: 'await asyncio.to_thread(requests.post, ...) moves the call to a worker thread; the loop keeps serving messages and heartbeats.',
        },
        { label: 'Cost', text: 'One thread per in-flight request, and a started request cannot be cancelled.' },
      ],
    },
    category: 'AI tools',
    flagship: false,
    worthALook: 'Found and fixed a blocking call that froze the bot for everyone while the AI was thinking.',
    date: 'March – April 2026',
    subtitle: 'A Discord bot that answers questions with a model running on my own machine.',
    catchphrase: 'A chat bot that answers questions using an AI running on my own computer.',
    tagline: 'A chat bot that answers questions using an AI running on my own computer.',
    nonTechnicalSummary:
      'It shows what it takes to put an AI behind a real chat app without a cloud service in between. People in a Discord server can ask a question with one command, and the bot keeps answering others while it thinks.',
    summary:
      'A Python bot that sends a Discord command to a local Qwen 3.5 9B model through LM Studio, without freezing the bot while the model thinks.',
    role: 'Solo project',
    team: 'Built on my own.',
    highlight: 'Local inference moved off the event loop',
    result: 'Fixed a bug that silenced the bot for everyone while the AI was thinking',
    preview: {
      file: 'discord_ai_bridge/main.py',
      lines: [
        '# Run the blocking request in a thread',
        '# so the bot stays responsive',
        'response = await asyncio.to_thread(',
        '    requests.post, API_URL, json=payload)',
        'response.raise_for_status()',
      ],
    },
    signal: {
      ownership: 'Discord command flow, local LM Studio bridge, error handling, and the async fix.',
      decision:
        'Move the blocking request off the event loop (the part of a program that handles one task at a time) before considering a full async-client rewrite.',
      evidence: 'Source excerpt and an engineering note that explains the failure mode and trade-off.',
    },
    overview: [
      'Discord AI Bridge is a Discord bot that answers questions using an AI that runs on my own computer instead of in the cloud. Type !.ask followed by a question in a chat channel, and the bot replies.',
      'I built it to learn what it takes to put an AI behind a real chat app, and to keep the bot from freezing while the AI thinks.',
    ],
    features: [
      { title: 'One command', text: 'Type !.ask and your question. The bot does the rest.' },
      {
        title: 'An AI on my own machine',
        text: 'The answers come from a model called Qwen 3.5 9B, running in a program called LM Studio on my computer. No outside AI service is involved.',
      },
      {
        title: 'Stays responsive',
        text: 'While the AI is thinking, the bot can still answer other people instead of freezing.',
      },
      {
        title: 'Clear error messages',
        text: 'If the AI program is not running, or something else goes wrong, the bot says what happened in the chat.',
      },
      {
        title: 'No accidental pings',
        text: 'Even if an answer contains @everyone, the bot will not notify the whole server.',
      },
      {
        title: 'Secrets stay secret',
        text: 'The bot’s login token lives in a private settings file, not in the code.',
      },
    ],
    howItWorks: [
      'Someone types !.ask and a question in the chat.',
      'The bot passes the question to LM Studio, the program that runs the AI on my computer.',
      'While it waits, the bot keeps doing other work on a separate track, so nobody is left hanging.',
      'The answer comes back and the bot posts it in the channel.',
      'If anything fails along the way, the bot posts a short explanation instead.',
    ],
    why: 'I wanted to see what it takes to put a locally hosted language model behind a real chat interface, with no cloud API in between.',
    mine: [
      'Connected discord.py to LM Studio’s OpenAI-compatible endpoint and a local Qwen 3.5 9B model, triggered by the !.ask command.',
      'The bot froze for everyone while the local model was thinking. I moved that slow request to a background thread with asyncio.to_thread(), so the bot keeps handling other messages while a reply is generated.',
      'Turned connection failures, HTTP errors, and unexpected responses into plain messages in the channel instead of silent failures.',
    ],
    outcome:
      'People in the server can ask the local model a question with one command, and the bot stays responsive while it answers.',
    tradeoff:
      'I kept the requests library and wrapped it in asyncio.to_thread() instead of switching to an async HTTP client like aiohttp. It fixed the blocking with one line, in code I already understood. The cost is a thread per request and no way to cancel one once it starts.',
    learned:
      'Async code only stays async if every slow call respects it. One blocking request can freeze the whole bot.',
    next: 'Add a timeout to the model request (today a hung model server holds a thread forever), and split replies longer than Discord’s 2,000-character message limit.',
    decisions: [
      {
        title: 'Move the blocking model call off the event loop',
        problem:
          'A blocking requests.post call inside an async handler froze the bot for everyone while the local model generated a reply, and heartbeats stalled.',
        decision: 'Wrap the request with await asyncio.to_thread(...) instead of rewriting the client to aiohttp.',
        why: 'One line fixed the freeze in code I already understood, and the event loop keeps serving messages while the model thinks.',
        tradeoff:
          'One worker thread per in-flight request, a started request cannot be cancelled, and there is no timeout yet.',
        outcome:
          'The bot keeps answering other people while a reply is generated; connection and HTTP errors become plain messages in the channel.',
      },
      {
        title: 'Keep the model local and the output safe',
        problem: 'I wanted a chat AI with no cloud API, without stray mentions or leaked secrets.',
        decision:
          'Call LM Studio’s OpenAI-compatible endpoint for a local Qwen 3.5 9B model from the !.ask command, keep the token in a private settings file, and disable @everyone mentions.',
        why: 'Local inference avoids a cloud account, and explicit mention settings make the bot safer in a shared server.',
        tradeoff:
          'Answers need LM Studio running on my machine, and replies longer than 2,000 characters are not split yet.',
        outcome:
          'The command answers from the local model and explains failures in chat; both current limits are listed under Known limitations.',
      },
    ],
    architecture: [
      { label: 'Discord', detail: '!.ask command' },
      { label: 'discord.py', detail: 'Event loop stays free' },
      { label: 'Worker thread', detail: 'asyncio.to_thread()' },
      { label: 'LM Studio', detail: 'Qwen 3.5 9B, local' },
    ],
    illustration: {
      src: '/projects/discord-ai-bridge-illustration.svg',
      alt: 'What a Discord channel could look like: someone types !.ask with a question, the AI Bridge bot replies with the answer, and a later question gets a plain error message because LM Studio is not running.',
      caption:
        'A drawing of the bot in a Discord channel: an answer to a question, then an error message when LM Studio is off.',
    },
    stack: ['Python', 'discord.py', 'LM Studio', 'REST API', 'asyncio'],
    mainStack: ['Python', 'discord.py', 'asyncio', 'LM Studio', 'REST API'],
    github: 'https://github.com/ShervinBabaei2007/Discord-ai-bridge',
    screenshots: [
      {
        src: '/projects/discord-ai-bridge-wordmark.webp',
        alt: 'The Discord AI Bridge title above a blue chat icon and a glowing AI orb joined by a curved bridge, with floating message tiles on a dark navy background.',
        caption: 'The Discord AI Bridge wordmark and chat illustration',
      },
    ],
    snippet: {
      file: 'discord_ai_bridge/main.py',
      href: 'https://github.com/ShervinBabaei2007/Discord-ai-bridge/blob/main/discord_ai_bridge/main.py',
      language: 'python',
      caption:
        'The bot sends the question to the AI on a separate track, so it can keep answering other people while it waits.',
      code: `try:
    # Run the blocking request in a thread so the bot stays responsive
    response = await asyncio.to_thread(requests.post, API_URL, json=payload)
    response.raise_for_status()
    ai_response = response.json()["choices"][0]["message"]["content"]

    await message.channel.send(
        ai_response, allowed_mentions=discord.AllowedMentions(everyone=False)
    )
except requests.exceptions.ConnectionError:
    await message.channel.send("⚠️ Error: LM Studio server is not running.")
except requests.exceptions.HTTPError as e:
    await message.channel.send(f"⚠️ Server Error: {e.response.status_code}")`,
    },
  },
  {
    slug: 'ollama-rag',
    name: 'Local LLM and RAG Experiments',
    cover: {
      src: '/projects/ollama-rag-wordmark.webp',
      alt: 'The Local LLM and RAG title above two cream document pages that feed colorful vector beads into a glowing orange orb on a dark charcoal background.',
    },
    limits: [
      'Answers are limited by the size of the local model I can run.',
      'Citations that point to the retrieved chunk are a planned next step, not a shipped feature; there is no test question set yet.',
    ],
    example: {
      title: 'Question, passage, answer',
      intro: 'A local question-answering pipeline over a PDF, with the document staying on the machine.',
      steps: [
        { label: 'Question', text: 'Ask a question about the PDF in plain words.' },
        {
          label: 'Retrieve',
          text: 'Relevant chunks are loaded from the local vector database and handed to the model.',
        },
        {
          label: 'Answer',
          text: 'The model is told to use only those passages, and to say “I cannot find that information” when the answer is not there.',
        },
        { label: 'Planned', text: 'Showing the exact chunk each answer came from as a citation is still to build.' },
      ],
    },
    category: 'AI tools',
    flagship: false,
    earlierLine: 'Ask questions about a PDF, offline',
    date: 'June 2026',
    subtitle: 'Two small projects exploring how local models and retrieval work.',
    catchphrase: 'Ask questions about a PDF using an AI that runs on my own computer.',
    tagline: 'Ask questions about a PDF using an AI that runs on my own computer.',
    nonTechnicalSummary:
      'These experiments sort a messy grocery list into sections and answer questions about a document, using only what the document says. They are for anyone curious how AI can work with your own files without sending them to an outside service.',
    summary:
      'A grocery-list categorizer that gets structured output from a local model, and a PDF question-answering pipeline built on embeddings and a vector database, all running through Ollama.',
    role: 'Solo project',
    team: 'Built on my own.',
    highlight: 'Local RAG over a PDF with ChromaDB',
    result: 'Runs on your own computer, so the PDF never leaves it',
    preview: {
      file: 'pdf-rag.py',
      lines: [
        'def create_chain(retriever, llm):',
        '    prompt = ChatPromptTemplate.from_template(',
        '        """',
        '        You are a helpful assistant.',
        '        Answer ONLY using the provided context.',
      ],
    },
    overview: [
      'These are two small experiments with AI models that run on my own computer. The first sorts a messy grocery list into sections. The second answers questions about a PDF.',
      'For the PDF, the AI does not just guess. The program first finds the few parts of the document most related to your question and hands only those to the AI, so the answer comes from the document.',
    ],
    features: [
      {
        title: 'Grocery list sorter',
        text: 'Give it a messy list and it sorts the items into sections such as produce, dairy, and drinks.',
      },
      {
        title: 'Ask questions about a PDF',
        text: 'Ask a question in plain words and get an answer based on the document.',
      },
      {
        title: 'Answers only from the document',
        text: 'The AI is told to use only what it was handed, and to say “I cannot find that information” when the answer is not there.',
      },
      { title: 'Remembers the document', text: 'The prepared document is saved, so it is only processed once.' },
    ],
    howItWorks: [
      'The program reads the PDF.',
      'It cuts the text into overlapping pieces, each about 1,200 characters long.',
      'It turns each piece into a set of numbers that capture its meaning, and stores them in a small local database.',
      'When you ask a question, it finds the 5 pieces whose meaning is closest to your question.',
      'It gives those pieces to the AI with strict instructions to answer only from them.',
    ],
    why: 'I wanted to see how retrieval-augmented generation (RAG) works under the hood: the program finds the relevant parts of a document before the model answers, using models on my own machine instead of a hosted API.',
    mine: [
      'Wrote categorizer.py, which sends a grocery list to a local model and organizes the items into sections.',
      'Wrote pdf-rag.py: load a PDF, split it into chunks, embed them with nomic-embed-text, store them in ChromaDB, retrieve relevant context, and answer with llama3.2.',
    ],
    outcome: 'Two working scripts, one for structured output and one for asking questions about a document.',
    tradeoff:
      'Everything runs locally, so there is no API cost and no data leaves the machine, but answer quality is limited by the size of the model I can run.',
    learned: 'Most of a RAG system’s quality comes from how the document is chunked and retrieved, not from the model.',
    next: 'Add citations that point to the retrieved chunk and a small set of test questions to compare chunk sizes.',
    architecture: [
      { label: 'PDF loader', detail: 'LangChain' },
      { label: 'Chunks + embeddings', detail: 'nomic-embed-text' },
      { label: 'ChromaDB', detail: 'Vector store' },
      { label: 'Ollama', detail: 'llama3.2 answers' },
    ],
    illustration: {
      src: '/projects/ollama-rag-illustration.svg',
      alt: 'Four boxes joined by arrows: PDF, Chunks, ChromaDB and Answer.',
      caption: 'A drawing of the steps from PDF to answer.',
    },
    stack: ['Python', 'Ollama', 'LangChain', 'ChromaDB'],
    mainStack: ['Python', 'Ollama', 'LangChain', 'ChromaDB'],
    github: 'https://github.com/ShervinBabaei2007/Ollama',
    screenshots: [
      {
        src: '/projects/ollama-rag-wordmark.webp',
        alt: 'The Local LLM and RAG title above two cream document pages that feed colorful vector beads into a glowing orange orb on a dark charcoal background.',
        caption: 'The Local LLM and RAG Experiments wordmark and pipeline illustration',
      },
    ],
    snippet: {
      file: 'pdf-rag.py',
      href: 'https://github.com/ShervinBabaei2007/Ollama/blob/main/pdf-rag.py',
      language: 'python',
      caption:
        'The instructions given to the AI. It must answer only from the pieces of the document it was handed, and say so plainly when the answer is not there.',
      code: `def create_chain(retriever, llm):

    prompt = ChatPromptTemplate.from_template(
        """
You are a helpful assistant.

Answer ONLY using the provided context.

If the answer is not in the context, say:
"I cannot find that information in the provided documents."

Context:
{context}

Question:
{question}
"""
    )

    chain = (
        {
            "context": retriever | format_docs,
            "question": RunnablePassthrough(),
        }
        | prompt
        | llm
        | StrOutputParser()
    )

    logging.info("Chain created.")
    return chain`,
    },
  },
  {
    slug: 'jicnic',
    name: 'Jicnic',
    cover: {
      src: '/projects/jicnic-wordmark.webp',
      alt: 'The Jicnic title above a cheerful picnic scene with a calendar highlighting Saturday the 12th, a sun, a picnic basket and voting tokens on a warm sky-and-hill background.',
    },
    limits: [
      'WebSocket messages carry no data, only “something changed”, so each update triggers one extra request.',
      'The weather forecast needs a server-side API key and is hidden when signed out.',
    ],
    example: {
      title: 'Two participants, one live vote',
      intro: 'How a vote in one browser appears in another.',
      steps: [
        {
          label: 'Participant A',
          text: 'Votes Yes for Saturday; the vote is saved under their name and the server sends a socket message.',
        },
        {
          label: 'Participant B',
          text: 'The open page receives the message, reloads the votes and shows the change immediately.',
        },
        {
          label: 'Why it stays simple',
          text: 'Messages only mean “something changed”, so there is one code path for loading votes.',
        },
      ],
    },
    category: 'Full-stack',
    flagship: false,
    worthALook: 'Live WebSocket updates, with the API key kept on the server.',
    date: '2026',
    subtitle: 'Live availability voting for planning a picnic.',
    catchphrase: 'Plan a picnic with friends and watch everyone’s answers appear live.',
    tagline: 'Plan a picnic with friends and watch everyone’s answers appear live.',
    nonTechnicalSummary:
      'Picking a day that suits a whole group usually means a long chat thread. Here everyone votes on which days they are free, sees each other’s answers instantly, and checks the weather forecast for each day.',
    summary:
      'A group votes on which days they are free, sees everyone’s votes update live over WebSockets, and checks the forecast for each day.',
    role: 'Course project',
    team: 'BCIT course assignment, built on my own.',
    highlight: 'Live WebSocket updates, API key kept server-side',
    result: 'Answers appear live for everyone, with its API key kept private',
    preview: {
      file: '~/jicnic',
      lines: ['$ git clone github.com/ShervinBabaei2007/Jicnic', '# answers appear live for everyone'],
    },
    overview: [
      'Jicnic is a website for planning a picnic with friends. Everyone says which days they can come, and everyone sees each other’s answers the moment they change, without refreshing the page.',
      'I built it to combine several things in one small app: signing in, live updates, and a weather forecast from another service.',
    ],
    features: [
      {
        title: 'Vote for each day',
        text: 'For every day, choose Yes or No, or leave it unset. Your own votes are highlighted so you can see what you picked.',
      },
      {
        title: 'Live updates',
        text: 'When anyone votes, every other person with the page open sees it straight away.',
      },
      {
        title: 'Weather forecast',
        text: 'Each day shows the expected high temperature and a weather icon, so you can pick a nice day.',
      },
      {
        title: 'Sign in',
        text: 'Your votes are saved under your name, and the weather forecast only shows while you are signed in.',
      },
      {
        title: 'Private key',
        text: 'The weather service’s secret key never sits in the page. The server hands it only to people who are signed in.',
      },
      {
        title: 'Gentle on the weather service',
        text: 'Forecasts are saved in your browser for a while, so the app does not keep asking for the same thing.',
      },
    ],
    howItWorks: [
      'You sign in with a username and password.',
      'The page asks the server for the latest votes and shows them.',
      'When you vote, your choice is sent to the server and saved.',
      'The server sends a short “something changed” message to everyone else who has the page open.',
      'Each of those pages asks the server for the latest votes again, so they all match.',
      'Forecasts are fetched with a key the server gives only to signed-in people.',
    ],
    why: 'I wanted to combine AJAX, WebSockets, sign-in, and a third-party API in one small app.',
    mine: [
      'Built a Node and Express backend with cookie sessions and bcrypt, and a vanilla JavaScript front end using fetch.',
      'Used WebSocket messages only as a signal to re-fetch, which kept real-time logic separate from data logic.',
      'Served the OpenWeatherMap key from a sign-in-protected route and cached forecasts to respect rate limits.',
    ],
    outcome: 'Every connected person sees vote changes immediately, and forecasts quietly disappear when signed out.',
    tradeoff:
      'WebSocket messages carry no data, only “something changed”. That costs an extra request per update but means there is only one code path for loading votes.',
    learned:
      'Request order and failure states mattered more than the happy path, especially around keeping the API key private.',
    next: 'Add multiple events, a “best day” summary, and tests for the vote and socket flow.',
    architecture: [
      { label: 'Browser', detail: 'fetch + WebSocket' },
      { label: 'Express', detail: 'Sessions, bcrypt' },
      { label: 'ws server', detail: 'Change notifications' },
      { label: 'OpenWeatherMap', detail: 'Key stays server-side' },
    ],
    stack: ['Node.js', 'Express', 'WebSockets', 'OpenWeatherMap API', 'bcrypt', 'JavaScript'],
    mainStack: ['Node.js', 'Express', 'WebSockets', 'JavaScript', 'OpenWeatherMap API'],
    snippet: {
      file: 'server.js',
      href: 'https://github.com/ShervinBabaei2007/Jicnic/blob/main/server.js',
      language: 'js',
      caption:
        'How everyone sees votes instantly. When one person votes, the server passes a short message to everybody else who has the page open.',
      code: `// when our client votes, we will send it to all other clients
// (like a radio (broadcasting it) to them)
wss.on("connection", (ws) => {
  ws.on("message", (message) => {
    // sending to everyone except the sender
    for (const client of wss.clients) {
      if (client !== ws && client.readyState === 1) {
        client.send(message);
      }
    }
  });
});`,
    },
    github: 'https://github.com/ShervinBabaei2007/Jicnic',
    screenshots: [
      {
        src: '/projects/jicnic-wordmark.webp',
        alt: 'The Jicnic title above a cheerful picnic scene with a calendar highlighting Saturday the 12th, a sun, a picnic basket and voting tokens on a warm sky-and-hill background.',
        caption: 'The Jicnic wordmark and picnic illustration',
      },
      {
        src: '/projects/jicnic-voting.webp',
        alt: 'Jicnic voting board with five days, yes, maybe, and no buttons, and coloured vote bars for each person.',
        caption: 'Voting board, signed in as a test user',
      },
    ],
  },
  {
    slug: 'tic-tac-toe-minimax',
    name: 'Tic-Tac-Toe Minimax AI',
    cover: {
      src: '/projects/tic-tac-toe-minimax-wordmark.webp',
      alt: 'The Tic-Tac-Toe Minimax AI title above a floating wooden board with glossy X and O pieces, smaller branching boards and an undefeated badge on a warm cream background.',
    },
    limits: [
      'Plain Minimax searches the full game tree; that is fine for a 3×3 board and would need alpha-beta pruning for larger boards.',
      'The 1,200-game result is against a random player, not against a perfect opponent.',
    ],
    example: {
      title: 'One move, and the 1,200-game check',
      intro: 'The AI needs no heuristics: on a 3×3 board it can search every continuation.',
      steps: [
        {
          label: 'Choose a move',
          text: 'Minimax explores every possible continuation, assumes the opponent plays their best reply, and picks the move with the best worst-case result.',
        },
        { label: 'Break ties', text: 'Among winning moves it prefers the one that wins sooner.' },
        {
          label: 'Measured result',
          text: 'In simulation mode against a random player over 1,200 games: 988 wins, 212 ties, 0 losses.',
        },
      ],
    },
    category: 'Systems',
    flagship: false,
    earlierLine: 'An opponent that never loses',
    date: 'June 2026',
    subtitle: 'A terminal game with an AI that picks the best move by searching every outcome.',
    catchphrase: 'A Tic-Tac-Toe opponent that never loses.',
    tagline: 'A Tic-Tac-Toe opponent that never loses.',
    nonTechnicalSummary:
      'The computer player tries out every way the rest of the game could go before it moves, so the worst it can do is draw. To check it, I made it play 1,200 games against a random player, and it lost none.',
    summary:
      'A Python command-line Tic-Tac-Toe with a random player, a human player, and a Minimax player, plus a simulation mode that plays many games to show the Minimax player does not lose.',
    role: 'Solo project',
    team: 'Built on my own.',
    highlight: 'Never lost in 1,200 games against a random player',
    result: 'Never lost in 1,200 games against a random player',
    preview: {
      file: 'player.py',
      lines: [
        'def minimax(self, state, player):',
        '    max_player = self.letter  # yourself',
        '    other_player = "O" if player == "X" else "X"',
        '    if state.current_winner == other_player:',
      ],
    },
    overview: [
      'This is a Tic-Tac-Toe game for the terminal, with a computer player that never loses. It decides each move by trying out every way the rest of the game could go. That method is called Minimax.',
      'To check it works, I made it play against a computer that moves at random. Out of 1,200 games, the perfect player won 988, drew 212, and lost none.',
    ],
    features: [
      {
        title: 'Three kinds of player',
        text: 'A human, a random player, and the perfect one. Any two can play each other.',
      },
      { title: 'Perfect play', text: 'The AI always picks the best move available, so the worst it can do is draw.' },
      { title: 'Faster wins', text: 'Among winning moves, it prefers the one that wins sooner.' },
      { title: 'Watch it play', text: 'A visual mode shows the board move by move, with a short pause between moves.' },
      {
        title: 'Run many games at once',
        text: 'A silent mode plays any number of games and counts the wins, losses, and draws.',
      },
    ],
    howItWorks: [
      'For each empty square, the AI pretends to play there.',
      'It imagines both players playing their best until the game ends.',
      'It scores how that imagined game ends: a win is good, a loss is bad, and a draw is zero.',
      'It undoes the pretend move and remembers the score.',
      'Once it has tried every square, it plays the one with the best score.',
    ],
    why: 'Minimax is easy to describe and easy to get subtly wrong. I wanted to write the recursion myself and check it against a player that moves at random.',
    mine: [
      'Wrote the board, winner detection, and game loop in game.py, and the Random, Human, and Minimax players in player.py.',
      'Implemented the recursive Minimax search: try a move, simulate the rest of the game, undo the move, and keep the best score.',
      'Weighted a win by the number of empty squares left, so the AI prefers winning sooner.',
      'Added a simulation mode that runs any number of games silently and reports win, loss, and tie counts.',
    ],
    outcome:
      'A game you can play in the terminal. Run against a random player for 1,200 games, the Minimax player won 988 and tied 212, with no losses.',
    tradeoff:
      'It searches the full game tree on every move. That is fine for a 3×3 board, but it would not scale to larger boards without something like alpha-beta pruning.',
    learned:
      'Undoing a move correctly, including the winner flag, is as important as the scoring, because the search shares one board.',
    next: 'Add alpha-beta pruning and a board-size option to see where the plain search stops being practical.',
    architecture: [
      { label: 'game.py', detail: 'Board, winner, game loop' },
      { label: 'player.py', detail: 'Random, Human, Minimax' },
      { label: 'Minimax', detail: 'Recursive search, undo each move' },
      { label: 'Simulation', detail: 'Win, loss, tie counts' },
    ],
    illustration: {
      src: '/projects/tic-tac-toe-minimax-illustration.svg',
      alt: 'A Tic-Tac-Toe board in the middle of a game, with X and O placed.',
      caption: 'A drawing of a game in progress, where the AI picks the best move.',
    },
    stack: ['Python', 'Minimax', 'Recursion'],
    mainStack: ['Python', 'Minimax', 'Recursion'],
    snippet: {
      file: 'player.py',
      href: 'https://github.com/ShervinBabaei2007/tic-tac-toe-minimax-ai/blob/main/player.py',
      language: 'python',
      caption:
        'The AI’s thinking. For every empty square it pretends to play there, imagines the rest of the game, scores how it ends, then undoes the pretend move. It keeps the move with the best score.',
      code: `    def minimax(self, state, player):
        max_player = self.letter  # yourself
        other_player = "O" if player == "X" else "X"  # othe other player

        if state.current_winner == other_player:
            return {
                "position": None,
                "score": (
                    1 * (state.num_empty_squares() + 1)
                    if other_player == max_player
                    else -1 * (state.num_empty_squares() + 1)
                ),
            }

        elif not state.empty_squares():  # no empty squares
            return {"position": None, "score": 0}

        if player == max_player:
            # each score should maximize
            best = {"position": None, "score": -math.inf}
        else:
            # each score should be minimize
            best = {"position": None, "score": math.inf}

        for possible_move in state.available_moves():
            # step 1 - make a move and try that spot
            state.make_move(possible_move, player)

            # step 2 - use minimax to simuilate a game after making that move
            sim_score = self.minimax(
                state, other_player
            )  # now, we alternate the players

            # step 3 - undo the move
            state.board[possible_move] = " "
            state.current_winner = None

            # otherwise this will get messed up
            sim_score["position"] = possible_move

            # step 4 - update the dictionaries if necessary
            if player == max_player:
                if sim_score["score"] > best["score"]:
                    best = sim_score  # replaces best
            else:  # minimzies the other player
                if sim_score["score"] < best["score"]:
                    best = sim_score  # replaces best

        return best`,
    },
    github: 'https://github.com/ShervinBabaei2007/tic-tac-toe-minimax-ai',
    screenshots: [
      {
        src: '/projects/tic-tac-toe-minimax-wordmark.webp',
        alt: 'The Tic-Tac-Toe Minimax AI title above a floating wooden board with glossy X and O pieces, smaller branching boards and an undefeated badge on a warm cream background.',
        caption: 'The Tic-Tac-Toe Minimax AI wordmark and game illustration',
      },
    ],
    terminal: {
      title: 'python game.py',
      transcript: `After 1200 iterations, we see 0 X wins, 988 O wins, and 212 ties`,
    },
  },
  {
    slug: 'warriors-path',
    name: 'Warrior’s Path',
    cover: {
      src: '/projects/warriors-path-wordmark.webp',
      alt: 'The Warrior’s Path title above a stylized knight helmet and gold sword in front of a glowing archway, with a save-game terminal and ember-lit mountains behind.',
    },
    limits: ['Known issue: a failed save can still report success. The fix is under “What I’d fix next”.'],
    example: {
      title: 'Fight, level up, save',
      intro: 'A turn-based text RPG with bosses, weighted loot and JSON save files.',
      steps: [
        { label: 'Turn', text: 'You and the enemy alternate; damage is attack minus defence, never below zero.' },
        {
          label: 'Rewards',
          text: 'A kill and boss counter guarantee a rare item after 100 kills and a boss reward after 10 boss fights.',
        },
        {
          label: 'Save',
          text: 'Your character is written to a JSON file and read back next session; pytest covers save and load.',
        },
      ],
    },
    category: 'Systems',
    flagship: false,
    earlierLine: 'Text RPG with saves and pytest tests',
    date: '2026',
    subtitle: 'A terminal RPG with combat, loot, bosses, and save files.',
    catchphrase: 'A fighting game you play in a text window, with bosses, loot and saved progress.',
    tagline: 'A fighting game you play in a text window, with bosses, loot and saved progress.',
    nonTechnicalSummary:
      'Games are a good way to practise keeping health, items, levels and saves all in agreement. This one is for anyone who wants to fight enemies, level up and pick the game up again later.',
    summary:
      'A turn-based Python RPG with progression, weighted loot, boss encounters, and JSON save and load, covered by pytest.',
    role: 'Solo project',
    team: 'Built on my own.',
    highlight: 'JSON save and load, 3 passing pytest tests',
    result: 'Saves and loads your game, checked by automated tests',
    preview: {
      file: 'python main.py',
      lines: [
        "⚔ WARRIOR'S PATH ⚔",
        'Name: Hero   Level: 0   XP: 0',
        'HP: [**********----------] 100/200',
        '[1] Fight  [2] Inventory  [3] Equip',
      ],
    },
    overview: [
      'Warrior’s Path is a fighting game you play in the terminal, a text-only window. You choose actions from a menu, fight enemies and bosses, collect loot, level up, and save your game to continue later.',
      'Games are a good way to practise keeping many things in step: health, items, levels, and saves all have to agree with each other.',
    ],
    features: [
      {
        title: 'Turn-based fights',
        text: 'You and the enemy take turns. Each hit does your attack minus their defence, and never less than zero.',
      },
      {
        title: 'Three bosses',
        text: 'A White Tiger, a Shadow Dragon, and an Ancient Golem. Which one you meet depends on your level.',
      },
      {
        title: 'Angry bosses',
        text: 'At half health a boss becomes enraged, and has a 30% chance of using a special attack.',
      },
      { title: 'Loot with odds', text: 'Common items drop often and rare ones very rarely, such as the Dragon Scale.' },
      {
        title: 'Bad luck protection',
        text: 'After 100 kills you get a guaranteed rare item, and after 10 boss fights a guaranteed boss reward.',
      },
      {
        title: 'Levels and saving',
        text: 'You can reach level 25. Each win makes you stronger, and your progress is saved to a file you can load later.',
      },
    ],
    howItWorks: [
      'A menu shows your health, level, and attack, and lets you fight, use items, equip gear, save, or load.',
      'In a fight, you and the enemy take turns until one of you runs out of health.',
      'If you win, you earn experience, a chance at loot, and stronger stats.',
      'Hidden counters keep track of your kills and boss fights, ready to give a guaranteed reward when they reach the limit.',
      'Saving writes everything about your character to a file. Loading reads it back.',
    ],
    mine: [
      'Separated combat, progression, inventory, and terminal output into their own classes and functions.',
      'Built turn-based combat, boss encounters with a pity counter, weighted loot, and player progression.',
      'Added JSON save and load for player state, with pytest tests.',
    ],
    outcome:
      'A playable game whose progress survives between sessions. The session on this page was recorded from the real program.',
    tradeoff:
      'Saves are plain JSON rather than pickle. JSON is readable and safe to load, but every field has to be mapped by hand in both directions.',
    learned: 'Keeping game rules separate from printing made the rules testable without running the game.',
    next: 'The save menu prints “saved successfully” before the file is written, so a failed write still reports success. I’d move the message after the write and add a test for a failed save.',
    architecture: [
      { label: 'Menu loop', detail: 'Terminal input' },
      { label: 'Battle', detail: 'Turn-based rules' },
      { label: 'Player state', detail: 'Inventory, pity counters' },
      { label: 'JSON file', detail: 'Save and load' },
    ],
    illustration: {
      src: '/projects/warriors-path-illustration.svg',
      alt: 'A terminal window showing a fight with a White Tiger: health bars for the player and the boss, the boss becoming enraged, a pity reward, and the menu of actions.',
      caption: 'A drawing of a fight in the terminal: health bars, an enraged boss, a pity reward and the menu.',
    },
    stack: ['Python', 'Object-oriented design', 'pytest', 'JSON'],
    mainStack: ['Python', 'Object-oriented design', 'pytest', 'JSON'],
    snippet: {
      file: 'main.py',
      href: 'https://github.com/ShervinBabaei2007/warriors-path/blob/main/main.py',
      language: 'python',
      caption:
        'The “bad luck protection”. The game counts kills and boss fights, and once the count is high enough it hands out a guaranteed reward and starts counting again.',
      code: `    def check_rare_pity(self):
        if self.rare_pity >= 100:  # 100 kills required
            reward = random.choice(self.rare_items)
            self.inventory.append(reward)
            self.rare_pity = 0  # resets pity back to 0
            print(
                Fore.MAGENTA
                + Style.BRIGHT
                + f"  ✦ Pity reward: {reward['name']} ✦"
            )

    def check_boss_pity(self):
        if self.boss_pity >= 10:  # 10 boss skills required
            reward = random.choice(self.boss_items)
            self.inventory.append(reward)
            self.boss_pity = 0  # resets pity back to 0
            print(
                Fore.MAGENTA
                + Style.BRIGHT
                + f"  ✦ Boss pity reward: {reward['name']} ✦"
            )`,
    },
    github: 'https://github.com/ShervinBabaei2007/warriors-path',
    screenshots: [
      {
        src: '/projects/warriors-path-wordmark.webp',
        alt: 'The Warrior’s Path title above a stylized knight helmet and gold sword in front of a glowing archway, with a save-game terminal and ember-lit mountains behind.',
        caption: 'The Warrior’s Path wordmark and battle illustration',
      },
    ],
    terminal: {
      title: 'python main.py',
      transcript: `==========================================
          ⚔   WARRIOR'S PATH   ⚔
==========================================
  Name:    Hero
  Level:   0    XP: 0
  HP:      [**********----------] 100/200
  ATK:     15    DEF: 5
------------------------------------------
  [1]  Fight      [2]  Inventory (0 items)
  [3]  Equip      [4]  Use Item
  [5]  Exit       [6]  Save     [7]  Load
==========================================
  Choose: 1
==========================================
  Battle: Hero vs Enemy
==========================================
  You deal 10 damage.   Enemy HP: 90
  Enemy deals 10 damage.  Your HP: 190
  ...
  You deal 10 damage.   Enemy HP: 0
  Stats upgraded! ATK: 25 | DEF: 10
  Level: 0 | XP: 50
  Loot: Rusty Dagger
  *** Victory! Survived 10 rounds. ***
  Choose: 6
Saving Players data...
Writing File...
Player data saved sucessfully.

$ cat playerSave.json
{"KeyXP": 50, "KeyInv": [{"name": "Rusty Dagger", "type": "weapon"}],
 "KeyLvl": 0, "KeyHp": 110, "KeyMaxHp": 200, "KeyAtk": 25, "KeyDef": 10, ...}`,
    },
  },
  {
    slug: 'job-application-tracker',
    name: 'Job Application Tracker',
    cover: {
      src: '/projects/job-application-tracker-wordmark.webp',
      alt: 'The Job Application Tracker title above a resume, a blue clipboard listing applications and a cup of coffee on a pale blue-grey background.',
    },
    limits: [
      'Command-line only: data stays in a local SQLite file and is harder to use on a phone.',
      'Editing and deleting entries, sorting by date and CSV export are not built yet.',
    ],
    example: {
      title: 'One short CLI session',
      intro: 'The recording below comes from the real program.',
      steps: [
        {
          label: 'Add',
          text: 'Choose 1, then enter Klue, Software Co-op, Interview, the job link, notes and today’s date.',
        },
        { label: 'Filter', text: 'Choose 4 and Interview; the saved row appears with its date, link and notes.' },
        {
          label: 'Persistence',
          text: 'The record is stored in applications.db using parameterized sqlite3 queries, so it is still there next time.',
        },
      ],
    },
    category: 'Systems',
    flagship: false,
    earlierLine: 'Python and SQLite command-line tool',
    date: '2026',
    subtitle: 'A command-line tool for keeping a job search organized.',
    catchphrase: 'Keep track of every job you applied for in one place on your own computer.',
    tagline: 'Keep track of every job you applied for in one place on your own computer.',
    nonTechnicalSummary:
      'When you apply to many places, it is easy to forget where you applied, when, and what happened since. This tool is for job seekers who want a simple record with no account and no extra software beyond Python.',
    summary:
      'A Python CLI for tracking co-op and junior applications, stored in SQLite, with status updates and filtering.',
    role: 'Solo project',
    team: 'Built on my own.',
    highlight: 'SQLite-backed, no extra packages',
    result: 'Runs on your own computer with Python and no extra packages',
    preview: {
      file: 'python main.py',
      lines: ['[1] Add application  [2] View all', 'Company: Klue', 'Role: Software Co-op', 'Status: Interview'],
    },
    overview: [
      'Job Application Tracker is a small program for keeping track of the jobs you have applied for. When you apply to many places, it is easy to forget where you applied, when, and what happened since.',
      'It keeps everything in one SQLite file on your own computer. It needs Python, but no account, no server and no extra packages.',
    ],
    features: [
      {
        title: 'Add an application',
        text: 'Record the company, the role, the status, the date, the job link, and any notes.',
      },
      { title: 'See everything at once', text: 'View all your applications in one list.' },
      {
        title: 'Update the status',
        text: 'Move an application between Applied, Interview, Rejected, Offer, and Accepted.',
      },
      { title: 'Filter by status', text: 'Show only the applications at the stage you care about, such as Interview.' },
      {
        title: 'Remembers everything',
        text: 'Your data is saved in a file on your computer, so it is still there the next time you open the program.',
      },
      { title: 'Checks what you type', text: 'It makes sure dates and statuses are valid before saving them.' },
    ],
    howItWorks: [
      'You start the program and choose an option from a menu.',
      'It asks you questions one at a time, such as the company and the role.',
      'It checks your answers, for example that the date is a real date.',
      'It saves the application to a small database file on your computer.',
      'The next time you start it, everything you saved is still there.',
    ],
    why: 'Job searching at volume gets messy fast. I wanted one local place for statuses, dates, links, and notes.',
    mine: [
      'Designed a menu-driven CLI for adding applications with company, role, status, date, link, and notes.',
      'Stored everything in SQLite with Python’s built-in sqlite3 module, so data persists between runs.',
      'Added status updates (Applied, Interview, Rejected, Offer, Accepted) with validation, and filtering by status.',
    ],
    outcome:
      'A dependency-free tool that keeps a full application history on your own machine. The session on this page was recorded from the real program.',
    tradeoff:
      'A terminal interface instead of a web one. It was fast to build and keeps data on my machine, but it is harder to use on a phone.',
    learned:
      'Even a small CLI benefits from a clear data model, and persistent storage changes how you think about program state.',
    next: 'Add editing and deleting, sorting by date, CSV export, and eventually a small Flask front end.',
    architecture: [
      { label: 'Menu loop', detail: 'input() prompts' },
      { label: 'Validation', detail: 'Status and date checks' },
      { label: 'sqlite3', detail: 'Parameterized queries' },
      { label: 'applications.db', detail: 'Local file' },
    ],
    illustration: {
      src: '/projects/job-application-tracker-illustration.svg',
      alt: 'A terminal window showing a table of job applications with company, role, status and date, and the menu with add, view, update and filter.',
      caption: 'A drawing of the tracker in the terminal: a list of applications and the menu.',
    },
    stack: ['Python', 'SQL', 'SQLite', 'CLI design', 'CRUD'],
    mainStack: ['Python', 'SQL', 'SQLite', 'CLI design'],
    snippet: {
      file: 'main.py',
      href: 'https://github.com/ShervinBabaei2007/Job-Application-Tracker/blob/main/main.py',
      language: 'python',
      caption:
        'Showing only the applications with a chosen status. The question mark in the search keeps whatever you type from being treated as an instruction to the database.',
      code: `def filter_by_status():
    status = input(
        "Status (Applied, Interview, Rejected, Offer, Accepted): "
    ).strip()

    connection = sqlite3.connect(DB_NAME)
    cursor = connection.cursor()

    cursor.execute(
        "SELECT * FROM applications WHERE status = ?",
        (status,),
    )

    rows = cursor.fetchall()
    connection.close()

    if not rows:
        print("No applications found")
        return

    for row in rows:
        print(
            f"{row[0]} | {row[1]} | {row[2]} | {row[3]} | "
            f"{row[4]} | {row[5]} | {row[6]}"
        )`,
    },
    github: 'https://github.com/ShervinBabaei2007/Job-Application-Tracker',
    screenshots: [
      {
        src: '/projects/job-application-tracker-wordmark.webp',
        alt: 'The Job Application Tracker title above a resume, a blue clipboard listing applications and a cup of coffee on a pale blue-grey background.',
        caption: 'The Job Application Tracker wordmark and menu illustration',
      },
    ],
    terminal: {
      title: 'python main.py',
      transcript: `[1] Add application
[2] View all
[3] Update status
[4] Filter by status
[5] Exit
Choose: 1
Company: Klue
Role: Software Co-op
Status: Interview
Job link: https://example.com/coop
Notes: Tech screen Thursday
Use today's date? (Y/N): Y
Application added successfully

Choose: 4
Status (Applied, Interview, Rejected, Offer, Accepted): Interview
2 | Klue | Software Co-op | Interview | 2026-10-03 | https://example.com/coop | Tech screen Thursday`,
    },
  },
  {
    slug: 'jinterest',
    name: 'Jinterest',
    cover: {
      src: '/projects/jinterest-wordmark.webp',
      alt: 'The Jinterest title above a spread of colorful picture cards with a hand cursor dragging one, plus a small sync icon on a deep sage-green background.',
    },
    limits: [
      'Undo stores a snapshot of the whole board on every change, so memory grows with each step.',
      'Image uploads, multiple boards and automated tests for undo and redo are not built yet.',
    ],
    example: {
      title: 'Undo, redo and come back later',
      intro: 'A plain HTML, CSS and JavaScript mood board that remembers its state.',
      steps: [
        { label: 'Change', text: 'Before a resize, move or delete, the app snapshots the whole board.' },
        {
          label: 'Undo and redo',
          text: 'Undo restores the last snapshot and keeps the current board so redo can bring it back.',
        },
        {
          label: 'Persistence',
          text: 'The new board is saved to localStorage and restored exactly on the next visit.',
        },
      ],
    },
    category: 'Frontend',
    flagship: false,
    date: '2026',
    subtitle: 'A mood board with drag, resize, undo/redo and auto-save, built with plain HTML, CSS and JavaScript.',
    catchphrase: 'A mood board that remembers exactly how you left it.',
    tagline: 'A mood board that remembers exactly how you left it.',
    nonTechnicalSummary:
      'You add pictures, resize them and drag them around, and the board is still there when you come back. It is for anyone collecting ideas visually, and I built it with no helper libraries to learn how a web page works underneath.',
    summary:
      'A single-page mood board with resizable, reorderable image cards, draggable pop-outs, undo and redo, and saved state in the browser. Built with plain HTML, CSS and JavaScript.',
    role: 'Course project',
    team: 'BCIT course assignment, built on my own.',
    highlight: 'Undo/redo and session restore, no framework',
    result: 'Undo, redo, and your board is still there after a refresh',
    cardProof: 'Undo/redo · board saved in the browser · no framework',
    previewShot: {
      src: '/projects/jinterest-board.webp',
      alt: 'The Jinterest mood board with five image cards of different sizes and a toolbar with undo, redo, and help.',
      caption: 'A seeded mood board with undo and redo in the toolbar',
    },
    decisions: [
      {
        title: 'Use whole-board snapshots for undo and redo',
        problem: 'The app needed reliable undo and redo without a framework handling state for it.',
        decision:
          'Before every change, save a JSON snapshot of the whole board. Undo moves the current board to a redo stack and restores the last snapshot; redo reverses it.',
        why: 'Whole snapshots are simple to reason about and never drift out of sync with the cards on screen.',
        tradeoff: 'Memory grows with every step because each snapshot copies the whole board.',
        outcome: 'Undo, redo and keyboard shortcuts work, and the board returns to its last state after a refresh.',
      },
      {
        title: 'Use one delegated event handler and save the board locally',
        problem: 'A listener on every button and card is hard to keep in sync, and a refresh would lose the layout.',
        decision:
          'Handle card events with one delegated listener, keep only one card in edit mode at a time, and save order, size, image URLs, pop-out state and positions to localStorage.',
        why: 'Every event flows through one place, so screen state and saved state stay together.',
        tradeoff: 'The single handler grows as features are added, and there is no image upload yet.',
        outcome: 'A refresh restores the exact board, built with plain HTML, CSS and JavaScript.',
      },
    ],
    preview: {
      file: '~/jinterest',
      lines: ['$ git clone github.com/ShervinBabaei2007/Jinterest', '# undo, redo, built without a framework'],
    },
    overview: [
      'Jinterest is a mood board you build in your web browser. You add pictures, make them bigger or smaller, drag them around, and when you come back later the board is exactly as you left it. The page itself calls the board “Mood Jorts”.',
      'I built it with plain HTML, CSS and JavaScript, with no framework, to understand how a web page works underneath.',
    ],
    features: [
      {
        title: 'Add pictures',
        text: 'Paste a picture’s web address, or press the seed button to fill the board with random demo images.',
      },
      {
        title: 'Look and edit modes',
        text: 'A card normally shows only its picture. In edit mode it shows buttons to resize, move, and delete it. Only one card can be edited at a time.',
      },
      {
        title: 'Resize and reorder',
        text: 'Make a card bigger or smaller, and move it earlier or later on the board.',
      },
      { title: 'Pop-out cards', text: 'Lift a card out of the board so it floats, then drag it anywhere.' },
      { title: 'Undo and redo', text: 'Changed your mind? Step backwards and forwards through your changes.' },
      {
        title: 'Remembers your board',
        text: 'Everything, including sizes, order, and positions, is saved in your browser, so a refresh changes nothing.',
      },
    ],
    howItWorks: [
      'Before every change, the app takes a snapshot of the whole board for undo.',
      'It then makes your change, such as resizing a card.',
      'It redraws the cards on the page.',
      'It saves the new board in your browser.',
      'Pressing undo brings back the last snapshot, and keeps the current board so redo can bring it back.',
    ],
    why: 'I wanted to understand DOM updates, UI state, and events without a framework doing the work.',
    mine: [
      'Built a card system with display and edit modes, where only one card can be edited at a time.',
      'Used one delegated event handler instead of a listener on every card and button.',
      'Saved order, size, image URLs, pop-out state, and positions to localStorage, with undo, redo, and keyboard shortcuts.',
    ],
    outcome: 'A framework-free app that restores your exact previous board on refresh.',
    tradeoff:
      'Snapshots of the whole board for undo instead of recording individual changes. Simple and reliable, but memory grows with every step.',
    learned: 'Keeping UI and stored state in sync is much easier when every event flows through one handler.',
    next: 'Add image uploads, multiple boards, and automated tests for the undo and redo history.',
    architecture: [
      { label: 'DOM events', detail: 'One delegated handler' },
      { label: 'Board state', detail: 'Cards, order, positions' },
      { label: 'History', detail: 'Undo and redo stacks' },
      { label: 'localStorage', detail: 'Restore on load' },
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'localStorage'],
    mainStack: ['HTML5', 'CSS3', 'JavaScript', 'localStorage'],
    snippet: {
      file: 'static/spa.js',
      href: 'https://github.com/ShervinBabaei2007/Jinterest/blob/main/static/spa.js',
      language: 'js',
      caption:
        'How undo and redo work. Before every change the board is saved as a snapshot. Undo brings back the last snapshot, and keeps the current board so redo can bring it back.',
      code: `// saving a snapshot of the cards before making any changes
function saveHistory() {
  history.push(JSON.stringify(cards));
  // clearing the future since a new action was taken
  future = [];
}

// going back to the previous state
function undo() {
  if (history.length === 0) return;
  // saving current state, to be able to redo it
  future.push(JSON.stringify(cards));
  // restores the last saved state
  cards = JSON.parse(history.pop());
  render();
}

// going forward to a state that was undone
function redo() {
  if (future.length === 0) return;
  history.push(JSON.stringify(cards));
  cards = JSON.parse(future.pop());
  render();
}`,
    },
    github: 'https://github.com/ShervinBabaei2007/Jinterest',
    screenshots: [
      {
        src: '/projects/jinterest-wordmark.webp',
        alt: 'The Jinterest title above a spread of colorful picture cards with a hand cursor dragging one, plus a small sync icon on a deep sage-green background.',
        caption: 'The Jinterest wordmark and mood-board illustration',
      },
      {
        src: '/projects/jinterest-board.webp',
        alt: 'The Jinterest mood board with five image cards of different sizes and a toolbar with undo, redo, and help.',
        caption: 'A seeded board',
      },
    ],
  },
]

/** Retired from the site list. Their code stays on GitHub. */
const retired = new Set(['ollama-rag', 'jicnic', 'tic-tac-toe-minimax', 'warriors-path', 'job-application-tracker'])

/** The projects shown on the site. */
export const projects: Project[] = allProjects.filter((project) => !retired.has(project.slug))

/** Projects with a large card on the home page, in the order visitors should see them. */
const flagshipOrder = ['traceback', 'tu-do', 'signaldesk', 'network-growth-assistant', 'skillmatch']
export const flagshipProjects = flagshipOrder.flatMap((slug) =>
  projects.filter((project) => project.flagship && project.slug === slug),
)
/** The flagship shown wide above the others on the home page. */
export const featuredProject = flagshipProjects.find((project) => project.featured) ?? flagshipProjects[0]
/** The rest, listed compactly. */
export const moreProjects = projects.filter((project) => !project.flagship)

/** On the Work page: the projects with a row of their own, then the earlier course and practice projects. */
export const listedProjects = moreProjects.filter((project) => !project.earlierLine)
export const earlierProjects = moreProjects.filter((project) => project.earlierLine)

/** The two strongest projects after the flagships, linked from the home page under "Also built". */
export const spotlightProjects = moreProjects.slice(0, 2)

/** The project with this slug, or undefined if there is none. */
export function findProject(slug: string | undefined): Project | undefined {
  return projects.find((project) => project.slug === slug)
}
