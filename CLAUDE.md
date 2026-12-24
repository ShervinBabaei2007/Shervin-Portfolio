# CLAUDE.md

Personal portfolio for Shervin Babaei (https://shervin-babaei.me). A Vite + React 19 + TypeScript app that is prerendered to static HTML at build time and hydrated in the browser. Hosted on Vercel. There is no database: content lives in typed TS modules and generated JSON snapshots.

Stack: React Router 8 (data mode), Zustand 5, Tailwind CSS 4, shadcn/ui (new-york, zinc) + Radix, cmdk, Sonner, Lenis (wheel smoothing) and GSAP (scroll reveals; see `src/lib/motion.ts`). Fonts: Geist for UI, Bricolage Grotesque for headings, Source Serif 4 for long articles and JetBrains Mono for code (self-hosted in `src/assets/fonts`, trimmed to the weights in use by `python -I scripts/fonts.py`; loaded by `src/fonts.css`). Playwright + axe for tests, ESLint (jsx-a11y, react-hooks), Prettier (no semicolons, single quotes, width 120, Tailwind class sorting). Dev machine is Ubuntu.

## Commands

- `npm run dev`: Vite dev server (client-rendered only; no prerender, no monitoring).
- `npm run build`: github-snapshot -> repos-snapshot -> `tsc -b` -> client build -> SSR build -> `scripts/prerender.mjs`. The snapshot steps call the GitHub API and keep the previous JSON if it fails.
- `npm run test:e2e` / `npm run test:visual`: Playwright, split by the `@visual` tag. Tests rebuild the site and serve `dist` with `vite preview` on port 4174, so they exercise the prerendered output. Visual snapshots are gitignored.
- `npm run lint`, `npm run format` / `format:check`.
- `npm run check:bundle`: fails if the entry chunk exceeds its budget (`BUDGET_KB` in `scripts/check-bundle-size.mjs`, 135 KB gzip) (run after build). `npm run analyze` shows a treemap.
- Asset scripts (rarely needed): `og:images`, `resume:pdf`, `favicons`, `screenshots`, `images` (480/960px or 240px copies plus AVIF for `public/projects`, recorded in `src/data/images.json`), `repos`, `rank`, `record`.

## Architecture

- `src/routes.ts` is the single route table (`RouteObject[]`), shared by `createBrowserRouter`, `createStaticHandler` and the prerenderer. `App` is the root layout; a pathless child route holds the page `ErrorBoundary` (`PageError` in `App.tsx`). Each page is a `lazy` route whose `handle.source` feeds modulepreload. `/work/:slug` and `/writeups/:slug` export a `loader` that throws a 404 for unknown slugs. Routes: `/`, `/about`, `/contact`, `/work/:slug`, `/projects`, `/ai-workflow`, `/writeups`, `/writeups/:slug`, `/lab`, `/resume`, `/how-its-built`, `*`.
- `src/main.tsx` resolves the current URL's lazy routes (`resolveLazyRoutes`), then hydrates `RouterProvider` with the embedded loader data; other pages and monitoring load when idle. `src/App.tsx` is the shell (header, footer, `<Outlet>`, `ScrollRestoration`, page transition, lazy toaster).
- Prerender pipeline: `src/entry-server.tsx` runs `handler.query()` and renders `StaticRouterProvider` (which embeds `window.__staticRouterHydrationData`) to HTML and `<head>` tags from `src/seo.ts` (`getPageMeta`, `staticRoutes`); `scripts/prerender.mjs` writes `dist/<route>.html`, `404.html`, `sitemap.xml`, `robots.txt`, adds modulepreloads, and defers the entry script.
- `src/data/` holds all content: `site.ts` (site facts, GitHub user, availability), `projects.ts`, `notes.ts` (writeups), `facts.ts`, `skills.ts`, `resume.ts`, `repos.ts`, and `ai-workflow/` (reviewed evidence excerpts, workflow stages, agents, correction cases, benchmarks). `docs/ai-workflow-evidence.md` records the commit-pinned research behind the AI workflow page.
- Components: `src/components/home` (home sections), `src/components/ai-workflow` (AI workflow page pieces), `src/components/about` (About page pieces), `shared` (site-wide pieces), `ui` (shadcn). Hooks in `src/hooks`, helpers in `src/lib` (`githubCommits.ts` is shared by the browser and the build script).
- Shared state is in Zustand stores under `src/stores/`: `ui.ts` (theme, search palette, inspect mode, mobile menu; theme is applied after mount by `startTheme()` and saved under the plain `color-scheme` key that `index.html` reads) and `visits.ts` (persisted as `visits`: recently viewed case studies, read writeups; `skipHydration`, rehydrated in `App`, write through `afterVisitsLoad`). Everything else is local React state.
- `api/` has three Vercel Functions: `contact.ts` (POST, sends mail through Resend; env `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, optional `CONTACT_FROM_EMAIL`, `UPSTASH_REDIS_REST_URL`/`_TOKEN` for a shared rate limit), `github-commits.ts` (GET, cached 15 min; optional `GITHUB_TOKEN`) and `sentry-tunnel.ts` (POST, forwards Sentry envelopes through our domain; env `VITE_SENTRY_DSN` or `SENTRY_DSN`).
- `vercel.json`: clean URLs, redirect from the vercel.app host, `/notes` -> `/writeups`, security and cache headers.
- `.github/workflows/sync-repos.yml` refreshes `repos.json` weekly and keeps an issue of repos worth featuring.

## Conventions and gotchas

- Add a project or writeup by editing `src/data/projects.ts` or `notes.ts`; routes, SEO, sitemap and prerender pick it up through `staticRoutes`. A new page needs an entry in `pageLoaders` and the route table in `routes.ts`, and a case in `getPageMeta` in `seo.ts`.
- Keep the first render identical to the server render. Do not read `window` or localStorage during render; read after mount (see `startTheme` in `stores/ui.ts`, `useVancouverClock`). Stores start at server-render defaults.
- Do not hand-edit the generated JSON in `src/data/` (`github*.json`, `repos.json`).
- The GitHub username is duplicated in `src/data/site.ts` and `api/github-commits.ts` (a Vercel function can't import from `src/`); change both. `tests/github-api.spec.ts` fails if they drift.
- `src/components/ui/**` is shadcn output and is excluded from lint. Use the `@/` alias for imports from `src`.
- Accessibility lint and axe tests are enforced; keep scrollable regions focusable and controls touch-sized.
- Claims in `projects.ts` and `notes.ts` must be verifiable from a repo, commit or live demo. Do not invent metrics.
- Match existing style: few comments, explanatory ones only where the reason is not obvious.

## Ignore

`dist/`, `dist-ssr/`, `test-results/`, `.models/`, `bugs&improve/`, `featuresToImplement/`, and the root `PersonalPhoto*.jpeg` files are local clutter, not part of the app.
