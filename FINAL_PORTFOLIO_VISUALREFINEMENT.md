# Final Portfolio Refinement — Visual Design, UX and Project Storytelling

Act as a senior UI/UX designer, frontend engineer, software engineer, and technical hiring manager. Perform the final visual refinement of my portfolio before I begin applying for software engineering jobs. My portfolio already has substantial technical content, a dedicated AI Workflow page, comprehensive case studies, and strong engineering infrastructure. The objective is not to add more features or rewrite everything. It is to make the existing content significantly easier to understand, navigate, and appreciate visually.

## 1. Design References

Before implementing changes, study these websites and identify their strongest design and usability patterns:

- https://linear.app/ — Product presentation, visual hierarchy, screenshots, and refined layouts.
- https://rauno.me/ — Visual craftsmanship, typography, spacing, and intentional interactions.
- https://brittanychiang.com/ — Recruiter experience, readability, and information hierarchy.
- https://www.joshwcomeau.com/ — Interactive technical storytelling and visual explanations.
- https://emilkowal.ski/ — Interface craftsmanship and functional animations.
- https://erinkerr.me/ — Project presentation and visual storytelling.
- https://vercel.com/ — Developer-oriented design and technical visualizations.
- https://docs.stripe.com/ — Technical documentation, code presentation, and contextual navigation.
- https://www.raycast.com/ — Product screenshots and feature demonstrations.

Do not directly copy any website. Combine their strongest qualities with my existing portfolio's identity.

The overarching design direction is minimalist editorial engineering combined with professional software product presentation. I want the website to feel custom-designed, memorable, technically sophisticated, and extremely user-friendly rather than resembling a generic shadcn template or AI-generated portfolio.

## 2. Preserve Existing Features

The following decisions are intentional and must not be changed:

- Preserve the full-screen desktop hero and its existing viewport height.
- Preserve my headline: "I build software. I care how it works."
- Preserve all nine sections of the AI Workflow page.
- Preserve its technical documentation, repository explorer, agents, skills, correction cases, benchmarks, security information, and model comparisons.
- Preserve my existing colour palette, typography, branding, dark/light themes, and subtle ASCII background.
- Preserve existing technical writeups and case study depth.
- Preserve the command palette, Lab, Resume, Contact, and How It's Built pages.
- Preserve existing URLs, architecture, testing infrastructure, accessibility features, and prerendering.

Do not simplify the AI Workflow page by removing or consolidating its sections. Its comprehensive detail is intentional because I want employers to understand exactly how I use AI, manage agents, provide context, investigate mistakes, and verify implementations.

You may improve its visual design, spacing, readability, and interactions without reducing its technical depth.

## 3. Simplify the Navigation

Restructure the desktop navigation to:

```text
Shervin Babaei.    Work    AI Workflow    Writing    About    [Resume]
```

Remove Contact from the primary desktop navigation, but preserve the Contact page and make it easily accessible through homepage calls to action, About, the footer, command palette, and mobile menu.

Rename the navigation label "Writeups" to "Writing". Preserve the existing `/writeups` URL and all article URLs.

Mobile bottom navigation:

```text
Home    Work    AI    Writing    About
```

Keep Lab accessible through Writing, the footer, command palette, and secondary mobile navigation.

Ensure desktop and mobile navigation remain consistent, intuitive, accessible, and visually balanced.

Do not introduce unnecessary dropdowns or additional primary navigation items.

## 4. Make the Homepage More Visual

Keep the current full-screen hero. Refine its visual balance only where necessary.

The sections following the hero should feel like a curated software product showcase rather than an extended resume.

Use Linear, Raycast, and the referenced portfolios as inspiration for presenting my flagship projects:

- Traceback
- Tu-Do
- SignalDesk
- Network Growth Assistant
- SkillMatch

Traceback should remain the lead flagship project, with a larger and more visually distinctive presentation than the remaining projects.

Prioritize large, authentic application screenshots, concise project descriptions, clear project responsibilities, meaningful technical decisions, and verified outcomes.

Use visual compositions that allow visitors to understand what each application does without reading several paragraphs. Where appropriate, use annotated screenshots, feature close-ups, visual architecture previews, and subtle interactive demonstrations.

Improve the homepage AI Workflow introduction so that it visually communicates my capabilities without duplicating the dedicated page. Consider showing a compact workflow visualization, a small preview of the repository explorer, or another meaningful visual representation of my actual engineering process.

Maintain a clear hierarchy between selected work, AI Workflow, writing, About, and Contact.

Avoid turning every homepage section into another grid of identical cards.

## 5. Refine the Projects Page

Make the Projects page feel like a professionally curated collection of software products.

Maintain the distinction between flagship, additional, and archived projects.

Improve:

- Project thumbnail sizes and composition.
- Visual hierarchy between flagship and secondary projects.
- Consistent image framing.
- Readability of project titles and descriptions.
- Project category labels.
- Presentation of personal contributions.
- Meaningful technical and outcome highlights.
- Responsive layouts.
- Navigation into individual case studies.

Keep project summaries concise. Visitors should immediately understand what a project does, why it matters, and what I contributed.

Avoid overwhelming visitors with excessive technology badges, statistics, icons, or competing calls to action.

Preserve access to every existing project.

## 6. Overhaul Project Case Study Presentation

This is the most important design improvement.

My case studies already contain substantial technical information. Preserve that information, but improve how it is visually communicated.

Take inspiration from professional software product websites, technical engineering blogs, and high-quality product design case studies.

Use a consistent presentation structure for flagship projects:

1. Large project title and concise explanation.
2. Clear links to GitHub, live demo, or published product.
3. Large authentic product screenshot or feature demonstration.
4. Key verified results and engineering evidence.
5. Problem and project context.
6. My personal contributions and responsibilities.
7. Important technical decisions.
8. Visual system architecture.
9. Engineering challenges and solutions.
10. Feature demonstrations with screenshots and captions.
11. Testing, benchmarks, verification, and limitations.
12. Technical details and supporting documentation.
13. Learnings, future improvements, and next-project navigation.

Adapt this structure to each project's actual content rather than forcing identical layouts.

### Visual storytelling

Where appropriate, replace long uninterrupted text blocks with:

- Meaningful architecture diagrams.
- Data-flow diagrams.
- Before-and-after comparisons.
- Annotated application screenshots.
- Engineering decision comparisons.
- Development timelines.
- Interactive technical explanations.
- Benchmark visualizations.
- Concise code examples with explanatory captions.
- Clearly separated problems, decisions, and results.

Diagrams must accurately reflect the actual implementation. Do not fabricate architecture, dependencies, application functionality, or benchmark results.

Use genuine project screenshots from my existing assets and public repositories. Capture new screenshots from working applications or public demos when appropriate.

Do not use AI-generated mockups as evidence of implemented software.

Allow technical readers to access detailed explanations without making every visitor read them immediately. Use progressive disclosure for supplementary details where appropriate, but do not remove meaningful technical content.

Each flagship case study should be understandable within approximately one minute while remaining valuable to a senior engineer who wants to investigate it thoroughly.

## 7. Polish the AI Workflow Page Without Reducing Content

Preserve all nine existing sections:

1. What stays mine.
2. My engineering workflow.
3. Context engineering and documentation.
4. Reusable skills and specialized agents.
5. When AI gets it wrong.
6. Model selection and local AI.
7. Verification, benchmarks, and release controls.
8. Security and AI boundaries.
9. Real project applications.

Do not consolidate, remove, or substantially shorten these sections.

Instead, improve visual communication through better spacing, section differentiation, typography, responsive layouts, diagrams, interactive states, and meaningful visual hierarchy.

Pay particular attention to:

- Making the repository documentation explorer feel like a polished developer tool.
- Presenting workflow stages intuitively.
- Making agents and skills visually distinguishable.
- Making correction cases easy to compare and understand.
- Displaying benchmark metrics alongside their methodology and limitations.
- Making the page comfortable to navigate on mobile.
- Providing intuitive on-page navigation for a long technical page.

Avoid repeating the same card layout throughout all nine sections. Use appropriate visual variety while maintaining a consistent design system.

Preserve all genuine repository excerpts, commit-pinned links, source attribution, benchmark limitations, and documented evidence.

## 8. Refine Writing and About

Improve the Writing directory so articles are easy to browse by title, topic, difficulty, and reading time where those distinctions are useful.

For individual articles, take inspiration from Josh Comeau's technical storytelling. Improve typography, code presentation, diagrams, screenshots, captions, and reading comfort.

Do not add unnecessary illustrations or interactive demonstrations to articles that do not benefit from them.

Refine the About page to feel more personal and approachable while preserving my engineering identity, technical contributions, leadership, education, and interests.

Maintain a clear hierarchy and remove unnecessary visual clutter or duplicated information.

Keep Contact, Resume, Lab, and How It's Built largely unchanged unless concrete usability or consistency problems are identified.

## 9. Design and Usability Standards

Across the entire website:

- Use intentional whitespace and consistent alignment.
- Prioritize readable typography and strong information hierarchy.
- Use authentic product imagery.
- Maintain accessible contrast.
- Make interactive elements clearly identifiable.
- Ensure consistent hover, focus, active, and selected states.
- Avoid excessive borders, badges, pills, icons, and repetitive cards.
- Avoid excessive gradients, glassmorphism, decorative animations, and generic bento grids.
- Preserve functional animations and existing reduced-motion support.
- Avoid overwhelming users with unnecessary controls.
- Ensure the custom cursor never interferes with normal interactions.
- Maintain excellent mobile and tablet usability.
- Use the existing design tokens and component architecture wherever possible.

The website should feel like a professional engineering portfolio with the presentation quality of a well-designed software product.

## 10. Technical Requirements

Preserve the existing React, TypeScript, Vite, routing, prerendering, SEO, centralized content, and testing architecture.

Do not introduce unnecessary dependencies or rewrite working infrastructure.

Preserve the existing bundle-size budget and route-level code splitting.

Do not fabricate statistics, personal contributions, AI interactions, or technical claims.

Maintain my existing natural writing style. Avoid generic AI-generated prose and exaggerated marketing language.

Do not push, deploy, publish, or perform destructive Git operations without my permission.

## 11. Comprehensive Browser and Visual Audit

Before implementation, launch the current portfolio in Chromium or Playwright and capture baseline screenshots of all pages.

After implementation, launch the updated portfolio and inspect every route, including all project case studies and individual technical writeups.

Test representative desktop, laptop, tablet, and mobile screen sizes in both light and dark modes.

Actually inspect rendered screenshots. Do not assume that passing automated tests means the design looks good.

Compare the previous and updated versions and evaluate:

- Visual hierarchy.
- Typography.
- Image quality.
- Screenshot composition.
- Information density.
- Navigation.
- Responsive behaviour.
- Reading comfort.
- Interactive controls.
- Accessibility.
- Horizontal overflow.
- Broken images and links.
- Console and hydration errors.
- Performance regressions.

Run all applicable existing lint, formatting, TypeScript, build, bundle-budget, accessibility, end-to-end, and visual regression tests.

Update tests when intentional design changes require it. Do not weaken tests simply to make them pass.

Maintain a progress document and verify actual file changes throughout implementation. Do not repeatedly investigate the same issues without producing meaningful improvements.

## 12. Final Acceptance Criteria

The finished portfolio should allow:

- A recruiter to understand who I am and what I build within 10 seconds.
- A visitor to understand my flagship projects through their actual visuals.
- An engineering manager to discover my contributions and technical decisions quickly.
- A senior engineer to inspect detailed architecture, code, benchmarks, documentation, and limitations.
- An AI engineering team to examine my complete AI Workflow without losing any existing evidence.
- Mobile visitors to navigate and read comfortably.
- Employers to easily discover my resume, GitHub, LinkedIn, and contact information.

At completion, provide a concise report describing the changes, design references used, pages inspected, verification results, before-and-after comparisons, and any remaining limitations.

This is the final major design refinement before I begin applying for jobs. Prioritize meaningful improvements rather than perfectionism or unnecessary architectural changes.

The goal is not to make the website more complicated. It is to make everything I have already built easier to see, understand, explore, and remember.
