import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

const hydrated = (page: Page) =>
  page.waitForFunction(() =>
    Object.keys(document.getElementById('root') ?? {}).some((key) => key.startsWith('__reactContainer')),
  )

test('the AI Workflow page is reachable from the desktop nav, mobile tab bar, phone menu and palette', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await hydrated(page)
  const nav = page.getByRole('navigation', { name: 'Main navigation' })
  const engineering = nav.getByRole('button', { name: 'Engineering' })
  await expect(engineering).toHaveAttribute('aria-expanded', 'false')
  await engineering.click()
  await expect(engineering).toHaveAttribute('aria-expanded', 'true')
  await expect(nav.getByRole('link', { name: 'AI workflow' })).toHaveAttribute('href', '/ai-workflow')
  await nav.getByRole('link', { name: 'AI workflow' }).click()
  await expect(page).toHaveURL(/\/ai-workflow$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('How I Build with AI')
  // Navigating closes the disclosure; reopening it shows the current page on its link.
  await expect(engineering).toHaveAttribute('aria-expanded', 'false')
  await engineering.click()
  await expect(nav.getByRole('link', { name: 'AI workflow' })).toHaveAttribute('aria-current', 'page')
  await page.keyboard.press('Escape')

  // Reloading the URL serves the prerendered page, then hydrates it.
  await page.reload()
  await hydrated(page)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('How I Build with AI')

  await page.setViewportSize({ width: 390, height: 844 })
  const tabs = page.getByRole('navigation', { name: 'Pages' })
  await expect(tabs.getByRole('link', { name: 'AI' })).toHaveAttribute('href', '/ai-workflow')
  await tabs.getByRole('link', { name: 'AI' }).click()
  await expect(page).toHaveURL(/\/ai-workflow$/)
  await expect(tabs.getByRole('link', { name: 'AI' })).toHaveAttribute('aria-current', 'page')
  await page.getByRole('button', { name: 'Open menu' }).click()
  const menu = page.getByRole('navigation', { name: 'Mobile navigation' })
  await expect(menu.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/contact')
  await page.keyboard.press('Escape')

  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await hydrated(page)
  await page.waitForLoadState('networkidle')
  await page.keyboard.press('Control+k')
  await page.getByRole('combobox', { name: 'Search projects, writing and pages' }).fill('AI workflow')
  await page.getByRole('option', { name: 'AI workflow' }).click()
  await expect(page).toHaveURL(/\/ai-workflow$/)
})

test('the AI Workflow page opens with the short introduction and five sections', async ({ page }) => {
  await page.goto('/ai-workflow')
  await expect(page.locator('#ai-workflow-title + p')).toHaveText(
    'I use AI as an assistant for code, tests and docs, and I still own what ships. Here is the workflow I follow, three times it went wrong on Traceback, and what I checked and changed.',
  )
  const tabs = page.getByRole('navigation', { name: 'AI workflow sections' }).getByRole('link')
  await expect(tabs).toHaveText([
    'The workflow',
    'Correction cases',
    'Verification',
    'Project examples',
    'Technical documentation',
  ])
  // The workflow overview leads, before the correction cases and the rest.
  const sections = await page.locator('main section[id]').evaluateAll((items) => items.map((item) => item.id))
  expect(sections.slice(0, 5)).toEqual(['overview', 'corrections', 'verification', 'projects', 'explorer'])
  await expect(page.locator('#corrections details')).toHaveCount(3)
  await expect(page.locator('#projects [data-slot="card"]')).toHaveCount(2)
  await expect(page.locator('#explorer details').first()).not.toHaveAttribute('open', '')
})

test('the AI Workflow page is prerendered with metadata, structured data, and a sitemap entry', async ({ request }) => {
  const html = await (await request.get('/ai-workflow')).text()
  expect(html).toMatch(/<h1[^>]*id="ai-workflow-title"[^>]*>How I Build with AI<\/h1>/)
  expect(html).toContain('<title>How I build with AI | Shervin Babaei</title>')
  expect(html).toContain('<link rel="canonical" href="https://shervin-babaei.me/ai-workflow"')
  expect(html).toContain('application/ld+json')
  expect(html).toContain('BreadcrumbList')
  expect(html).toContain('How I use AI as an engineering tool')
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('<loc>https://shervin-babaei.me/ai-workflow</loc>')
})

test('the workflow stages switch, and every stage keeps its panel in the DOM', async ({ page }) => {
  await page.goto('/ai-workflow')
  await hydrated(page)
  const workflow = page.locator('#workflow')
  await workflow.locator('summary').first().click()
  const stages = workflow.locator('button[aria-pressed]')
  expect(await stages.count()).toBe(9)
  await expect(stages.first()).toHaveAttribute('aria-pressed', 'true')
  const panels = workflow.locator('section[aria-label$="delegate and verify"]')
  expect(await panels.count()).toBe(9)
  await expect(panels.first()).toBeVisible()
  await stages.nth(3).click()
  await expect(stages.nth(3)).toHaveAttribute('aria-pressed', 'true')
  await expect(stages.first()).toHaveAttribute('aria-pressed', 'false')
  await expect(panels.nth(3)).toBeVisible()
  await expect(panels.first()).toBeHidden()
})

test('the repository explorer reads reviewed excerpts, switches files, and copies the original', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/ai-workflow')
  await hydrated(page)
  const explorer = page.locator('#documentation-explorer')
  await explorer.locator('summary').first().click()
  const projects = explorer.getByRole('group', { name: 'Project' })
  expect(await projects.getByRole('button').count()).toBeGreaterThan(1)
  const files = explorer.getByRole('navigation', { name: /repository files$/ })
  const fileButtons = files.getByRole('button')
  expect(await fileButtons.count()).toBeGreaterThan(1)
  await fileButtons.nth(1).click()
  await expect(fileButtons.nth(1)).toHaveAttribute('aria-current', 'true')
  const visibleArticle = explorer.locator('article:visible')
  await expect(visibleArticle).toHaveCount(1)
  const excerpt = visibleArticle.locator('pre[tabindex="0"]')
  await expect(excerpt).toBeVisible()
  const text = (await excerpt.innerText()).trim()
  expect(text.length).toBeGreaterThan(20)

  const copy = visibleArticle.getByRole('button', { name: /Copy excerpt from/ })
  await copy.click()
  await expect(copy).toHaveText('Copied')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(text.slice(0, 20))

  // A second project resets the file selection to that project's first file.
  await projects.getByRole('button').nth(1).click()
  await expect(projects.getByRole('button').nth(1)).toHaveAttribute('aria-pressed', 'true')
  const nextFiles = explorer.getByRole('navigation', { name: /repository files$/ })
  await expect(nextFiles.getByRole('button').first()).toHaveAttribute('aria-current', 'true')
})

test('when the clipboard is blocked, excerpt and skill copy explain what to do', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: () => Promise.reject(new Error('blocked')) },
    })
  })
  await page.goto('/ai-workflow')
  await hydrated(page)
  await page.waitForLoadState('networkidle')
  const explorer = page.locator('#explorer')
  await explorer.locator('summary').first().click()
  await explorer
    .locator('article:visible')
    .getByRole('button', { name: /Copy excerpt from/ })
    .click()
  await expect(page.getByText('Could not copy excerpt')).toBeVisible()

  const section = page.locator('#skills-and-agents')
  await section.locator('summary').first().click()
  await section
    .getByRole('button', { name: /Copy .* skill definition/ })
    .first()
    .click()
  await expect(page.getByText('Could not copy skill file')).toBeVisible()
})

test('skills expand and copy, and the agent filter hides optional agents', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/ai-workflow')
  await hydrated(page)
  const section = page.locator('#skills-and-agents')
  await section.locator('summary').first().click()
  const skill = section.getByRole('button', { name: 'Inspect original skill file' }).first()
  await skill.click()
  await expect(section.getByRole('button', { name: 'Hide original skill file' }).first()).toBeVisible()
  const definition = section.locator('pre[aria-label^="Original"]')
  await expect(definition.first()).toBeVisible()
  const copy = section.getByRole('button', { name: /Copy .* skill definition/ }).first()
  await copy.click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain('---')

  await expect(section.locator('details').first()).toBeVisible()
  const agents = section.locator('details summary').filter({ hasText: /Details \+|Close/ })
  expect(await agents.count()).toBe(8)
  await section.getByRole('button', { name: 'Show core agents only' }).click()
  expect(
    await section
      .locator('details summary')
      .filter({ hasText: /Details \+|Close/ })
      .count(),
  ).toBe(5)
})

test('on a phone the AI Workflow section nav stays under the header and glides to the section being read', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/ai-workflow')
  await hydrated(page)
  await page.waitForLoadState('networkidle')
  const nav = page.getByRole('navigation', { name: 'AI workflow sections' })
  const list = nav.locator('ul')
  const target = page.locator('#explorer')
  await target.evaluate((element) =>
    window.scrollBy(0, element.getBoundingClientRect().top - window.innerHeight * 0.33),
  )
  const current = nav.locator('[aria-current="location"]')
  await expect(current).toHaveText('Technical documentation')
  // The row scrolls sideways on its own to bring the current chip into view.
  await expect.poll(() => list.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0)
  await expect
    .poll(async () => {
      const chip = (await current.boundingBox())!
      const row = (await list.boundingBox())!
      return chip.x >= row.x - 1 && chip.x + chip.width <= row.x + row.width + 1
    })
    .toBe(true)
  // The nav stays pinned below the header while the page moves.
  const navTop = await nav.evaluate((element) => element.getBoundingClientRect().top)
  expect(navTop).toBeGreaterThanOrEqual(63)
  expect(navTop).toBeLessThanOrEqual(65)
})

test('the AI Workflow page passes axe in light and dark themes on desktop and phone', async ({ browser }) => {
  for (const scheme of ['light', 'dark'] as const) {
    for (const viewport of [
      { width: 1440, height: 900 },
      { width: 390, height: 844 },
    ]) {
      const context = await browser.newContext({ colorScheme: scheme, viewport })
      await context.addInitScript((value) => localStorage.setItem('color-scheme', value), scheme)
      const page = await context.newPage()
      await page.goto('/ai-workflow')
      await page.waitForLoadState('networkidle')
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()
      expect(
        results.violations.map((violation) => `${violation.id} (${violation.nodes.length})`),
        `${scheme} at ${viewport.width}px`,
      ).toEqual([])
      await context.close()
    }
  }
})
