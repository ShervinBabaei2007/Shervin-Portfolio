# Comprehensive Portfolio Typography & Visual Refinement Audit

# Development Environment and Testing Instructions

You are operating inside my portfolio repository through
the VS Code integrated terminal.

You are authorized to:

- Read and modify portfolio project files.
- Execute local development commands.
- Start and stop project development servers.
- Use Playwright to launch browsers.
- Capture and inspect screenshots.
- Run accessibility audits using Axe.
- Run existing build, lint and testing scripts.
- Create temporary visual testing scripts.
- Inspect computed CSS styles and element dimensions.

My portfolio already includes @playwright/test and
@axe-core/playwright.

Use these existing dependencies.

Before modifying anything:

1. Inspect package.json and existing testing configuration.
2. Discover all website routes.
3. Identify the locally running development server.
4. Capture baseline screenshots.
5. Inspect current typography and computed CSS values.
6. Establish an accessibility and layout baseline.

Perform visual testing at these viewport widths:

320, 375, 390, 430, 768, 1024, 1280, 1440,
1536, 1920 and 2560 pixels.

Use Chromium, Firefox and WebKit where supported.

Save screenshots in:

.audit/before/
.audit/after/

Wait for document.fonts.ready before capturing screenshots.

Check for:

- Incorrect font rendering
- Font fallback problems
- Text overflow
- Unnecessary wrapping
- Inconsistent font sizes
- Excessive negative letter spacing
- Poor contrast
- Misaligned elements
- Layout shifts
- Accessibility violations
- Responsive layout issues

Inspect screenshots visually using your image-reading
capabilities. Screenshot generation alone does not
constitute visual inspection.

After implementation, run the existing project checks:

npm run lint
npm run build:test
npm run test:e2e
npm run test:visual

Review visual differences before accepting any updated
screenshot baselines.

Do not modify existing tests simply to make them pass.

Do not access unrelated personal files, credentials,
environment secrets or browser profiles.

Do not commit, push or deploy changes.

Complete all authorized improvements autonomously.

Provide a final report explaining what you changed,
what you tested, measurable improvements, and any
limitations encountered.

## Role and objective

Act as a Senior UX/UI Designer, Product Designer, Typography Specialist, Accessibility Expert, and Frontend Engineer with 15+ years of experience building high-quality digital experiences.

Perform a comprehensive typography and visual refinement audit across my entire portfolio website.

Your objective is to achieve exceptional readability, visual hierarchy, consistency, accessibility, and professional polish while preserving my existing editorial identity.

Approach this project with meticulous attention to detail. Every typographic decision must serve a clear purpose.

## 1. Audit before implementation

Before modifying anything:

- Inspect the entire repository and existing design system.
- Review all typography tokens, CSS variables, components, utility classes, and responsive breakpoints.
- Identify existing inconsistencies, readability issues, and redundant declarations.
- Capture baseline screenshots of every page at representative viewport sizes.
- Understand the relationship between typography, whitespace, content density, and layout.
- Identify elements that already work exceptionally well and preserve them.

Only implement changes that provide a demonstrable improvement.

Avoid unnecessary refactoring, arbitrary styling changes, and blanket font-size increases.

## 2. Preserve and refine the typography system

Maintain the existing font families:

- Bricolage Grotesque — Display typography and headings.
- Geist — Interface elements, navigation, buttons, cards, and general body text.
- Source Sans 3 — Long-form articles and extended technical explanations.
- JetBrains Mono — Code, technical labels, and metadata.

Ensure font usage is intentional and consistent across every page.

Avoid excessive font variations, unnecessary bold formatting, and competing visual styles.

## 3. Optimize the typography scale

Evaluate the existing responsive typography system against these recommended starting ranges.

| Element                 | Desktop | Mobile  |
| ----------------------- | ------- | ------- |
| Hero heading            | 72–92px | 40–52px |
| Page title              | 52–72px | 34–44px |
| Major section heading   | 36–48px | 28–36px |
| Article section heading | 26–32px | 23–28px |
| Card title              | 22–26px | 20–24px |
| Introductory paragraph  | 19–22px | 17–19px |
| General body text       | 17–18px | 16–17px |
| Long-form articles      | 18–20px | 17–19px |
| Navigation              | 15–16px | 15–16px |
| Buttons                 | 15–16px | 15–16px |
| Metadata and captions   | 14–15px | 14–15px |
| Technical labels        | 13–14px | 13–14px |
| Code blocks             | 15–16px | 14–15px |

Treat these as design guidelines rather than mandatory values.

Preserve existing sizes where they perform better. Account for differences in x-height, perceived size, font weight, and character width between families.

Use centralized design tokens, rem units, and accessible fluid typography with clamp().

## 4. Refine typographic details

Carefully evaluate and optimize:

- Font size and perceived visual weight
- Font weight consistency
- Letter spacing and kerning
- Optical sizing
- Word spacing
- Line height
- Paragraph spacing
- Line length
- Text wrapping
- Baseline alignment
- Heading-to-content spacing
- Icon-to-text alignment
- Text contrast
- Vertical rhythm

Recommended line-height ranges:

- Display headings: 1.00–1.12
- Section headings: 1.10–1.25
- Card titles: 1.20–1.35
- Body text: 1.50–1.65
- Long-form articles: 1.60–1.75
- Code blocks: 1.50–1.65

Avoid excessively tight letter spacing, particularly on large headings.

Use normal tracking for body text unless a specific improvement is demonstrated.

Apply text-wrap: balance and text-wrap: pretty selectively where supported and beneficial.

Prevent awkward wrapping, isolated words, clipped characters, and unnecessarily fragmented headings.

## 5. Optimize long-form reading

Give particular attention to engineering writeups, technical documentation, and project case studies.

Create a comfortable reading experience that minimizes unnecessary visual effort.

- Target approximately 60–75 characters per line on desktop.
- Optimize Source Sans 3 for sustained reading.
- Maintain generous paragraph spacing.
- Establish clear distinctions between headings and paragraphs.
- Make technical terminology and inline code easy to distinguish.
- Ensure lists, blockquotes, tables, and code snippets remain readable.
- Prevent excessive bolding and visual interruptions.
- Allow diagrams and code blocks to use additional width where appropriate.

Evaluate actual rendered character counts instead of assuming that CSS ch units provide an exact measurement.

## 6. Optimize visual hierarchy and whitespace

Review the relationship between typography and surrounding elements.

Ensure visitors can quickly identify:

1. What the page is about.
2. The most important information.
3. Supporting explanations.
4. Available actions.
5. Secondary information.

Maintain consistent spacing between related elements.

Reduce unnecessarily large gaps and relieve cramped sections.

Ensure headings feel connected to their associated content.

Preserve intentional whitespace and the existing editorial composition.

Avoid making the website feel oversized, dense, repetitive, or overwhelming.

## 7. Audit every page and component

Inspect every route and shared component, including:

- Homepage and hero
- Desktop and mobile navigation
- Featured projects
- Complete project archive
- Every individual project case study
- AI workflow
- Documentation explorer
- Writing index
- Every individual engineering article
- Interactive labs
- About page
- Resume pages
- Contact page
- How this site is built
- Footer
- Buttons, links, badges, tags, and filters
- Forms and validation messages
- Tables and interactive controls
- Tooltips, dialogs, and dropdowns
- Loading, empty, and error states
- 404 page

Discover and evaluate any additional routes not listed above.

Pay particular attention to repeated components that currently use inconsistent typography.

## 8. Responsive design

Test the website at the following viewport widths:

320px, 360px, 375px, 390px, 430px, 768px,
1024px, 1280px, 1366px, 1440px, 1536px,
1920px, and 2560px.

Also test intermediate widths where layouts transition.

Ensure:

- Typography scales smoothly.
- Headings wrap naturally.
- Text remains comfortable on large monitors.
- Mobile interfaces remain spacious and readable.
- Buttons accommodate their labels.
- Cards maintain consistent visual hierarchy.
- Navigation remains usable.
- The footer adapts naturally.
- No unintended horizontal scrolling occurs.
- No text overlaps, truncates, or becomes inaccessible.

Avoid shrinking text simply to force content into a layout.

## 9. Accessibility

Target WCAG 2.2 Level AA.

Verify:

- Minimum 4.5:1 contrast for normal text.
- Minimum 3:1 contrast for qualifying large text.
- Semantic heading structure.
- Browser text resizing to 200%.
- Reflow at 320 CSS pixels.
- Usability at 400% browser zoom.
- Support for user-defined text spacing.
- Keyboard navigation and visible focus indicators.
- Accessible link differentiation.
- Reduced-motion preferences.
- Readability across all existing colour themes.

Test for content loss when users override text spacing with:

- Line height of 1.5 times the font size.
- Paragraph spacing of 2 times the font size.
- Letter spacing of 0.12em.
- Word spacing of 0.16em.

Combine automated accessibility testing with manual visual inspection.

Do not claim WCAG compliance solely from automated scores.

## 10. Performance and implementation quality

Preserve and optimize the existing self-hosted variable font implementation.

- Use compressed WOFF2 files.
- Load only required font weights and character sets.
- Avoid duplicate font downloads.
- Prevent unnecessary font preloading.
- Load Source Sans 3 only where required.
- Maintain appropriate font-display behaviour.
- Optimize fallback font metrics where beneficial.
- Minimize cumulative layout shift.
- Preserve existing Core Web Vitals performance.

Reuse existing design tokens wherever practical.

Avoid introducing unnecessary dependencies, duplicated CSS, excessive overrides, and hardcoded component-specific styling.

Ensure typography remains maintainable and scalable.

## 11. Visual quality assurance

After implementation, perform at least two visual review passes.

First pass:
Evaluate consistency, readability, accessibility, responsiveness, and technical correctness.

Second pass:
Evaluate professional appearance, visual balance, alignment, spacing, hierarchy, and subtle inconsistencies.

Use browser automation and screenshot comparisons where available.

Compare the original and revised designs at identical viewport dimensions.

Revert changes that introduce regressions or provide no meaningful benefit.

Run all available build, lint, type-checking, accessibility, and regression tests.

## 12. Strict design constraints

Preserve:

- Existing branding and personality
- Existing colour palette
- Existing illustrations and photographs
- Existing content and wording
- Existing page structure
- Existing functionality
- Existing animations and interactions
- Existing editorial aesthetic

Do not introduce unnecessary cards, gradients, shadows, decorative elements, or additional font families.

Do not redesign unrelated components.

Do not sacrifice readability to achieve a particular aesthetic.

## 13. Final deliverables

Complete the implementation directly in the repository.

Provide a concise final report containing:

1. Issues identified.
2. Changes implemented.
3. Before-and-after typography values.
4. Files modified.
5. Pages and viewport sizes tested.
6. Accessibility improvements.
7. Performance impact.
8. Before-and-after screenshots where available.
9. Remaining issues or limitations.
10. Tests completed successfully.

Clearly distinguish verified results from untested assumptions.

## Final quality standard

The finished portfolio should feel intentional, mature, cohesive, sophisticated, and exceptionally easy to read.

Aim for the typography quality, visual discipline, and attention to detail associated with premium editorial websites and professionally designed developer tools.

Every adjustment should improve the visitor's experience.

Prioritize in this order:

1. Readability
2. Accessibility
3. Visual hierarchy
4. Consistency
5. Professional appearance
6. Responsiveness
7. Performance
8. Maintainability

Take the time necessary to inspect, implement, test, and refine every relevant page.

Do not stop after producing an audit or implementation plan. Complete the improvements and verify the results.
