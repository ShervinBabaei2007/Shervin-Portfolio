import { readFileSync } from 'node:fs'
import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import {
  availabilityLine,
  footerAvailabilityLine,
  heroAvailabilityLine,
  heroAvailabilityShortLine,
  resumeAvailabilityLine,
  site,
} from '../src/data/site'
import { resumeVariants } from '../src/data/resume'
import { notes } from '../src/data/notes'
import {
  earlierProjects,
  featuredProject,
  flagshipProjects,
  listedProjects,
  moreProjects,
  projects,
} from '../src/data/projects'
import { caseStudySections } from '../src/lib/caseStudySections'

/** The slug of the project `step` places after (or before, when negative) another in the case-study order. */
const neighbour = (slug: string, step: number) =>
  projects[projects.findIndex((project) => project.slug === slug) + step].slug

/** Starts recording console errors and uncaught page errors; returns the list it fills. */
const collectErrors = (page: Page) => {
  const errors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(error.message))
  return errors
}

/** The app's script starts just after the first paint, so wait for React to take over the prerendered page before clicking. */
const hydrated = (page: Page) =>
  page.waitForFunction(() =>
    Object.keys(document.getElementById('root') ?? {}).some((key) => key.startsWith('__reactContainer')),
  )

test('every case study links to its code and says what I would fix next, as the hero promises', () => {
  for (const project of projects) {
    expect(project.github ?? project.teamRepo, project.slug).toBeTruthy()
    expect(project.next, project.slug).toBeTruthy()
  }
})

test('hero states the role, location and availability, then leads to the work beside the harbour desk', async ({
  page,
}) => {
  await page.goto('/')
  // The name is the H1, the first and largest thing on the page; the role and location sit under it.
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Shervin Babaei.')
  await expect(page.getByRole('heading', { level: 1, name: 'Shervin Babaei' })).toBeVisible()
  const role = page.locator('#hero-title + div > p').first()
  await expect(role).toContainText('Full-stack developer')
  await expect(role).toContainText('Vancouver')
  const home = page.locator('#home')
  await expect(home).toContainText('Seeking full-time new-grad roles · Graduating May 2027 · Open to relocations')
  await expect(home).not.toContainText(/co-op|internship/i)
  await expect(home.getByRole('link', { name: /View selected work/ })).toHaveAttribute('href', '#work')
  await expect(home).not.toContainText('shervinb22')
  // Beside the one button: the resume and both profiles as quiet links, so none of them waits for the footer.
  await expect(home.getByRole('link', { name: 'Resume (PDF)', exact: true })).toHaveAttribute(
    'download',
    site.resume.filename,
  )
  await expect(home.getByRole('link', { name: /^GitHub/ })).toHaveAttribute('href', site.github)
  await expect(home.getByRole('link', { name: /^LinkedIn/ })).toHaveAttribute('href', site.linkedin)
  // The header's Resume link is visible at every width, including small screens.
  await page.setViewportSize({ width: 800, height: 900 })
  await expect(page.getByRole('banner').getByRole('link', { name: 'Download resume (PDF)' })).toBeVisible()
  await page.setViewportSize({ width: 1280, height: 800 })
  await expect(page.getByRole('banner').getByRole('link', { name: 'Download resume (PDF)' })).toBeVisible()
  // The harbour desk replaces the dark achievements panel, filling its column at 8:5 from the local web component.
  await expect(home).not.toContainText('A few things I’ve built')
  const desk = home.locator('harbour-desk')
  await expect(desk).toBeVisible()
  await expect(desk).toHaveAttribute('still')
  await expect.poll(() => desk.evaluate((element) => Boolean(element.shadowRoot?.querySelector('canvas')))).toBe(true)
  const deskBox = (await desk.boundingBox())!
  expect(deskBox.width / deskBox.height).toBeCloseTo(8 / 5, 2)
  const canvas = desk.locator('canvas')
  await expect(canvas).toHaveAttribute('tabindex', '0')
  await expect(canvas).toHaveAccessibleName(/Vancouver harbour/)
  // Tapping the sun changes the scene to night, proving the local script is wired up.
  const day = await canvas.evaluate((element) => (element as HTMLCanvasElement).toDataURL())
  const canvasBox = (await canvas.boundingBox())!
  await page.mouse.click(canvasBox.x + (canvasBox.width * 213) / 320, canvasBox.y + (canvasBox.height * 55) / 200)
  await expect.poll(() => canvas.evaluate((element) => (element as HTMLCanvasElement).toDataURL())).not.toBe(day)
  // The hero fills the first screen, so selected work starts on the next one and appears after the call to action.
  const viewport = page.viewportSize()!
  const heroBox = (await home.boundingBox())!
  expect(heroBox.height).toBeGreaterThanOrEqual(viewport.height - 64 - 1)
  expect(heroBox.y + heroBox.height).toBeGreaterThanOrEqual(viewport.height - 1)
  const work = (await page.locator('#work').boundingBox())!
  expect(work.y).toBeGreaterThanOrEqual(viewport.height - 1)
})

test('the homepage work call to action moves focus to the Selected work heading and the next Tab reaches its first link', async ({
  page,
}) => {
  await page.goto('/')
  const cta = page.getByRole('link', { name: /View selected work/ })
  await cta.focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('#work-title')).toBeFocused()
  await expect(page.locator('#work')).toBeInViewport()
  await page.keyboard.press('Tab')
  await expect(page.locator('#work').getByRole('link').first()).toBeFocused()
  // Back and Forward keep the history entry and the hash works when loaded directly.
  await page.goBack()
  await expect(page).not.toHaveURL(/#work$/)
  await page.goto('/#work')
  await expect(page.locator('#work-title')).toBeFocused()
})

test('on a phone the hero leads with availability, stacks its actions, and keeps the resume reachable', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const home = page.locator('#home')
  await expect(home.getByText('full-time new-grad · Graduating May 2027')).toBeVisible()
  await expect(home.getByText(/Seeking full-time new-grad roles · Graduating May 2027/)).toBeHidden()
  const work = await home.getByRole('link', { name: /View selected work/ }).boundingBox()
  const resume = await home.getByRole('link', { name: 'Resume (PDF)', exact: true }).boundingBox()
  expect(resume!.y).toBeGreaterThan(work!.y + work!.height - 1)
  // The header keeps the resume beside the menu button on small screens.
  await expect(page.getByRole('banner').getByRole('link', { name: 'Download resume (PDF)' })).toBeVisible()
  const github = (await home.getByRole('link', { name: /^GitHub/ }).boundingBox())!
  const linkedin = (await home.getByRole('link', { name: /^LinkedIn/ }).boundingBox())!
  expect(Math.abs(github.y - linkedin.y)).toBeLessThan(2)
})

test('I toggles inspect mode on and off, and Esc leaves it', async ({ page }) => {
  await page.goto('/')
  await hydrated(page)
  const inspecting = page.getByRole('status').filter({ hasText: 'Inspect mode' })
  // The shortcut is attached in an effect just after hydration, so retry the first press until it lands.
  await expect(async () => {
    if (!(await inspecting.count())) await page.keyboard.press('i')
    await expect(inspecting).toBeVisible({ timeout: 1000 })
  }).toPass()
  await page.locator('#hero-title').hover()
  await page.keyboard.press('i')
  await expect(inspecting).toHaveCount(0)
  // Typing in a field never toggles it.
  await page.keyboard.press('Control+k')
  await page.keyboard.type('i')
  await page.keyboard.press('Escape')
  await expect(inspecting).toHaveCount(0)
  await page.keyboard.press('i')
  await expect(inspecting).toBeVisible()
  await page.locator('#hero-title').hover()
  await page.keyboard.press('Escape')
  await expect(inspecting).toHaveCount(0)
  await page.keyboard.press('i')
  await page.getByRole('button', { name: 'Exit · Esc' }).click()
  await expect(inspecting).toHaveCount(0)

  await page.goto('/how-its-built')
  await expect(page.locator('main')).toContainText('to see how each part of it is built')
})

test('pages are prerendered with content, metadata, and a PNG share image', async ({ request }) => {
  const html = await (await request.get('/work/skillmatch')).text()
  expect(html).toMatch(/<h1[^>]*id="case-study-title"[^>]*>SkillMatch<\/h1>/)
  expect(html).toContain('<title>SkillMatch case study | Shervin Babaei</title>')
  expect(html).toMatch(/<link rel="canonical" href="https:\/\/[^"]+\/work\/skillmatch"/)
  expect(html).toMatch(/<meta property="og:image" content="https:\/\/[^"]+\/og\/skillmatch\.png"/)
  expect(html).toContain('application/ld+json')
  const image = await request.get('/og/skillmatch.png')
  expect(image.headers()['content-type']).toBe('image/png')
})

test('prerendered pages hydrate without errors', async ({ page }) => {
  // The live GitHub request is outside this site's control (and rate-limited per IP),
  // so answer it locally to keep this test about the site's own code.
  await page.route('https://api.github.com/**', (route) => route.fulfill({ json: [] }))
  const errors = collectErrors(page)
  for (const path of [
    '/',
    '/work/thinkboard',
    '/resume',
    '/how-its-built',
    '/writeups',
    '/ai-workflow',
    '/lab',
    '/writeups/sliding-window-rate-limiting',
  ]) {
    await page.goto(path)
    await page.waitForLoadState('networkidle')
  }
  expect(errors).toEqual([])
})

test('home features the top projects, and links to every project', async ({ page }) => {
  await page.goto('/')
  expect(flagshipProjects.map((project) => project.slug)).toEqual([
    'traceback',
    'tu-do',
    'signaldesk',
    'network-growth-assistant',
    'skillmatch',
  ])
  expect(featuredProject.slug).toBe('traceback')
  // Only the three featured projects appear on the home page.
  await expect(page.locator('#work h3')).toHaveText(['Traceback', 'Tu-Do', 'SignalDesk'])
  await expect(page.getByRole('link', { name: 'View walkthrough for Tu-Do' })).toHaveAttribute(
    'href',
    '/work/tu-do#walkthrough',
  )
  await expect(page.getByRole('link', { name: /^Sign-up required \(Tu-Do live app\)/ })).toBeVisible()
  await expect(page.locator('#work').getByText('My part:')).toHaveCount(3)
  for (const project of flagshipProjects.slice(0, 3))
    await expect(page.getByRole('link', { name: `${project.name} case study` })).toHaveAttribute(
      'href',
      `/work/${project.slug}`,
    )
  await expect(page.locator('#work').getByRole('link', { name: /source code on GitHub/ })).toHaveCount(1)
  // The home page shows two articles and no lab embed. The About preview does not repeat the Discord story.
  await expect(page.locator('#writeups li')).toHaveCount(2)
  await expect(page.locator('#lab')).toHaveCount(0)
  await expect(page.locator('#about')).not.toContainText('Discord bot')
  await expect(page.locator('#about')).toContainText('honest progress updates and code a teammate can pick up')
  // Each card shows its main tools and opens the live app and the code in one click.
  const first = page.locator('#work').getByRole('list', { name: `${flagshipProjects[0].name} main tools` })
  await expect(first.getByRole('listitem')).toHaveCount(Math.min(4, flagshipProjects[0].mainStack.length))
  await expect(
    page.getByRole('link', {
      name: new RegExp(`^Explore sample errors \\(${flagshipProjects[0].name} live app`),
    }),
  ).toHaveAttribute('href', flagshipProjects[0].live!)
  await expect(page.getByRole('link', { name: `${featuredProject.name} source code on GitHub` })).toBeVisible()
  // The projects that are not featured are one click away on the Projects page.
  await page.getByRole('link', { name: `All ${projects.length} projects` }).click()
  await expect(page).toHaveURL(/\/projects$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Projects')
  await expect(page.locator('[data-project-card]')).toHaveCount(projects.length)
  for (const project of moreProjects)
    await expect(page.locator(`a[href="/work/${project.slug}"]`).first()).toBeVisible()
})

test('the home About band shows 03 About, the summary, and three actions on one row', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  const about = page.locator('#about')
  await expect(about).toContainText('03')
  await expect(about.getByRole('heading', { level: 2, name: 'About' })).toBeVisible()
  await expect(about).toContainText('When something works, I still want to know why.')
  await expect(about).toContainText('I’m Shervin, a full-stack developer based in Vancouver.')
  const headingStyles = await page.evaluate(() =>
    ['work-title', 'writeups-title', 'about-title'].map((id) => {
      const style = window.getComputedStyle(document.getElementById(id)!)
      return { fontFamily: style.fontFamily, fontSize: style.fontSize }
    }),
  )
  expect(headingStyles[0]).toEqual(headingStyles[1])
  expect(headingStyles[2]).toEqual(headingStyles[1])
  await expect(about).not.toContainText('résumé')
  const actions = [
    about.getByRole('link', { name: 'More about me' }),
    about.getByRole('link', { name: 'Read my resume' }),
    about.getByRole('link', { name: 'How this site is built' }),
  ]
  const boxes = await Promise.all(actions.map((action) => action.boundingBox()))
  for (const box of boxes) expect(box).not.toBeNull()
  expect(Math.abs(boxes[0]!.y - boxes[1]!.y)).toBeLessThan(4)
  expect(Math.abs(boxes[1]!.y - boxes[2]!.y)).toBeLessThan(4)
  await expect(actions[0]).toHaveAttribute('href', '/about')
  await expect(actions[1]).toHaveAttribute('href', '/resume')
  await expect(actions[2]).toHaveAttribute('href', '/how-its-built')
})

test('the home writing band pairs the SkillMatch race-condition article with the rate-limiter lab', async ({
  page,
}) => {
  await page.goto('/')
  // The AI workflow stays reachable under Engineering; its band no longer takes home page space.
  await expect(page.locator('#ai-workflow-intro')).toHaveCount(0)
  await expect(
    page.getByRole('navigation', { name: 'Main navigation' }).getByRole('button', { name: 'Engineering' }),
  ).toBeVisible()
  const cards = page.locator('#writeups li')
  await expect(cards).toHaveCount(2)
  await expect(cards.nth(0).getByRole('link')).toHaveAttribute('href', '/writeups/skillmatch-attend-race-condition')
  const lab = cards.nth(1).getByRole('link')
  await expect(lab).toHaveAttribute('href', '/lab')
  await expect(lab).toContainText('Rate-limiter lab')
  await expect(lab).toContainText('Visitor B getting 429')
})

test('on a phone the About page leads with the photo and keeps the long lists short', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/about')
  await hydrated(page)
  const hero = page.locator('section[aria-labelledby="about-page-title"]')
  const photo = (await hero.locator('figure img').first().boundingBox())!
  const title = (await page.getByRole('heading', { level: 1 }).boundingBox())!
  expect(photo.y + photo.height).toBeLessThan(title.y)
  await expect(hero.getByRole('link', { name: 'Resume' })).toHaveAttribute('href', '/resume')
  await expect(hero.getByRole('link', { name: /GitHub/ })).toHaveAttribute('href', site.github)
  // Three pull requests show first; the button brings in the rest.
  const pulls = page.locator('#pull-requests [data-contribution]')
  await expect(pulls.nth(2)).toBeVisible()
  await expect(pulls.nth(3)).toBeHidden()
  await page.getByRole('button', { name: 'Show all 6 pull requests' }).click()
  await expect(pulls.nth(5)).toBeVisible()
  // The toolkit wraps to the phone's width instead of scrolling sideways.
  const tools = page.locator('#tools')
  await expect(tools.getByText('FastAPI', { exact: true }).first()).toBeVisible()
  const toolsBox = (await tools.boundingBox())!
  expect(toolsBox.x + toolsBox.width).toBeLessThanOrEqual(390)
  // The quick answers are a numbered list, all closed at first, each ending in one button to the evidence.
  const available = page.getByRole('button', { name: 'Are you available, and where?' })
  await expect(available).toHaveAttribute('aria-expanded', 'false')
  await available.click()
  await expect(page.locator('#quick-answers').getByRole('link', { name: 'Read my resume' })).toBeVisible()
  await page.getByRole('button', { name: 'How do you use AI in your work?' }).click()
  await expect(page.locator('#quick-answers').getByRole('link', { name: 'See how I build with AI' })).toHaveAttribute(
    'href',
    '/ai-workflow',
  )
  await expect(page.locator('#quick-answers').getByRole('link', { name: /How this site is built/ })).toHaveAttribute(
    'href',
    '/how-its-built',
  )
})

test('the About page tells the story, lists the tools, and answers employer questions', async ({ page }) => {
  await page.goto('/')
  await hydrated(page)
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'About' }).click()
  await expect(page).toHaveURL(/\/about$/)
  await expect(page).toHaveTitle(/^About \|/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('When something works, I still want to know why.')
  // The header ends with the resume and GitHub; the photo sits beside the text.
  const hero = page.locator('section[aria-labelledby="about-page-title"]')
  await expect(hero.getByRole('link')).toHaveText(['Resume', /GitHub/])
  // Quick answers lead so a hiring manager gets the short answers first, then the proof, tools and principles; raw
  // commit activity is a link to GitHub.
  await expect(page.locator('main').getByRole('heading', { level: 2 })).toHaveText([
    'Quick answers',
    'Selected achievements',
    'Selected contributions',
    'Technical toolkit',
    'How I think',
  ])
  await expect(page.locator('[data-github]')).toHaveCount(0)
  await expect(page.locator('#pull-requests').getByRole('link', { name: /View GitHub/ })).toHaveAttribute(
    'href',
    site.github,
  )
  // Achievements rather than activity counts, each opening the work behind it.
  const achievements = page.locator('#engineering li')
  await expect(achievements).toHaveCount(4)
  await expect(achievements.first().getByRole('link')).toHaveAttribute('href', '/work/tu-do')
  await expect(achievements.nth(2).getByRole('link')).toHaveAttribute('target', '_blank')
  const principles = page.locator('#how-i-think h3')
  await expect(principles).toHaveText([
    'Understand before abstracting.',
    'Correctness beyond the happy path.',
    'Build for the next developer.',
  ])
  await expect(page.locator('#how-i-think').getByRole('link', { name: 'SkillMatch' })).toHaveAttribute(
    'href',
    '/writeups/skillmatch-attend-race-condition',
  )
  // The home page tells the Discord bot story, so the About page does not repeat it.
  await expect(page.getByText(/Discord bot once went silent/)).toHaveCount(0)
  // Three pull requests lead, starting with the open-source one; the button brings in the rest.
  const pulls = page.locator('#pull-requests [data-contribution]')
  await expect(pulls).toHaveCount(6)
  await expect(pulls.first()).toContainText('Crawlee #4163')
  await expect(pulls.first()).toContainText('Clarified when a crawler stops')
  await expect(pulls.first().getByRole('link')).toHaveAttribute('href', 'https://github.com/apify/crawlee/pull/4163')
  await expect(pulls.nth(3)).toBeHidden()
  // Four priority rows lead; the rest of the tool list sits behind a disclosure.
  const tools = page.locator('#tools')
  await expect(tools.locator('#toolkit-core dt')).toHaveText(['Frontend', 'Backend', 'Databases', 'Testing & delivery'])
  await expect(tools.locator('#toolkit-core dd').first()).toHaveText('React')
  const showMoreTools = tools.getByRole('button', { name: 'Show additional technologies' })
  await expect(showMoreTools).toHaveAttribute('aria-expanded', 'false')
  await expect(tools.locator('#toolkit-additional')).toBeHidden()
  await expect(tools.getByText('Claude Code', { exact: true })).toBeHidden()
  await showMoreTools.click()
  await expect(tools.locator('#toolkit-additional')).toBeVisible()
  await expect(tools.getByText('Claude Code', { exact: true })).toBeVisible()
  await expect(tools.locator('#toolkit-additional dt')).toHaveText([
    'Languages',
    'UI & design',
    'APIs & data',
    'Testing & infrastructure',
    'AI & retrieval',
  ])
  await expect(tools.getByRole('button', { name: 'Hide additional technologies' })).toHaveAttribute(
    'aria-expanded',
    'true',
  )
  await expect(tools.locator('#toolkit-core')).not.toContainText('Claude Code')
  await expect(page.locator('#connect')).toHaveCount(0)
  await hydrated(page)
  // One portrait, and the one in the red polo is not on the page.
  const heroPhoto = hero.locator('figure img')
  await expect(heroPhoto).toHaveCount(1)
  await expect(heroPhoto).toBeVisible()
  await expect(page.locator('img[alt*="red polo"]')).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Next photo' })).toHaveCount(0)
  // Eight questions, none open until asked, and opening one closes the other.
  const questions = page.locator('#quick-answers').getByRole('button', { expanded: false })
  await expect(questions).toHaveCount(8)
  const first = page.getByRole('button', { name: 'Are you available, and where?' })
  await expect(first).toHaveAttribute('aria-expanded', 'false')
  await first.click()
  await expect(first).toHaveAttribute('aria-expanded', 'true')
  await page.getByRole('button', { name: 'How do you think about security?' }).click()
  await expect(page.getByRole('link', { name: 'Read how the link check works' })).toHaveAttribute(
    'href',
    '/writeups/fetching-links-you-dont-trust',
  )
  await expect(first).toHaveAttribute('aria-expanded', 'false')
})

test('on a touch phone the desktop-only features are gone and long pages start with their text', async ({
  browser,
}) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
  const page = await context.newPage()
  await page.goto('/')
  await hydrated(page)
  // Inspect mode reads what is under a mouse pointer, so a touch screen doesn't get the shortcut.
  await page.keyboard.press('i')
  await expect(page.getByRole('status').filter({ hasText: 'Inspect mode' })).toHaveCount(0)
  // The custom cursor is for a mouse only, so the phone never loads it.
  await page.waitForTimeout(1600)
  await expect(page.locator('[data-custom-cursor]')).toHaveCount(0)

  await page.goto('/writeups/fetching-links-you-dont-trust')
  await hydrated(page)
  const toc = page.getByRole('navigation', { name: 'On this page' })
  await expect(toc.getByRole('link').first()).toBeVisible()
  await expect(page.getByRole('region', { name: 'About this writeup' })).toBeHidden()
  await toc.getByRole('link').nth(1).tap()
  await expect(page).toHaveURL(/#.+/)
  await context.close()
})

test('home lists two writeups and links to all of them', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#writeups li')).toHaveCount(2)
  const writing = page.locator('#writeups')
  await expect(writing.getByRole('heading', { level: 2, name: 'Writing' })).toBeVisible()
  await expect(writing).toContainText('What broke, why it happened, and what I changed.')
  // The two cards: a verified race-condition fix beside the interactive rate-limiter lab.
  const cards = writing.locator('li a')
  await expect(cards).toHaveCount(2)
  await expect(cards.nth(0)).toContainText('SkillMatch')
  await expect(cards.nth(0)).toHaveAttribute('href', '/writeups/skillmatch-attend-race-condition')
  await expect(cards.nth(1)).toContainText('Rate-limiter lab')
  await expect(cards.nth(1)).toHaveAttribute('href', '/lab')
  await page.getByRole('link', { name: `All ${notes.length} writeups` }).click()
  await expect(page).toHaveURL(/\/writeups$/)
})

test('the header lists Projects, About, Engineering and Contact, with Writing, AI workflow, Lab and How it is built in the Engineering disclosure', async ({
  page,
}) => {
  await page.goto('/')
  await hydrated(page)
  const nav = page.getByRole('navigation', { name: 'Main navigation' })
  await expect(nav.getByRole('link')).toHaveText(['Projects', 'About', 'Contact'])
  const engineering = nav.getByRole('button', { name: 'Engineering' })
  await expect(engineering).toHaveAttribute('aria-expanded', 'false')
  await engineering.click()
  await expect(engineering).toHaveAttribute('aria-expanded', 'true')
  const menu = page.locator('#engineering-menu')
  await expect(menu.getByRole('link')).toHaveText(['Writing', 'AI workflow', 'Lab', "How it's built"])
  for (const [label, href] of [
    ['Writing', '/writeups'],
    ['AI workflow', '/ai-workflow'],
    ['Lab', '/lab'],
    ["How it's built", '/how-its-built'],
  ] as const)
    await expect(menu.getByRole('link', { name: label })).toHaveAttribute('href', href)
  // Escape closes the disclosure and returns focus to its button.
  await page.keyboard.press('Escape')
  await expect(engineering).toHaveAttribute('aria-expanded', 'false')
  await expect(engineering).toBeFocused()
  await engineering.click()
  await menu.getByRole('link', { name: 'AI workflow' }).click()
  await expect(page).toHaveURL(/\/ai-workflow$/)
  await hydrated(page)
  await page.waitForLoadState('networkidle')
  await page.getByRole('button', { name: 'Switch to dark theme' }).click()
  await expect(page.getByRole('button', { name: 'Switch to light theme' })).toBeVisible()
  await expect(page.getByRole('menu')).toHaveCount(0)
})

test('projects without live screenshots show a labelled wordmark illustration that loads', async ({ page }) => {
  for (const slug of ['discord-ai-bridge']) {
    await page.goto(`/work/${slug}`)
    const hero = page.locator('[data-case-hero]')
    await expect(hero.locator('p')).toHaveCount(1)
    const heroImage = hero.locator('img')
    await heroImage.scrollIntoViewIfNeeded()
    await expect.poll(() => heroImage.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
    const media = page.locator('#media')
    await expect(media.getByRole('heading', { name: 'Screens' })).toBeVisible()
    await expect(media.getByText(/wordmark and .*illustration/)).toBeVisible()
    const image = media.getByRole('img').first()
    await image.scrollIntoViewIfNeeded()
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
  }
})

test('old /notes links redirect to /writeups in the Vercel config', async () => {
  const { redirects } = JSON.parse(readFileSync('vercel.json', 'utf8'))
  expect(redirects).toContainEqual({ source: '/notes/:slug', destination: '/writeups/:slug', permanent: true })
})

test('case study is a shareable page with team context, code, and trade-off', async ({ page }) => {
  await page.goto('/work/skillmatch')
  await expect(page).toHaveURL(/\/work\/skillmatch$/)
  await expect(page).toHaveTitle('SkillMatch case study | Shervin Babaei')
  await expect(page.getByRole('heading', { level: 1, name: 'SkillMatch' })).toBeVisible()
  await expect(page.getByText('105 of 199 commits').first()).toBeVisible()
  await expect(page.getByRole('link', { name: 'Team repository' })).toHaveAttribute(
    'href',
    'https://github.com/ClaisaZ/IDSP-MarketPlace-FSWD',
  )
  await expect(page.locator('#works')).toContainText('How a request flows')
  await expect(page.getByRole('heading', { name: 'The trade-off' })).toBeVisible()
  await expect(page.locator('[data-code-block]')).toContainText("router.post('/:id/attend'")
  const screenshot = page.getByRole('img', { name: /SkillMatch dashboard/ })
  await screenshot.scrollIntoViewIfNeeded()
  await expect.poll(() => screenshot.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0)

  await page.getByRole('link', { name: /Next/ }).click()
  await expect(page).toHaveURL(new RegExp(`/work/${neighbour('skillmatch', 1)}$`))
  await page
    .getByRole('navigation', { name: 'breadcrumb' })
    .getByRole('link', { name: 'Projects', exact: true })
    .click()
  await expect(page).toHaveURL(/\/projects$/)
})

test('the lab is its own page and reachable from the footer', async ({ page }) => {
  await page.goto('/')
  await hydrated(page)
  await page.getByRole('navigation', { name: 'Footer' }).getByRole('link', { name: 'Lab' }).click()
  await expect(page).toHaveURL(/\/lab$/)
  await expect(page.getByRole('heading', { level: 1, name: 'Rate-limiter lab' })).toBeVisible()
  await expect(page.locator('[data-limiter-demo]')).toBeVisible()
  await expect(page.locator('main')).toContainText('10 requests per 10-second window')
  // The lab explains its scaled-down budget once, and does not call 10 requests ThinkBoard's shipped budget.
  await expect(page.locator('[data-limiter-demo]')).not.toContainText('budget of 10 requests')
  await expect(page.locator('[data-limiter-demo]')).toContainText('This demo scales it to 10 requests per window')
})

test('case study opens with actions and one contents list to its sections', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/work/skillmatch')
  const live = page.getByRole('link', { name: 'Sign-up required' })
  await expect(live).toHaveAttribute('href', 'https://skillmatch-web.vercel.app/')
  // There is no second "Jump to" row beside the contents list in the left rail.
  await expect(page.getByText('Jump to')).toHaveCount(0)
  await expect(page.getByRole('navigation', { name: 'Case study sections' })).toHaveCount(0)
  await expect(page.getByRole('navigation', { name: 'On this page' })).toHaveCount(1)
  await page.waitForLoadState('networkidle')
  await page
    .getByRole('navigation', { name: 'On this page' })
    .getByRole('link', { name: 'Outcome, limits and lessons' })
    .click()
  await expect(page).toHaveURL(/#outcome$/)
  await expect(page.locator('#outcome')).toBeInViewport()
})

test('every resume version prints on one US Letter page and hides the screen-only toolbar', async ({ page }) => {
  for (const variant of resumeVariants) {
    await page.emulateMedia({ media: 'screen' })
    await page.goto(variant.id === 'fullstack' ? '/resume' : `/resume?variant=${variant.id}`)
    await hydrated(page)
    await expect(page.locator('[data-resume-variant]')).toHaveAttribute('data-resume-variant', variant.id)
    await page.waitForLoadState('networkidle')
    await page.emulateMedia({ media: 'print' })
    const pdf = await page.pdf({ format: 'Letter', preferCSSPageSize: true, printBackground: false })
    const pages = pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []
    expect(pages.length, variant.label).toBe(1)
    await expect(page.getByRole('link', { name: 'Download PDF' })).toBeHidden()
    await expect(page.getByRole('button', { name: /Full-Stack Software Developer/ })).toBeHidden()
  }
})

test('recruiters can preview and download full-stack, backend and frontend resumes, with full-stack as default', async ({
  page,
  request,
}) => {
  await page.goto('/resume')
  await hydrated(page)
  const sheet = page.locator('[data-resume-variant]')
  // The full-stack version is the default in the portfolio.
  await expect(sheet).toHaveAttribute('data-resume-variant', 'fullstack')
  await expect(page.locator('main header')).toContainText('Full-Stack Software Developer')
  await expect(page.getByRole('button', { name: /Full-Stack Software Developer/ })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await expect(page.getByRole('link', { name: 'Download PDF' })).toHaveAttribute(
    'href',
    '/Shervin-Babaei-Full-Stack-Developer.pdf',
  )
  // On the resume page, the header and footer downloads follow the selected version too.
  const headerResume = page.getByRole('banner').getByRole('link', { name: 'Download resume (PDF)' })
  const footerResume = page.getByRole('contentinfo').getByRole('link', { name: 'Resume (PDF)' })
  for (const link of [headerResume.first(), footerResume]) {
    await expect(link).toHaveAttribute('href', '/Shervin-Babaei-Full-Stack-Developer.pdf')
    await expect(link).toHaveAttribute('download', 'Shervin-Babaei-Full-Stack-Developer.pdf')
  }
  for (const variant of resumeVariants) {
    const link = page.getByRole('link', { name: `Download ${variant.label} PDF` })
    await expect(link).toHaveAttribute('href', variant.href)
    await expect(link).toHaveAttribute('download', variant.filename)
    const response = await request.get(variant.href)
    expect(response.ok(), variant.filename).toBe(true)
    expect(response.headers()['content-type']).toContain('pdf')
  }
  // The existing site links keep the default full-stack alias.
  const alias = await request.get('/Shervin-Babaei-Resume.pdf')
  expect(alias.ok()).toBe(true)
  // Backend changes the preview, the download link and the URL.
  await page.getByRole('button', { name: /Backend Software Developer/ }).click()
  await expect(sheet).toHaveAttribute('data-resume-variant', 'backend')
  await expect(page).toHaveURL(/\/resume\?variant=backend$/)
  await expect(page.locator('main header')).toContainText('Backend Software Developer')
  await expect(page.getByRole('button', { name: /Backend Software Developer/ })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByRole('link', { name: 'Download PDF' })).toHaveAttribute(
    'href',
    '/Shervin-Babaei-Backend-Developer.pdf',
  )
  for (const link of [headerResume.first(), footerResume]) {
    await expect(link).toHaveAttribute('href', '/Shervin-Babaei-Backend-Developer.pdf')
    await expect(link).toHaveAttribute('download', 'Shervin-Babaei-Backend-Developer.pdf')
  }
  await expect(sheet).toContainText('SkillMatch')
  await expect(sheet).toContainText('atomic MongoDB operation')
  // Frontend changes the emphasis and download.
  await page.getByRole('button', { name: /Frontend Software Developer/ }).click()
  await expect(sheet).toHaveAttribute('data-resume-variant', 'frontend')
  await expect(page.locator('main header')).toContainText('Frontend Software Developer')
  await expect(page.getByRole('button', { name: /Frontend Software Developer/ })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await expect(page.getByRole('link', { name: 'Download PDF' })).toHaveAttribute(
    'href',
    '/Shervin-Babaei-Frontend-Developer.pdf',
  )
  for (const link of [headerResume.first(), footerResume]) {
    await expect(link).toHaveAttribute('href', '/Shervin-Babaei-Frontend-Developer.pdf')
    await expect(link).toHaveAttribute('download', 'Shervin-Babaei-Frontend-Developer.pdf')
  }
  await expect(sheet).toContainText('axe-core')
  // A shared link opens the chosen version directly, after hydration, and keeps it after a refresh.
  await page.goto('/resume?variant=backend')
  await hydrated(page)
  await expect(page.locator('[data-resume-variant]')).toHaveAttribute('data-resume-variant', 'backend')
  await expect(page.locator('main header')).toContainText('Backend Software Developer')
  await expect(headerResume.first()).toHaveAttribute('href', '/Shervin-Babaei-Backend-Developer.pdf')
  await page.reload()
  await hydrated(page)
  await expect(page.locator('[data-resume-variant]')).toHaveAttribute('data-resume-variant', 'backend')
  await expect(headerResume.first()).toHaveAttribute('href', '/Shervin-Babaei-Backend-Developer.pdf')
  await expect(footerResume).toHaveAttribute('href', '/Shervin-Babaei-Backend-Developer.pdf')
  // The Contact page points to all three versions, and the header returns to the default full-stack copy elsewhere.
  await page.goto('/contact')
  await expect(page.locator('main').getByRole('link', { name: /Resume/ })).toHaveAttribute('href', '/resume')
  await expect(headerResume.first()).toHaveAttribute('href', '/Shervin-Babaei-Resume.pdf')
  await expect(headerResume.first()).toHaveAttribute('download', 'Shervin-Babaei-Resume.pdf')
})

test('the phone menu resume download follows the selected role on the resume page', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/resume?variant=backend')
  await hydrated(page)
  await page.getByRole('button', { name: 'Open menu' }).click()
  const menuResume = page.getByRole('link', { name: 'Resume PDF' })
  await expect(menuResume).toHaveAttribute('href', '/Shervin-Babaei-Backend-Developer.pdf')
  await expect(menuResume).toHaveAttribute('download', 'Shervin-Babaei-Backend-Developer.pdf')
})

test('the phone menu opens on tap, navigates, and returns focus to its button', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  const button = page.getByRole('button', { name: 'Open menu' })
  await button.click()
  const nav = page.getByRole('navigation', { name: 'Mobile navigation' })
  await expect(nav).toBeVisible()
  await nav.getByRole('link', { name: 'Resume' }).click()
  await expect(page).toHaveURL(/\/resume$/)
  await expect(nav).toBeHidden()
  await button.click()
  await page.keyboard.press('Escape')
  await expect(nav).toBeHidden()
  await expect(button).toBeFocused()
})

test('closing the phone menu keeps the page where the reader was', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await hydrated(page)
  await page.evaluate(() => window.scrollTo({ top: 1600, behavior: 'instant' }))
  const before = await page.evaluate(() => window.scrollY)
  expect(before).toBeGreaterThan(1000)
  // Click through the DOM so the test runner does not scroll the sticky header into view before opening.
  await page.evaluate(() => document.querySelector<HTMLButtonElement>('button[aria-label="Open menu"]')?.click())
  const nav = page.getByRole('navigation', { name: 'Mobile navigation' })
  await expect(nav).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(nav).toBeHidden()
  await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused()
  await page.waitForTimeout(500)
  expect(await page.evaluate(() => window.scrollY)).toBe(before)
})

test('on a phone a tab bar reaches the main pages and the menu holds only the rest', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/writeups')
  await hydrated(page)
  const tabs = page.getByRole('navigation', { name: 'Pages' })
  await expect(tabs.getByRole('link')).toHaveText(['Home', 'Projects', 'AI', 'Writing', 'About'])
  await expect(tabs.getByRole('link', { name: 'Writing' })).toHaveAttribute('aria-current', 'page')
  const box = await tabs.boundingBox()
  const viewport = await page.evaluate(() => ({
    width: document.body.clientWidth,
    height: window.innerHeight,
  }))
  expect(box?.x).toBe(0)
  expect(box?.width).toBe(viewport.width)
  expect(Math.round((box?.y ?? 0) + (box?.height ?? 0))).toBe(viewport.height)
  await expect(tabs).toHaveCSS('border-radius', '0px')
  await page.getByRole('button', { name: 'Open menu' }).click()
  const menu = page.getByRole('navigation', { name: 'Mobile navigation' })
  await expect(menu.getByRole('link')).toHaveCount(4)
  for (const [label, href] of [
    ['Contact', '/contact'],
    ['Lab', '/lab'],
    ['Resume', '/resume'],
    ["How it's built", '/how-its-built'],
  ] as const)
    await expect(menu.getByRole('link', { name: label })).toHaveAttribute('href', href)
  for (const label of ['Home', 'Projects', 'AI', 'Writing', 'About'])
    await expect(menu.getByRole('link', { name: label, exact: true })).toHaveCount(0)
  await page.keyboard.press('Escape')
  await tabs.getByRole('link', { name: 'Projects' }).click()
  await expect(page).toHaveURL(/\/projects$/)
  await page.setViewportSize({ width: 1280, height: 900 })
  await expect(tabs).toBeHidden()
})

test('the resume links save the PDF rather than open it, from the search palette too', async ({ page }) => {
  await page.goto('/')
  await hydrated(page)
  await page.waitForLoadState('networkidle')
  for (const link of await page.locator('a[href="/Shervin-Babaei-Resume.pdf"]').all())
    await expect(link).toHaveAttribute('download', 'Shervin-Babaei-Resume.pdf')
  await page.getByRole('button', { name: 'Search portfolio' }).click()
  const download = page.waitForEvent('download')
  await page.getByRole('option', { name: /Download resume/ }).click()
  expect((await download).suggestedFilename()).toBe('Shervin-Babaei-Resume.pdf')
  await expect(page.getByText('Downloading resume')).toBeVisible()
  await expect(page.getByText('Full-Stack Software Developer · Shervin-Babaei-Resume.pdf')).toBeVisible()
})

test('downloading the selected resume version confirms it with a toast', async ({ page }) => {
  await page.goto('/resume?variant=backend')
  await hydrated(page)
  await page.waitForLoadState('networkidle')
  await expect(page.locator('[data-resume-variant]')).toHaveAttribute('data-resume-variant', 'backend')
  const download = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Download PDF' }).click()
  await download
  await expect(page.getByText('Downloading resume')).toBeVisible()
  await expect(page.getByText('Backend Software Developer · Shervin-Babaei-Backend-Developer.pdf')).toBeVisible()
})

test('toasts still appear even though the toast container loads after idle', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  await page.getByRole('button', { name: 'Search portfolio' }).click()
  await page.getByRole('option', { name: /Copy email address/i }).click()
  await expect(page.getByText('Email copied')).toBeVisible()
})

// The header also has an "Email" link, so look inside the form.
const contactForm = (page: Page) => page.locator('main form')

/** Fills every contact field with valid values; pass 'topic' to leave the topic unchosen. */
const fillContact = async (page: Page, skip?: 'topic') => {
  await contactForm(page).getByLabel(/^Name/).fill('Ada Lovelace')
  await contactForm(page)
    .getByLabel(/^Email/)
    .fill('ada@example.com')
  if (skip !== 'topic')
    await contactForm(page)
      .getByLabel(/^Topic/)
      .selectOption('Job Opportunity')
  await contactForm(page)
    .getByLabel(/^Message/)
    .fill('Hello, I would like to talk about a co-op.')
}

test.describe('contact form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/contact')
    await page.waitForLoadState('networkidle')
  })

  test('shows an inline error for every empty field, focuses the first, and sends nothing', async ({ page }) => {
    const requests: string[] = []
    await page.route('**/api/contact', (route) => {
      requests.push(route.request().url())
      return route.fulfill({ json: { ok: true } })
    })
    // Every field is required, and the labels and legend say so before the first error.
    await expect(contactForm(page).getByText('All fields are required.')).toBeVisible()
    await expect(contactForm(page).getByLabel(/^Name/)).toHaveAttribute('required', '')
    await expect(contactForm(page).getByLabel(/^Email/)).toHaveAttribute('required', '')
    await expect(contactForm(page).getByLabel(/^Topic/)).toHaveAttribute('required', '')
    await expect(contactForm(page).getByLabel(/^Message/)).toHaveAttribute('required', '')
    await page.getByRole('button', { name: 'Send message' }).click()
    await expect(page.getByText('Enter your name.')).toBeVisible()
    await expect(page.getByText('Enter an email address I can reply to.')).toBeVisible()
    await expect(page.getByText('Choose what this is about.')).toHaveCount(0)
    await expect(page.getByText('Write a short message so I know how to help.')).toBeVisible()
    await expect(contactForm(page).getByLabel(/^Name/)).toBeFocused()
    await expect(contactForm(page).getByLabel(/^Name/)).toHaveAttribute('aria-invalid', 'true')
    expect(requests).toEqual([])

    // An error goes away as soon as its field is fixed.
    await contactForm(page).getByLabel(/^Name/).fill('Ada')
    await expect(page.getByText('Enter your name.')).toBeHidden()
  })

  test('starts with the first topic chosen, and the message hint follows the topic', async ({ page }) => {
    const topic = contactForm(page).getByLabel(/^Topic/)
    const message = contactForm(page).getByLabel(/^Message/)
    await expect(topic).toHaveValue('Job Opportunity')
    await expect(message).toHaveAttribute('placeholder', 'The role, the team, and how you found me')
    await topic.selectOption('General Inquiry')
    await expect(topic).toHaveValue('General Inquiry')
    await expect(message).toHaveAttribute('placeholder', 'What is on your mind')
  })

  test('rejects an email that is not an email address', async ({ page }) => {
    await fillContact(page)
    await contactForm(page)
      .getByLabel(/^Email/)
      .fill('not-an-email')
    await page.getByRole('button', { name: 'Send message' }).click()
    await expect(page.getByText("That email address doesn't look right.")).toBeVisible()
  })

  test('sends the fields, then shows a confirmation with a way to send another', async ({ page }) => {
    let body: Record<string, unknown> = {}
    await page.route('**/api/contact', (route) => {
      body = route.request().postDataJSON()
      return route.fulfill({ json: { ok: true } })
    })
    await fillContact(page)
    await page.getByRole('button', { name: 'Send message' }).click()
    const confirmation = page.getByRole('status').filter({ hasText: 'Message sent' })
    await expect(confirmation).toBeVisible()
    await expect(confirmation).toBeFocused()
    expect(body).toMatchObject({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      topic: 'Job Opportunity',
      message: 'Hello, I would like to talk about a co-op.',
    })
    await page.getByRole('button', { name: 'Send another message' }).click()
    await expect(contactForm(page).getByLabel(/^Name/)).toBeFocused()
    await expect(contactForm(page).getByLabel(/^Name/)).toHaveValue('')
  })

  test('keeps what was typed and offers the email address when sending fails', async ({ page }) => {
    await page.route('**/api/contact', (route) =>
      route.fulfill({ status: 502, json: { error: 'Could not send the message.' } }),
    )
    await fillContact(page)
    await page.getByRole('button', { name: 'Send message' }).click()
    const alert = page.getByRole('alert').filter({ hasText: 'Message not sent' })
    await expect(alert).toContainText('Could not send the message.')
    await expect(alert.getByRole('link', { name: 'shervinb22@gmail.com' })).toBeVisible()
    await expect(contactForm(page).getByLabel(/^Name/)).toHaveValue('Ada Lovelace')
  })

  test('counts message characters and passes axe with errors showing', async ({ page }) => {
    await contactForm(page)
      .getByLabel(/^Message/)
      .fill('hello')
    await expect(page.getByText('5 / 5000')).toBeVisible()
    await contactForm(page)
      .getByLabel(/^Message/)
      .fill('')
    await page.getByRole('button', { name: 'Send message' }).click()
    await expect(page.getByText('Enter your name.')).toBeVisible()
    const results = await new AxeBuilder({ page })
      .include('main form')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze()
    expect(results.violations.map((violation) => `${violation.id} (${violation.nodes.length})`)).toEqual([])
  })
})

test('the search palette explains an empty result', async ({ page }) => {
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  await page.keyboard.press('Control+k')
  await expect(page.getByRole('dialog', { name: 'Search portfolio' })).toBeVisible()
  await page.keyboard.type('zzzzzz')
  await expect(page.getByText('Nothing matches that.')).toBeVisible()
  await expect(page.getByText(/Try a project name/)).toBeVisible()
})

test('the phone menu button shows it is busy while the menu code is still loading', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.route(/\/assets\/MobileNavSheet-[\w-]+\.js$/, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 1500))
    await route.continue()
  })
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  // Located without a role: once the menu is open it is modal, which hides the button from the accessibility tree.
  const button = page.locator('button[aria-label="Open menu"]')
  await button.click()
  await expect(button).toHaveAttribute('aria-busy', 'true')
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible({ timeout: 5000 })
  await expect(button).toHaveAttribute('aria-busy', 'false')
})

test.describe('copy buttons', () => {
  test('copying a code block copies the whole snippet and confirms it', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await page.goto('/work/skillmatch')
    await page.waitForLoadState('networkidle')
    const button = page.getByRole('button', { name: /Copy code from backend\/routes\/workshopRoutes\.js/ })
    await button.click()
    await expect(button).toHaveText('Copied')
    const copied = await page.evaluate(() => navigator.clipboard.readText())
    expect(copied).toContain("router.post('/:id/attend'")
    expect(copied.trimEnd().endsWith('});')).toBe(true)
    // The confirmation fades back to "Copy" on its own.
    await expect(button).toHaveText('Copy', { timeout: 5000 })
  })

  test('when the clipboard is blocked, the code is selected and the button says so', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        value: { writeText: () => Promise.reject(new Error('blocked')) },
      })
    })
    await page.goto('/work/skillmatch')
    await page.waitForLoadState('networkidle')
    const button = page.getByRole('button', { name: /Copy code from/ })
    await button.click()
    await expect(button).toHaveText('Press Ctrl+C')
    expect(await page.evaluate(() => window.getSelection()?.toString())).toContain("router.post('/:id/attend'")
  })

  test('a case study can copy its own link', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await page.goto('/work/skillmatch')
    await page.waitForLoadState('networkidle')
    // The button's name changes with its state (Copy link / Link copied), so match both.
    const button = page.getByRole('button', { name: /link/i })
    await button.click()
    await expect(button).toHaveText('Link copied')
    const link = await page.evaluate(() => navigator.clipboard.readText())
    expect(link).toMatch(/^https:\/\/.+\/work\/skillmatch$/)
    await expect(button).toHaveText('Copy link', { timeout: 5000 })
  })

  test('when the clipboard is blocked, copy link buttons explain what to do', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        value: { writeText: () => Promise.reject(new Error('blocked')) },
      })
    })
    for (const path of ['/work/skillmatch', '/writeups/skillmatch-attend-race-condition']) {
      await page.goto(path)
      await page.waitForLoadState('networkidle')
      await page.getByRole('button', { name: 'Copy link' }).click()
      await expect(page.getByText('Could not copy link')).toBeVisible()
    }
  })
})

test('a slow page change shows a progress bar, and a fast one does not', async ({ page }) => {
  // The Contact page's code is held until 1.5 s after the Contact link is clicked.
  let release = () => {}
  const clicked = new Promise<void>((resolve) => (release = resolve))
  await page.route(/\/assets\/ContactPage-[\w-]+\.js$/, async (route) => {
    await clicked
    await new Promise((resolve) => setTimeout(resolve, 1500))
    await route.continue()
  })
  await page.goto('/writeups')
  await expect(page.getByRole('heading', { level: 1, name: 'Writing' })).toBeVisible()
  await hydrated(page)
  const bar = page.locator('[data-nav-progress]')

  // /resume's code is not delayed, so this change is quick and must not flash the bar.
  await hydrated(page)
  await page.getByRole('button', { name: 'Search portfolio' }).click()
  await page.getByRole('option', { name: 'Resume', exact: true }).click()
  await expect(page).toHaveURL(/\/resume$/)
  await expect(bar).toHaveCount(0)

  // The Contact page's code takes 1.5 s: the bar appears while we wait, and goes once the page is shown.
  await page
    .locator('#contact')
    .getByRole('link', { name: /Let.s talk/ })
    .click()
  release()
  await expect(bar).toBeVisible({ timeout: 1200 })
  await expect(page.getByRole('status').filter({ hasText: 'Loading page' })).toBeAttached()
  await expect(page).toHaveURL(/\/contact$/, { timeout: 5000 })
  await expect(bar).toHaveCount(0)
})

test.describe('typography', () => {
  // Phones get a floor one pixel higher than desktop, because small text is hardest to read there.
  for (const [name, width, minimum] of [
    ['a phone', 390, 13],
    ['desktop', 1440, 12],
  ] as const) {
    test(`no visible text is under ${minimum}px on ${name}, and only the site fonts are used`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      for (const path of [
        '/',
        '/about',
        '/ai-workflow',
        '/work/skillmatch',
        '/work/jinterest',
        '/resume',
        '/writeups',
        '/lab',
      ]) {
        await page.goto(path)
        await page.waitForLoadState('networkidle')
        await page.evaluate(() => document.fonts.ready)
        const found = await page.evaluate(async (min) => {
          const problems: string[] = []
          const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
          for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            const text = node.textContent?.trim()
            const element = node.parentElement
            // Skip empty text, hidden elements, and decorative previews (aria-hidden) and screen-reader-only text.
            if (!text || !element || element.closest('[aria-hidden="true"], .sr-only')) continue
            const style = getComputedStyle(element)
            const box = element.getBoundingClientRect()
            if (style.display === 'none' || style.visibility === 'hidden' || box.width === 0 || box.height === 0)
              continue
            const size = parseFloat(style.fontSize)
            const family = style.fontFamily.split(',')[0].replace(/["']/g, '')
            if (size < min) problems.push(`${size}px "${text.slice(0, 30)}"`)
            // The resume sheet copies the PDF, which is set in Arial.
            const fonts = element.closest('.resume-sheet')
              ? ['Arial']
              : ['Geist Variable', 'Bricolage Grotesque Variable', 'Source Serif 4 Variable', 'JetBrains Mono Variable']
            if (!fonts.includes(family)) problems.push(`font ${family} "${text.slice(0, 30)}"`)
          }
          const loaded = (
            await Promise.all(
              [
                'Geist Variable',
                'Bricolage Grotesque Variable',
                'Source Serif 4 Variable',
                'JetBrains Mono Variable',
              ].map((font) => document.fonts.load(`16px "${font}"`)),
            )
          ).every((faces) => faces.length > 0)
          return loaded ? problems : [...problems, 'site fonts not loaded']
        }, minimum)
        expect(found, `${path} on ${name}`).toEqual([])
      }
    })
  }
})

test.describe('reading width', () => {
  // Body text is about 740px and the 19px lead line under a case-study title about 780px, so 800px has room.
  // Case studies and writeups are skipped too: case studies run the full width of the page and writeups use a centred column (see the tests below).
  for (const width of [1440, 2560]) {
    test(`long prose stays under 800px wide at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 1000 })
      for (const path of ['/lab', '/how-its-built', '/resume']) {
        await page.goto(path)
        await page.waitForLoadState('networkidle')
        const tooWide = await page.evaluate(() =>
          [...document.querySelectorAll('main p, main li:not(:has(p))')]
            .filter(
              (element) =>
                (element.textContent ?? '').trim().length >= 70 &&
                // The page header's lead runs the full width on purpose, in large type.
                !element.closest('pre, [aria-hidden="true"], [data-calm]'),
            )
            .map((element) => ({
              width: Math.round(element.getBoundingClientRect().width),
              text: (element.textContent ?? '').trim().slice(0, 30),
            }))
            // Rows of the "more projects" list on the home page are grids, not prose; none appear on these pages.
            .filter((item) => item.width > 800),
        )
        expect(tooWide, `${path} at ${width}px`).toEqual([])
      }
    })
  }
})

test('case study sections are a reading column with the contents list on their left', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto('/work/skillmatch')
  await page.waitForLoadState('networkidle')
  const rail = (await page.getByRole('navigation', { name: 'On this page' }).boundingBox())!
  for (const id of ['what', 'built', 'outcome']) {
    const section = (await page.locator(`#${id}`).boundingBox())!
    expect(section.x, `#${id}`).toBeGreaterThan(rail.x + rail.width)
    // Wide enough to read comfortably, narrow enough that lines do not run on.
    expect(section.width, `#${id}`).toBeGreaterThan(600)
    expect(section.width, `#${id}`).toBeLessThan(780)
  }
})

test('body text lines stay under about 120 characters on case studies and writeups', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  for (const path of ['/work/signaldesk', '/writeups/skillmatch-attend-race-condition']) {
    await page.goto(path)
    await page.waitForLoadState('networkidle')
    const longest = await page.evaluate(() => {
      // The prose column; the outcome's two narrow columns are meant to be shorter.
      const paragraph = [...document.querySelectorAll('main p:not(#outcome p)')].find(
        (element) => (element.textContent ?? '').length > 260 && element.firstChild?.nodeType === Node.TEXT_NODE,
      )!
      const node = paragraph.firstChild as Text
      const range = document.createRange()
      const lines: number[] = []
      let count = 0
      let top = -1
      for (let index = 0; index < node.length; index++) {
        range.setStart(node, index)
        range.setEnd(node, index + 1)
        const y = Math.round(range.getBoundingClientRect().top)
        if (top === -1) top = y
        if (y !== top) {
          lines.push(count)
          count = 0
          top = y
        }
        count++
      }
      return Math.max(...lines)
    })
    expect(longest, path).toBeLessThanOrEqual(120)
    expect(longest, path).toBeGreaterThanOrEqual(55)
  }
})

test('writeups are centred and their header runs the full width of the page', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto('/writeups/skillmatch-attend-race-condition')
  await page.waitForLoadState('networkidle')
  const article = (await page.locator('article').boundingBox())!
  // Centred: the same space on the left and the right.
  const main = (await page.locator('main').boundingBox())! // its width excludes the scrollbar
  expect(Math.abs(article.x - main.x - (main.x + main.width - article.x - article.width))).toBeLessThan(2)
  // The header runs the full width of the page content, and the title is not squeezed into half of it.
  expect(article.width).toBeGreaterThan(1000)
  // Like every page header, the title and lead use the full width, so the lead reads in long, easy lines.
  const title = (await page.locator('#note-title').boundingBox())!
  const header = (await page.locator('article header').boundingBox())!
  expect(header.width).toBeGreaterThan(1100)
  expect(title.width).toBeGreaterThan(header.width - 2)
  // Body paragraphs fill the column up to the rail, which sits to their right.
  const paragraph = (await page.locator('#note-body > p').first().boundingBox())!
  const rail = (await page.getByRole('navigation', { name: 'On this page' }).boundingBox())!
  expect(paragraph.width).toBeGreaterThan(800)
  expect(rail.x - (paragraph.x + paragraph.width)).toBeLessThan(80)
})

test.describe('the end of a page', () => {
  test('case studies and writeups end with the footer contact band only, with no second box above it', async ({
    page,
  }) => {
    for (const path of ['/work/skillmatch', '/writeups/skillmatch-attend-race-condition']) {
      await page.goto(path)
      await expect(page.getByRole('link', { name: /Get in touch/ }), path).toHaveCount(0)
      const band = page.locator('#contact')
      await expect(band.getByRole('heading', { name: /Hiring, or have a problem worth solving/ }), path).toBeVisible()
      await band.getByRole('link', { name: /Let.s talk/ }).click()
      await expect(page).toHaveURL(/\/contact$/)
    }
  })

  test('the project pager does not wrap around', async ({ page }) => {
    const pager = () => page.getByRole('navigation', { name: 'More case studies' })
    // First project: nothing before it, so the left slot goes back to the project list.
    await page.goto(`/work/${projects[0].slug}`)
    await expect(pager().getByRole('link', { name: /Previous/ })).toHaveCount(0)
    await expect(pager().getByRole('link', { name: /All projects/ })).toHaveAttribute('href', '/projects')
    await expect(pager().getByRole('link', { name: /Next/ })).toHaveAttribute('href', `/work/${projects[1].slug}`)
    // Last project: nothing after it, so the right slot goes back to the project list.
    await page.goto(`/work/${projects.at(-1)!.slug}`)
    await expect(pager().getByRole('link', { name: /Next/ })).toHaveCount(0)
    await expect(pager().getByRole('link', { name: /Previous/ })).toHaveAttribute(
      'href',
      `/work/${projects.at(-2)!.slug}`,
    )
    await expect(pager().getByRole('link', { name: /All projects/ })).toHaveAttribute('href', '/projects')
  })
})

test('the case-study header puts the actions in one row under the title and its one-line summary', async ({ page }) => {
  const position = async () =>
    page.evaluate(() => {
      const summary = document.querySelector('#case-study-title + p')!.getBoundingClientRect()
      const links = [...document.querySelectorAll('main header a')].map((a) => a.getBoundingClientRect())
      return {
        below: links.every((link) => link.top >= summary.bottom - 1),
        oneRow: links.every((link) => Math.abs(link.top + link.height / 2 - (links[0].top + links[0].height / 2)) < 6),
      }
    })
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/work/skillmatch')
  await page.waitForLoadState('networkidle')
  expect(await position()).toEqual({ below: true, oneRow: true })
  await page.setViewportSize({ width: 390, height: 844 })
  expect((await position()).below).toBe(true)
})

test('a project card shows its category and date on one line on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/projects')
  await page.waitForLoadState('networkidle')
  const wrapped = await page
    .locator('[data-project-card] [data-card-meta]')
    // One line of 13px mono text plus its padding is about 32px; a wrapped label would be twice that.
    .evaluateAll((els) => els.filter((el) => el.getBoundingClientRect().height > 40).length)
  expect(wrapped).toBe(0)
})

test('unknown routes show a 404 page', async ({ page }) => {
  await page.goto('/work/does-not-exist')
  await expect(page.getByRole('heading', { name: "This page doesn't exist." })).toBeVisible()
})

test('theme is light by default and remembers a manual choice', async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: 'dark' })
  const page = await context.newPage()
  await page.goto('/')
  // Wait for hydration, otherwise the first click can land before the button has its handler.
  await page.waitForLoadState('networkidle')
  const isDark = () => page.evaluate(() => document.documentElement.dataset.theme === 'dark')
  expect(await isDark()).toBe(false)

  await page.getByRole('button', { name: 'Switch to dark theme' }).click()
  // The switch is a cross-fade, so the class changes a frame after the click.
  await expect.poll(isDark).toBe(true)
  await page.reload()
  await page.waitForLoadState('networkidle')
  expect(await isDark()).toBe(true)

  await page.getByRole('button', { name: 'Switch to light theme' }).click()
  await expect.poll(isDark).toBe(false)
  await expect.poll(() => page.evaluate(() => localStorage.getItem('color-scheme'))).toBe('light')
  await context.close()
})

test('layout stays within phone, tablet, and desktop viewports', async ({ page }) => {
  for (const width of [320, 360, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    for (const path of [
      '/',
      '/ai-workflow',
      '/work/traceback',
      '/work/tu-do',
      '/work/signaldesk',
      '/work/network-growth-assistant',
      '/work/skillmatch',
      '/work/thinkboard',
      '/resume',
      '/writeups/skillmatch-attend-race-condition',
      '/writeups/fetching-links-you-dont-trust',
      '/writeups/stopping-an-ai-from-inventing-facts',
      '/writeups/sign-in-behind-a-proxy',
    ]) {
      await page.goto(path)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      expect(overflow, `${path} at ${width}px`).toBeLessThanOrEqual(0)
      // The page shell clips overflow, so also check that no text block is cut off at the edge.
      const clipped = await page.evaluate(() =>
        [...document.querySelectorAll('main p, main h1, main h2, main pre, main li')]
          .filter((el) => !el.closest('pre') && !el.closest('.project-visual') && !el.closest('[data-slot="carousel"]'))
          // Rows that scroll sideways (the AI workflow tabs, for example) keep their items reachable by scroll.
          .filter((el) => {
            for (let parent = el.parentElement; parent; parent = parent.parentElement) {
              const overflow = getComputedStyle(parent).overflowX
              if (overflow === 'auto' || overflow === 'scroll') return false
            }
            return true
          })
          .filter((el) => el.getBoundingClientRect().right > window.innerWidth + 1)
          .map((el) => el.textContent?.slice(0, 40)),
      )
      expect(clipped, `${path} at ${width}px`).toEqual([])
    }
  }
})

for (const scheme of ['light', 'dark'] as const) {
  test(`pages pass axe accessibility checks in ${scheme} mode`, async ({ browser }) => {
    const context = await browser.newContext({ colorScheme: scheme })
    await context.addInitScript((value) => localStorage.setItem('color-scheme', value), scheme)
    const page = await context.newPage()
    for (const path of [
      '/',
      '/about',
      '/work/traceback',
      '/work/skillmatch',
      '/work/thinkboard',
      '/work/jinterest',
      '/resume',
      '/how-its-built',
      '/projects',
      '/writeups',
      '/lab',
      '/writeups/skillmatch-attend-race-condition',
      '/writeups/fetching-links-you-dont-trust',
      '/writeups/stopping-an-ai-from-inventing-facts',
      '/writeups/sign-in-behind-a-proxy',
    ]) {
      await page.goto(path)
      await page.waitForLoadState('networkidle')
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()
      expect(results.violations.map((v) => `${path}: ${v.id} (${v.nodes.length})`)).toEqual([])
    }
    await context.close()
  })
}

test('CSS is one cached stylesheet, not inlined into every page', async ({ request }) => {
  for (const path of ['/', '/work/skillmatch', '/resume']) {
    const html = await (await request.get(path)).text()
    expect(html, path).not.toContain('<style>')
    expect(html, path).toMatch(/<link rel="stylesheet" crossorigin href="\/assets\/index-[\w-]+\.css">/)
  }
})

test('each page preloads only its own code chunk', async ({ request }) => {
  // The preloads sit in the inline loader that starts the app after the first paint, so look for the file names.
  const resume = await (await request.get('/resume')).text()
  expect(resume).toMatch(/\/assets\/ResumePage-/)
  expect(resume).not.toMatch(/\/assets\/(CaseStudyPage|HomePage)-/)
  const caseStudy = await (await request.get('/work/thinkboard')).text()
  expect(caseStudy).toMatch(/\/assets\/CaseStudyPage-/)
  expect(caseStudy).not.toMatch(/\/assets\/(ResumePage|HomePage)-/)
})

test('fonts: the four Latin variable fonts ship and the three core ones are preloaded', async ({ request }) => {
  const html = await (await request.get('/')).text()
  const preloads = html.match(/rel="preload" as="font"[^>]+/g) ?? []
  expect(preloads).toHaveLength(3)
  for (const font of ['geist-latin-wght', 'bricolage-grotesque-latin-opsz', 'jetbrains-mono-latin-wght'])
    expect(html).toMatch(font)
  const css = await (await request.get(html.match(/\/assets\/index-[\w-]+\.css/)![0])).text()
  expect(css.match(/\.woff2/g)).toHaveLength(4)
  expect(css).toContain('source-serif-4-latin-opsz-wght')
})

test('large screenshots offer a small copy and reserve their space', async ({ page }) => {
  await page.goto('/work/thinkboard')
  const image = page.locator('#media').getByRole('img', { name: /ThinkBoard dark notes dashboard/ })
  await expect(image).toHaveAttribute('srcset', /thinkboard-screen-1-480\.webp\?v=2 480w/)
  await expect(image).toHaveAttribute('width', '1000')
  await expect(image).toHaveAttribute('height', /\d+/)
})

test('rate-limiter demo: a burst locks out the other visitor, and per-visitor keys keep them apart', async ({
  page,
}) => {
  // The limiter's 10-second windows line up with the real clock, so a burst near the end of a window could spill
  // into the next one. Start the page's clock half a second into a window, which leaves plenty of time for the test.
  await page.clock.install({ time: new Date('2026-01-01T00:00:00.500Z') })
  await page.goto('/work/thinkboard')
  await hydrated(page)
  const demo = page.locator('[data-limiter-demo]')
  const responseOf = (visitor: 'a' | 'b') => demo.locator(`[data-visitor="${visitor}"] [data-response]`)
  // The burst sends 10 requests 70 ms apart; run the clock past the last one so none lands after the next click.
  await demo.getByRole('button', { name: 'Send a burst of 10' }).click()
  await page.clock.runFor(1100)
  await expect(demo.getByRole('meter', { name: 'Visitor A: requests left' })).toHaveAttribute('aria-valuenow', '0')
  // Shared key: Visitor B's budget is gone too, and their request is refused.
  await expect(demo.getByRole('meter', { name: 'Visitor B: requests left' })).toHaveAttribute('aria-valuenow', '0')
  await demo.getByRole('button', { name: 'Send 1 request' }).click()
  await expect(responseOf('b')).toContainText('429')

  // Per-visitor keys: the same burst no longer affects Visitor B.
  await demo.getByText('One key per visitor', { exact: true }).click()
  await expect(demo.getByRole('radio', { name: 'One key per visitor' })).toBeChecked()
  await demo.getByRole('button', { name: 'Send a burst of 10' }).click()
  await page.clock.runFor(1100)
  await expect(demo.getByRole('meter', { name: 'Visitor B: requests left' })).toHaveAttribute('aria-valuenow', '10')
  await demo.getByRole('button', { name: 'Send 1 request' }).click()
  await expect(responseOf('b')).toContainText('200 OK')
})

test('rate-limiter lab: manual clock advances a window and responses persist until reset', async ({ page }) => {
  await page.goto('/work/thinkboard')
  await hydrated(page)
  const demo = page.locator('[data-limiter-demo]')
  await demo.getByRole('button', { name: /Manual clock off/ }).click()
  await expect(demo.getByRole('button', { name: /Manual clock on/ })).toHaveAttribute('aria-pressed', 'true')
  await demo.getByRole('button', { name: 'Send a burst of 10' }).click()
  await expect(demo.getByRole('meter', { name: 'Visitor A: requests left' })).toHaveAttribute('aria-valuenow', '0', {
    timeout: 2000,
  })
  await demo.getByRole('button', { name: 'Advance one full window' }).click()
  await expect(demo.getByRole('meter', { name: 'Visitor A: requests left' })).toHaveAttribute('aria-valuenow', '10')
  await demo.getByRole('button', { name: 'Send 1 request' }).click()
  await expect(demo.locator('[data-visitor="b"] [data-response]')).toContainText('200 OK · 9 left')
  await demo.getByText(/Recent responses/).waitFor()
  // Responses survive a reload on this device.
  await page.reload()
  await hydrated(page)
  await expect(page.locator('[data-limiter-demo]')).toContainText('Visitor B: 200 OK')
  await page.locator('[data-limiter-demo]').getByRole('button', { name: 'Reset the window' }).click()
  await expect(page.locator('[data-limiter-demo]')).not.toContainText('Recent responses')
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem('rate-limiter-lab')))
    .toBe(JSON.stringify({ mode: 'shared', history: [] }))
})

test('every case study places its limits with the outcome and opens with a worked example', async ({ page }) => {
  for (const project of projects) {
    expect(project.limits?.length, project.slug).toBeGreaterThan(0)
    expect(project.example?.steps.length, project.slug).toBeGreaterThan(0)
  }
  await page.goto('/work/traceback')
  await expect(page.getByText('Before you open it')).toHaveCount(0)
  const outcome = page.locator('#outcome')
  await expect(outcome.getByRole('heading', { name: 'Known limitations' })).toBeVisible()
  await expect(outcome).toContainText('pre-generated analyses')
  const actions = (await page
    .locator('main header a')
    .filter({ hasText: /Explore sample errors|Try the demo|Live project|Source code/ })
    .first()
    .boundingBox())!
  const limits = (await outcome.getByRole('heading', { name: 'Known limitations' }).boundingBox())!
  expect(actions.y).toBeLessThan(limits.y)
  const example = page.locator('[data-example]')
  await expect(example.getByRole('heading', { name: 'One error in, one explanation out' })).toBeVisible()
  await expect(example.locator('ol li')).toHaveCount(4)
})

test('writeups: listed on the writeups page, own pages, linked from case studies', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: `All ${notes.length} writeups` }).click()
  await expect(page).toHaveURL(/\/writeups$/)
  await expect(page.locator('main li').filter({ has: page.locator('a[href^="/writeups/"]') })).toHaveCount(notes.length)
  await page
    .getByRole('link', { name: /The race condition in SkillMatch/ })
    .first()
    .click()
  await expect(page).toHaveURL(/\/writeups\/skillmatch-attend-race-condition$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('race condition')
  await expect(page.locator('article code').first()).toBeVisible()
  await page.getByRole('link', { name: /Case study/ }).click()
  await expect(page).toHaveURL(/\/work\/skillmatch$/)
  await expect(page.getByRole('link', { name: /Writeup from this project/ })).toHaveAttribute(
    'href',
    '/writeups/skillmatch-attend-race-condition',
  )
})

test('a case study reads what it is, how it works, what I built, the code, then the screens', async ({ page }) => {
  await page.goto('/work/skillmatch')
  const y = async (locator: ReturnType<typeof page.locator>) => (await locator.boundingBox())!.y
  const order = [
    await y(page.locator('#what')),
    await y(page.locator('#works')),
    await y(page.locator('#built')),
    await y(page.locator('#code')),
    await y(page.locator('#media')),
    await y(page.locator('#outcome')),
  ]
  expect(order).toEqual([...order].sort((a, b) => a - b))
  // Copy link is a utility, so it sits beside the breadcrumb, above the title and away from the actions.
  const copy = (await page.getByRole('button', { name: 'Copy link' }).boundingBox())!
  const title = (await page.getByRole('heading', { level: 1 }).boundingBox())!
  const breadcrumb = (await page.getByRole('navigation', { name: 'breadcrumb' }).boundingBox())!
  expect(copy.y + copy.height).toBeLessThan(title.y)
  expect(Math.abs(copy.y + copy.height / 2 - (breadcrumb.y + breadcrumb.height / 2))).toBeLessThan(12)
})

test('every case study lists a table-of-contents entry for each of its sections, and the reverse', async ({
  request,
}) => {
  for (const project of projects) {
    const html = await (await request.get(`/work/${project.slug}`)).text()
    const sections = caseStudySections(project)
    for (const { id } of sections) {
      expect(html, `${project.slug} section #${id}`).toContain(`id="${id}"`)
      expect(html, `${project.slug} contents link #${id}`).toContain(`href="#${id}"`)
    }
    // Nothing is rendered that the list does not know about.
    const rendered = [
      'what',
      'why',
      'example',
      'walkthrough',
      'decisions',
      'works',
      'built',
      'feedback',
      'code',
      'run',
      'tests',
      'benchmarks',
      'media',
      'outcome',
    ]
    // Behind a sign-in the walkthrough leads the page above the contents list, so the list leaves it out.
    const leads = project.walkthrough && project.access?.kind === 'account'
    const present = rendered.filter((id) => html.includes(`<section id="${id}"`) && !(leads && id === 'walkthrough'))
    expect(present.sort(), project.slug).toEqual(sections.map((section) => section.id).sort())
  }
})

test('a case study header has one filled action, the source link beside it, and the writeup at the end', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/work/signaldesk')
  const header = page.locator('main header')
  const filled = header.locator('a').filter({
    has: page.locator('xpath=self::*[contains(@class,"bg-foreground")]'),
  })
  await expect(filled).toHaveCount(1)
  await expect(filled).toHaveText(/Try the demo/)
  const demo = (await filled.boundingBox())!
  const source = (await header.getByRole('link', { name: /Source code/ }).boundingBox())!
  expect(source.x).toBeGreaterThan(demo.x + demo.width)
  expect(Math.abs(source.y + source.height / 2 - (demo.y + demo.height / 2))).toBeLessThan(6)
  // The writeup is a card after the last section, not a header link.
  await expect(header.getByRole('link', { name: /writeup/i })).toHaveCount(0)
  const writeups = page.getByRole('link', { name: /Writeup from this project/ })
  await expect(writeups).toHaveCount(2)
  const outcome = (await page.locator('#outcome').boundingBox())!.y
  for (const writeup of await writeups.all()) {
    expect((await writeup.boundingBox())!.y).toBeGreaterThan(outcome)
  }
})

test('the projects page lists the featured project first', async ({ page }) => {
  await page.goto('/projects')
  await expect(page.locator('[data-project-card]').first()).toContainText(featuredProject.name)
})

test('a project with several writeups links to each of them', async ({ page }) => {
  await page.goto('/work/network-growth-assistant')
  await expect(page.getByRole('link', { name: /Writeup from this project/ })).toHaveCount(2)
})

test('a page whose code fails to load shows a reload prompt, not a blank site', async ({ page }) => {
  await page.route(/\/assets\/ContactPage-[\w-]+\.js$/, (route) => route.abort())
  await page.goto('/resume')
  await page.waitForLoadState('networkidle')
  await page
    .locator('#contact')
    .getByRole('link', { name: /Let.s talk/ })
    .click()
  await expect(page.getByRole('heading', { name: "This page didn't load." })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Reload the page' })).toBeVisible()
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible()

  await page.getByRole('button', { name: 'Search portfolio' }).click()
  await page.getByRole('option', { name: 'Resume', exact: true }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Resume' })).toBeVisible()
  await expect(page.locator('[data-resume-name]')).toHaveText('Shervin Babaei')
})

test('a slow page keeps the current page on screen, then shows the new one', async ({ page }) => {
  // The Contact page’s code is held until 1.5 s after the click.
  let release = () => {}
  const clicked = new Promise<void>((resolve) => (release = resolve))
  await page.route(/\/assets\/ContactPage-[\w-]+\.js$/, async (route) => {
    await clicked
    await new Promise((resolve) => setTimeout(resolve, 1500))
    await route.continue()
  })
  await page.goto('/writeups')
  await expect(page.getByRole('heading', { level: 1, name: 'Writing' })).toBeVisible()
  await hydrated(page)
  await page
    .locator('#contact')
    .getByRole('link', { name: /Let.s talk/ })
    .click()
  release()
  await expect(page.getByRole('heading', { level: 1, name: 'Writing' })).toBeVisible()
  await expect(page.locator('[aria-label="Loading page"]')).toHaveCount(0)

  await expect(page).toHaveURL(/\/contact$/, { timeout: 5000 })
  await expect(page.getByRole('heading', { level: 1, name: /Hiring, or have a problem worth solving/ })).toBeVisible()
})

test('if the current page’s code cannot load, the prerendered page stays readable', async ({ page }) => {
  await page.route(/\/assets\/ResumePage-[\w-]+\.js$/, (route) => route.abort())
  await page.goto('/resume')
  await page.waitForLoadState('networkidle')
  await expect(page.getByRole('heading', { level: 1, name: 'Resume' })).toBeVisible()
  await expect(page.locator('[data-resume-name]')).toHaveText('Shervin Babaei')
  await expect(page.getByRole('heading', { name: 'Projects' })).toBeVisible()
  const nav = page.getByRole('navigation', { name: 'Main navigation' })
  await expect(nav.getByRole('link', { name: 'Projects', exact: true })).toHaveAttribute('href', '/projects')
})

test('the first load does not download the SEO data chunk', async ({ page }) => {
  const seoRequests: string[] = []
  page.on('request', (request) => {
    if (/\/assets\/seo-[\w-]+\.js$/.test(request.url())) seoRequests.push(request.url())
  })
  await page.goto('/resume')
  await page.waitForLoadState('networkidle')
  expect(seoRequests).toEqual([])
})

test('Ctrl+K opens the search palette and jumps to a project', async ({ page }) => {
  await page.goto('/')
  // Wait for hydration so the key listener is attached.
  await page.waitForLoadState('networkidle')
  await page.keyboard.press('Control+k')
  const dialog = page.getByRole('dialog', { name: 'Search portfolio' })
  await expect(dialog).toBeVisible()
  await page.keyboard.type('ThinkBoard')
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/\/work\/thinkboard$/)
})

test('screenshots are served as AVIF to browsers that support it', async ({ page }) => {
  await page.goto('/work/thinkboard')
  const source = page.locator('#media picture source[type="image/avif"]').first()
  await expect(source).toHaveAttribute('srcset', /thinkboard-wordmark(-480)?\.avif\?v=2/)
  const avif = await page.request.get('/projects/thinkboard-wordmark.avif')
  expect(avif.status()).toBe(200)
  expect(avif.headers()['content-type']).toContain('image/avif')
})

test('the resume keeps the PDF’s navy ink on white, even when the dark theme is on screen', async ({ browser }) => {
  const context = await browser.newContext()
  await context.addInitScript(() => localStorage.setItem('color-scheme', 'dark'))
  const page = await context.newPage()
  await page.goto('/resume')
  await page.waitForLoadState('networkidle')
  await page.emulateMedia({ media: 'print' })
  // The page fades colours over 250ms when the theme changes, so wait for it to settle.
  await expect
    .poll(() =>
      page.evaluate(() => ({
        heading: getComputedStyle(document.querySelector('[data-resume-name]')!).color,
        page: getComputedStyle(document.documentElement).backgroundColor,
      })),
    )
    .toEqual({ heading: 'rgb(21, 40, 59)', page: 'rgb(255, 255, 255)' })
  await context.close()
})

test('a page whose code 404s once recovers with an automatic reload', async ({ page }) => {
  let requests = 0
  await page.route(/\/assets\/ResumePage-[\w-]+\.js$/, (route) => {
    requests += 1
    // The browser reuses the failed preload for the import, so one page load makes one request.
    return requests === 1 ? route.fulfill({ status: 404, body: 'Not found' }) : route.continue()
  })
  await page.goto('/resume')
  // Wait for the reload's request, then for the reloaded page to settle.
  await expect.poll(() => requests).toBeGreaterThanOrEqual(2)
  await page.waitForLoadState('networkidle')
  // Only a hydrated page can flip the theme, so this proves the reload fixed it.
  await page.getByRole('button', { name: 'Switch to dark theme' }).click()
  await expect(page.getByRole('button', { name: 'Switch to light theme' })).toBeVisible()
  expect(requests).toBe(2)
})

test('a missing page file reloads at most once instead of looping', async ({ page }) => {
  // Count page loads, not requests for the file: a browser may fetch it twice per load (preload link and import()).
  let loads = 0
  page.on('framenavigated', (frame) => {
    if (frame === page.mainFrame()) loads += 1
  })
  await page.route(/\/assets\/ResumePage-[\w-]+\.js$/, (route) => route.fulfill({ status: 404, body: 'Not found' }))
  await page.goto('/resume')
  await page.waitForLoadState('networkidle')
  await page.waitForTimeout(1500)
  await expect(page.getByRole('heading', { level: 1, name: 'Resume' })).toBeVisible()
  await expect(page.locator('[data-resume-name]')).toHaveText('Shervin Babaei')
  // The original load plus one reload; a loop would keep growing this.
  expect(loads).toBe(2)
})

test('clicking a screenshot opens a viewer on the same page with every screenshot to click through', async ({
  page,
}) => {
  let popups = 0
  page.on('popup', () => (popups += 1))
  const shots = projects.find((project) => project.slug === 'skillmatch')!.screenshots!.length
  await page.goto('/work/skillmatch')
  await page.waitForLoadState('networkidle')
  await page
    .locator('#media')
    .getByRole('button', { name: /Enlarge screenshot/ })
    .first()
    .click()

  const viewer = page.getByRole('dialog')
  await expect(viewer).toBeVisible()
  await expect(page).toHaveURL(/\/work\/skillmatch$/)
  expect(popups).toBe(0)
  await expect(viewer.getByRole('list', { name: 'All screenshots' }).getByRole('button')).toHaveCount(shots)
  await expect(viewer.getByText(new RegExp(`^1 of ${shots}`))).toBeVisible()

  // The magnifier: buttons, a percentage, and keys. Zoom out and fit are disabled until the picture is magnified.
  const readout = viewer.getByRole('status')
  await expect(readout).toHaveText('100%')
  await expect(viewer.getByRole('button', { name: 'Zoom out' })).toBeDisabled()
  await viewer.getByRole('button', { name: 'Zoom in' }).click()
  await expect(readout).not.toHaveText('100%')
  await expect(viewer.getByRole('button', { name: 'Zoom out' })).toBeEnabled()
  await viewer.getByRole('button', { name: 'Fit to window' }).click()
  await expect(readout).toHaveText('100%')
  await page.keyboard.press('+')
  await expect(readout).not.toHaveText('100%')
  await page.keyboard.press('0')
  await expect(readout).toHaveText('100%')

  await viewer.getByRole('button', { name: /Show screenshot 2/ }).click()
  await expect(viewer.getByText(new RegExp(`^2 of ${shots}`))).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(viewer.getByText(new RegExp(`^3 of ${shots}`))).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(viewer).toBeHidden()
})

test('form field outlines are at least 3:1 against the page and the card, in light and dark', async ({ browser }) => {
  for (const theme of ['light', 'dark']) {
    const context = await browser.newContext()
    await context.addInitScript((value) => localStorage.setItem('color-scheme', value), theme)
    const page = await context.newPage()
    await page.goto('/contact')
    await page.waitForLoadState('networkidle')
    const ratios = await page.evaluate(() => {
      const rgb = (value: string) => (value.match(/\d+(\.\d+)?/g) ?? []).slice(0, 3).map(Number)
      const luminance = (value: string) => {
        const [r, g, b] = rgb(value).map((channel) => {
          const v = channel / 255
          return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
        })
        return 0.2126 * r + 0.7152 * g + 0.0722 * b
      }
      const ratio = (a: string, b: string) => {
        const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
        return (hi + 0.05) / (lo + 0.05)
      }
      // Resolve a token to an rgb() string by painting it on a probe element.
      const resolve = (token: string) => {
        const probe = document.createElement('span')
        probe.style.color = `var(${token})`
        document.body.append(probe)
        const color = getComputedStyle(probe).color
        probe.remove()
        return color
      }
      const field = document.querySelector('#contact-email') as HTMLElement
      const border = getComputedStyle(field).borderTopColor
      // The outline sits between the field's own fill and the form card, so check against both.
      return {
        field: ratio(border, getComputedStyle(field).backgroundColor),
        card: ratio(border, resolve('--color-surface')),
      }
    })
    expect(ratios.field, `${theme} against the field`).toBeGreaterThanOrEqual(3)
    expect(ratios.card, `${theme} against a card`).toBeGreaterThanOrEqual(3)
    await context.close()
  }
})

test('accent colours are at least 4.5:1 on the page and both card fills, in light and dark', async ({ browser }) => {
  for (const theme of ['light', 'dark']) {
    const context = await browser.newContext()
    await context.addInitScript((value) => localStorage.setItem('color-scheme', value), theme)
    const page = await context.newPage()
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    const ratios = await page.evaluate(() => {
      const rgb = (value: string) => (value.match(/\d+(\.\d+)?/g) ?? []).slice(0, 3).map(Number)
      const luminance = (value: string) => {
        const [r, g, b] = rgb(value).map((channel) => {
          const v = channel / 255
          return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
        })
        return 0.2126 * r + 0.7152 * g + 0.0722 * b
      }
      const ratio = (a: string, b: string) => {
        const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
        return (hi + 0.05) / (lo + 0.05)
      }
      // Resolve a token to an rgb() string by painting it on a probe element.
      const resolve = (token: string) => {
        const probe = document.createElement('span')
        probe.style.color = `var(${token})`
        document.body.append(probe)
        const color = getComputedStyle(probe).color
        probe.remove()
        return color
      }
      const accents = ['--color-primary', '--color-harbour', '--color-brass', '--color-text-muted']
      const surfaces = ['--color-canvas', '--color-surface', '--color-surface-hover']
      return accents.flatMap((accent) =>
        surfaces.map((surface) => ({ accent, surface, ratio: ratio(resolve(accent), resolve(surface)) })),
      )
    })
    for (const { accent, surface, ratio } of ratios) {
      expect(ratio, `${theme} ${accent} on ${surface}`).toBeGreaterThanOrEqual(4.5)
    }
    await context.close()
  }
})

test('the contact form checks a field when you leave it, but stays quiet about empty ones', async ({ page }) => {
  await page.goto('/contact')
  await page.waitForLoadState('networkidle')
  const email = page.locator('#contact-email')
  await email.focus()
  await page.locator('#contact-name').focus()
  await expect(page.locator('#contact-email-error')).toHaveCount(0)
  await email.fill('not-an-email')
  await page.locator('#contact-name').focus()
  await expect(page.locator('#contact-email-error')).toHaveText("That email address doesn't look right.")
  await email.fill('me@company.com')
  await expect(page.locator('#contact-email-error')).toHaveCount(0)
})

test('a case study opens with the problem, my part, the key decision, and evidence, and states the result once', async ({
  page,
}) => {
  await page.goto('/work/signaldesk')
  const facts = page.getByLabel('At a glance')
  const labels = await facts.locator('dt').allInnerTexts()
  expect(labels).toEqual(['Problem', 'My part', 'Key decision', 'Evidence'])
  // The result is said once, in Outcome, rather than in the glance row as well.
  await expect(facts).not.toContainText('332 automated tests')
  await expect(page.locator('#outcome')).toContainText('332 automated tests')
  await expect(page.locator('#why')).toHaveCount(0)
})

test('SignalDesk shows one real story comparison right after its introduction, and what its tests prove', async ({
  page,
}) => {
  await page.goto('/work/signaldesk')
  const example = page.locator('#example')
  await expect(example.getByRole('heading', { name: 'One story, compared' })).toBeVisible()
  await expect(example).toContainText('The Microsoft outage: 12 reports from 9 outlets')
  // Why a figure only one outlet reports is not counted as a contradiction.
  await expect(example.getByRole('heading', { name: 'The rule' })).toBeVisible()
  await expect(example).toContainText('disputed only when two or more outlets make it')
  await expect(example.getByRole('img').first()).toHaveAttribute('alt', /where outlets differ/i)
  // It follows the introduction, and the read-only demo is still the first action.
  expect((await example.boundingBox())!.y).toBeGreaterThan((await page.locator('#what').boundingBox())!.y)
  await expect(page.locator('main header a').first()).toHaveText(/Try the demo/)
  await expect(page.locator('#tests li')).toHaveCount(4)
})

test('the 404 page and the resume page offer a way onward', async ({ page }) => {
  await page.goto('/no-such-page')
  const onward = page.getByRole('navigation', { name: 'Where to go instead' })
  await expect(onward.getByRole('link')).toHaveCount(4)
  await expect(onward.getByRole('link', { name: 'Read the writeups' })).toHaveAttribute('href', '/writeups')

  await page.goto('/resume')
  await expect(page.getByRole('link', { name: 'See the work behind it' })).toHaveAttribute('href', '/projects')
})

test('a case study states its key result in plain words', async ({ page }) => {
  await page.goto('/work/skillmatch')
  await expect(page.locator('#outcome')).toContainText('Shipped registration, reviews and workshop publishing')
})

test('Projects is marked as the current page on the projects page and on a case study', async ({ page }) => {
  for (const path of ['/projects', '/work/skillmatch']) {
    await page.goto(path)
    const nav = page.getByRole('navigation', { name: 'Main navigation' })
    await expect(nav.getByRole('link', { name: 'Projects', exact: true })).toHaveAttribute('aria-current', 'page')
  }
})

test('the old left-hand trace rail is gone', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('navigation', { name: /trace/i })).toHaveCount(0)
})

test('the header marks the section you are reading and shows scroll progress', async ({ page }) => {
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  const nav = page.getByRole('navigation', { name: 'Main navigation' })
  const progress = page.locator('header [data-slot="progress"]')

  await expect(nav.locator('[aria-current]')).toHaveCount(0)
  await expect(progress).toHaveAttribute('data-progress', '0')

  await page.evaluate(() => document.getElementById('about')!.scrollIntoView())
  await expect(nav.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'location')
  expect(Number(await progress.getAttribute('data-progress'))).toBeGreaterThan(0)

  await page.evaluate(() => document.getElementById('contact')!.scrollIntoView())
  await expect(nav.locator('[aria-current]')).toHaveCount(0)

  await page.goto('/resume')
  await hydrated(page)
  await expect(nav.locator('[aria-current]')).toHaveCount(0)
})

test('canonical, og:url and share images use the custom domain', async ({ request }) => {
  const html = await (await request.get('/')).text()
  expect(html).toContain('<link rel="canonical" href="https://shervin-babaei.me/"')
  expect(html).toContain('<meta property="og:url" content="https://shervin-babaei.me/"')
  expect(html).toContain('<meta property="og:image" content="https://shervin-babaei.me/og/home.png"')
  expect(html).toContain('<meta name="twitter:image" content="https://shervin-babaei.me/og/home.png"')
  expect(html).not.toContain('shervinbabaei.vercel.app')
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('<loc>https://shervin-babaei.me/</loc>')
  expect(sitemap).not.toContain('shervinbabaei.vercel.app')
})

test('reduced motion: no infinite animations keep running on the home page', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  const running = await page.evaluate(() =>
    document
      .getAnimations()
      .filter((animation) => animation.effect?.getComputedTiming().iterations === Infinity)
      .map((animation) => animation.id || 'unnamed'),
  )
  expect(running).toEqual([])
})

test('projects page shows every project as a picture-first card and filters by metadata', async ({ page }) => {
  await page.goto('/projects')
  await hydrated(page)
  // Every project is on the page once.
  await expect(page.locator('[data-project-card]')).toHaveCount(projects.length)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Projects')
  const main = page.getByRole('region', { name: 'Featured projects' })
  await expect(main.locator('h2')).toHaveText([
    featuredProject.name,
    ...flagshipProjects.filter((project) => project !== featuredProject).map((project) => project.name),
  ])
  const more = page.getByRole('region', { name: /More projects/ })
  await expect(more.getByRole('heading', { level: 2 })).toHaveText(`More projects · ${listedProjects.length}`)
  await expect(more.locator('h3')).toHaveText(listedProjects.map((project) => project.name))
  for (const project of listedProjects) {
    await expect(more.getByRole('link', { name: `${project.name} case study` })).toHaveAttribute(
      'href',
      `/work/${project.slug}`,
    )
    await expect(more).toContainText(project.tagline)
  }
  await expect(more).toContainText('Hackathon · March 2026')
  await expect(more).toContainText('Top 6 of 36')
  const earlier = page.getByRole('region', { name: /Earlier projects/ })
  for (const project of earlierProjects)
    await expect(earlier.getByRole('link', { name: `${project.name} case study` })).toHaveAttribute(
      'href',
      `/work/${project.slug}`,
    )
  await expect(page.getByRole('link', { name: /View more on GitHub/ })).toHaveAttribute('href', /github\.com/)
  // Filters cover All, Full-stack, Developer tools, Team projects and Course projects, with live counts.
  const filters = page.getByRole('group', { name: 'Filter projects' })
  await expect(filters.getByRole('button')).toHaveText([
    /All 10/,
    /Full-stack 6/,
    /Developer tools 3/,
    /Team projects 4/,
    /Course projects 2/,
  ])
  const count = page.getByRole('status').filter({ hasText: 'Showing' })
  // With no filter active, the count stays available to screen readers but takes no visible space.
  await expect(count).toContainText('Showing all 10 projects.')
  await expect(count).toHaveClass(/sr-only/)
  await filters.getByRole('button', { name: /Full-stack/ }).click()
  await expect(count).toContainText('Showing 6 of 10 projects in full-stack.')
  await expect(count).not.toHaveClass(/sr-only/)
  await filters.getByRole('button', { name: /Developer tools/ }).click()
  await expect(count).toContainText('Showing 3 of 10 projects in developer tools.')
  await filters.getByRole('button', { name: /Team projects/ }).click()
  await expect(count).toContainText('Showing 4 of 10 projects in team projects.')
  await expect(page.locator('[data-project-card]')).toHaveCount(4)
  await expect(page.locator('[data-project-card]').filter({ hasText: 'Tu-Do' })).toBeVisible()
  await expect(page.locator('[data-project-card]').filter({ hasText: 'Traceback' })).toHaveCount(0)
  await page.getByRole('button', { name: /Reset/ }).click()
  await expect(page.locator('[data-project-card]')).toHaveCount(projects.length)
  await expect(count).toHaveClass(/sr-only/)
  // Every card follows the same order: cover, category and date, name, role, summary, tools, links.
  const lead = page.locator('[data-project-card]').filter({ hasText: featuredProject.name }).first()
  const top = async (locator: ReturnType<typeof lead.locator>) => (await locator.boundingBox())!.y
  const image = lead.locator('img').first()
  const heading = lead.getByRole('heading', { name: featuredProject.name })
  const meta = lead.locator('p.font-mono').first()
  const tagline = lead.getByText(featuredProject.tagline, { exact: true })
  const tools = lead.getByRole('list', { name: `${featuredProject.name} main tools` })
  const link = lead.getByRole('link', { name: `${featuredProject.name} case study` })
  expect(await top(image)).toBeLessThan(await top(meta))
  expect(await top(meta)).toBeLessThan(await top(heading))
  expect(await top(heading)).toBeLessThan(await top(tagline))
  expect(await top(tagline)).toBeLessThan(await top(tools))
  expect(await top(tools)).toBeLessThan(await top(link))
})

test('projects can be narrowed by tech stack with a multi-select menu', async ({ page }) => {
  await page.goto('/projects')
  await hydrated(page)
  const trigger = page.getByRole('button', { name: /^Stack/ })
  await trigger.click()
  await expect(page.getByRole('menu')).toBeVisible()
  await page.getByRole('menuitemcheckbox', { name: /Python/ }).click()
  const count = page.getByRole('status').filter({ hasText: 'Showing' })
  await expect(trigger).toHaveText('Stack: Python')
  await expect(count).toContainText('Showing 3 of 10 projects using Python.')
  await expect(page).toHaveURL(/\/projects\?stack=Python$/)
  // Selecting a second stack narrows to the projects that use both.
  await page.getByRole('menuitemcheckbox', { name: /React/ }).click()
  await expect(trigger).toHaveText('Stack: React +1')
  await expect(count).toContainText('Showing 2 of 10 projects using React and Python.')
  await expect(page).toHaveURL(/\/projects\?stack=React&stack=Python$/)
  await expect(page.locator('[data-project-card] h2, [data-project-card] h3')).toHaveText(['Traceback', 'SignalDesk'])
  await page.keyboard.press('Escape')
  await expect(page.getByRole('menu')).toHaveCount(0)
  await expect(trigger).toBeFocused()
  // Each chosen stack is listed as a chip that removes it on its own.
  const chips = page.getByRole('list', { name: 'Selected tech stacks' })
  await expect(chips.getByRole('button')).toHaveText([/React/, /Python/])
  await chips.getByRole('button', { name: 'Remove React from the stack filter' }).click()
  await expect(trigger).toHaveText('Stack: Python')
  await expect(count).toContainText('Showing 3 of 10 projects using Python.')
  await expect(page).toHaveURL(/\/projects\?stack=Python$/)
  await page.getByRole('button', { name: /Reset/ }).click()
  await expect(trigger).toHaveText('Stack')
  await expect(page.locator('[data-project-card]')).toHaveCount(projects.length)
  await expect(count).toHaveClass(/sr-only/)
  await expect(page).not.toHaveURL(/stack=/)
})

test('a filtered project link can be shared, and Back from a project keeps the filters', async ({ page }) => {
  // Old shared links use the former filter name: course projects that use Node.js.
  await page.goto('/projects?filter=experiments&stack=Node.js')
  await hydrated(page)
  const count = page.getByRole('status').filter({ hasText: 'Showing' })
  await expect(count).toContainText('Showing 1 of 10 projects in course projects using Node.js.')
  await expect(
    page.getByRole('group', { name: 'Filter projects' }).getByRole('button', { name: /Course projects/ }),
  ).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByRole('button', { name: /^Stack/ })).toHaveText('Stack: Node.js')
  // Unknown values in the address fall back to the full list.
  await page.goto('/projects?filter=unknown&stack=Nowhere')
  await hydrated(page)
  await expect(page.locator('[data-project-card]')).toHaveCount(projects.length)
  await expect(count).toHaveClass(/sr-only/)
  // Narrowing to team projects, opening one, then going Back restores the same view.
  await page
    .getByRole('group', { name: 'Filter projects' })
    .getByRole('button', { name: /Team projects/ })
    .click()
  await expect(page).toHaveURL(/\/projects\?filter=team$/)
  await page.getByRole('link', { name: 'Tu-Do case study' }).click()
  await expect(page).toHaveURL(/\/work\/tu-do$/)
  await page.goBack()
  await expect(page).toHaveURL(/\/projects\?filter=team$/)
  await expect(page.locator('[data-project-card]')).toHaveCount(4)
  await expect(count).toContainText('Showing 4 of 10 projects in team projects.')
})

test('toolkit links on About open the matching filtered projects', async ({ page }) => {
  await page.goto('/about')
  await hydrated(page)
  const tools = page.locator('#tools')
  const react = tools.getByRole('link', { name: 'React: show projects that use it' })
  await expect(react).toHaveAttribute('href', '/projects?stack=React')
  // A tool used by fewer than two projects is listed but not linked to the stack filter.
  await expect(tools.getByRole('link', { name: /Tailwind CSS/ })).toHaveCount(0)
  await expect(tools.getByRole('link', { name: /Playwright/ })).toHaveCount(0)
  await react.click()
  await expect(page).toHaveURL(/\/projects\?stack=React$/)
  await expect(page.getByRole('status').filter({ hasText: 'Showing' })).toContainText(
    'Showing 7 of 10 projects using React.',
  )
})

test('home featured work and every projects card use the wordmark image from the case study', async ({ page }) => {
  for (const project of projects) {
    const hero = project.screenshots?.[0]
    expect(project.cover, project.slug).toEqual({ src: hero?.src, alt: hero?.alt })
    expect(project.cover?.src, project.slug).toMatch(/-wordmark\.webp$/)
  }
  await page.goto('/')
  const homeCovers = page.locator('#work img')
  await expect(homeCovers).toHaveCount(3)
  await expect(homeCovers.first()).toHaveAttribute('src', `${featuredProject.cover!.src}?v=2`)
  await expect(homeCovers.first()).toHaveAttribute('srcset', /traceback-wordmark-480\.webp\?v=2 480w/)
  await expect(homeCovers.first()).toHaveAttribute('srcset', /traceback-wordmark\.webp\?v=2 1600w/)
  await page.goto('/projects')
  const cardCovers = page.locator('[data-project-card] img')
  await expect(cardCovers).toHaveCount(projects.length)
  // A code preview is only a fallback; it must not draw over a project's cover.
  await expect(page.locator('[data-project-card] [data-card-preview]')).toHaveCount(0)
  expect(await cardCovers.evaluateAll((images) => images.map((image) => image.getAttribute('src')).sort())).toEqual(
    projects.map((project) => `${project.cover!.src}?v=2`).sort(),
  )
  const cover = await page.request.get(featuredProject.cover!.src)
  expect(cover.status()).toBe(200)
  expect(cover.headers()['content-type']).toBe('image/webp')
})

test('on a phone the projects page filters and keeps every project card inside the screen', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/projects')
  await hydrated(page)
  const filters = page.getByRole('group', { name: 'Filter projects' })
  await filters.getByRole('button', { name: /Course projects/ }).click()
  const count = page.getByRole('status').filter({ hasText: 'Showing' })
  await expect(count).toContainText('Showing 2 of 10 projects in course projects.')
  await expect(page.getByRole('link', { name: 'Jinterest case study' })).toBeVisible()
  await filters.getByRole('button', { name: /All/ }).click()
  await expect(count).toHaveClass(/sr-only/)
  await expect(page.getByRole('heading', { name: featuredProject.name })).toBeVisible()
  // The stack menu stays inside the screen when opened on a phone.
  await page.getByRole('button', { name: /^Stack/ }).click()
  const menu = page.getByRole('menu')
  await expect(menu).toBeVisible()
  const box = (await menu.boundingBox())!
  expect(box.x).toBeGreaterThanOrEqual(0)
  expect(box.y).toBeGreaterThanOrEqual(0)
  expect(box.x + box.width).toBeLessThanOrEqual(390)
  expect(box.y + box.height).toBeLessThanOrEqual(844)
})

test('on a phone a case study keeps the story open, folds only the reference blocks, and has an act nav', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/work/skillmatch')
  await hydrated(page)
  // The narrative sections are open from the start, with no tap needed.
  await expect(page.locator('#what-body')).toBeVisible()
  await expect(page.locator('#built-body')).toBeVisible()
  await expect(page.locator('#outcome-body')).toBeVisible()
  await expect(page.getByRole('button', { name: 'What I built' })).toHaveCount(0)
  // Only the heavy reference sections fold behind a button.
  const code = page.getByRole('button', { name: 'The code' })
  await expect(code).toHaveAttribute('aria-expanded', 'false')
  await expect(page.locator('#code-body')).toBeHidden()
  await code.click()
  await expect(code).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('#code-body')).toBeVisible()
  // The sticky act nav jumps to each part of the page.
  const nav = page.getByRole('navigation', { name: 'On this page' })
  await expect(nav.getByRole('link')).toHaveText(['Overview', 'Build', 'Proof'])
  await nav.getByRole('link', { name: 'Proof' }).click()
  await expect(page).toHaveURL(/#media$/)
  // A direct link to a folded section opens it.
  await page.goto('/work/skillmatch#code')
  await hydrated(page)
  await expect(page.getByRole('button', { name: 'The code' })).toHaveAttribute('aria-expanded', 'true')
  // On a wide screen the sections are always open and keep their plain headings.
  await page.setViewportSize({ width: 1280, height: 900 })
  await expect(page.locator('#code-body')).toBeVisible()
  await expect(code).toBeHidden()
})

test('writeups are listed newest first, grouped by month, with subject filters and no cumulative minutes', async ({
  page,
}) => {
  await page.goto('/writeups')
  await hydrated(page)
  const totals = page.getByLabel('Totals')
  await expect(totals.locator('dd').first()).toHaveText(String(notes.length))
  await expect(totals.locator('dt').first()).toHaveText('writeups')
  await expect(totals).not.toContainText('minutes')
  const cards = page.locator('main li a[href^="/writeups/"]')
  await expect(cards).toHaveCount(notes.length)
  await expect(cards.first()).toHaveAttribute('href', `/writeups/${notes[0].slug}`)
  const months = await page.locator('main section h2').allInnerTexts()
  expect(months.length).toBeGreaterThan(0)
  expect(months.every((month) => /^[A-Z][a-z]+ \d{4}$/.test(month))).toBe(true)
  // Subject filters replace project-name topic controls.
  const filters = page.getByRole('group', { name: 'Filter by subject' })
  await expect(filters.getByRole('button')).toHaveCount(6)
  await filters.getByRole('button', { name: /Backend/ }).click()
  await expect(page).toHaveURL(/\?subject=Backend/)
  await expect(page.getByRole('status').filter({ hasText: 'Showing' })).toContainText('about Backend')
  const shown = await cards.count()
  expect(shown).toBeGreaterThan(0)
  expect(shown).toBeLessThan(notes.length)
  await filters.getByRole('button', { name: /All/ }).click()
  await expect(cards).toHaveCount(notes.length)
  // The sort menu orders the list by read time, and the choice stays in the address bar.
  const longest = [...notes].sort((a, b) => b.minutes - a.minutes)[0]
  await page.getByRole('button', { name: /Sort:/ }).click()
  await page.getByRole('menuitemradio', { name: 'Longest read' }).click()
  await expect(page).toHaveURL(/\?sort=longest/)
  await expect(page.getByRole('status').filter({ hasText: 'Showing' })).toContainText('longest read first')
  await expect(cards.first()).toHaveAttribute('href', `/writeups/${longest.slug}`)
})

test('the Contact page has every way to reach me and the form', async ({ page }) => {
  await page.goto('/')
  await page
    .locator('#contact')
    .getByRole('link', { name: /Let.s talk/ })
    .click()
  await expect(page).toHaveURL(/\/contact$/)
  await expect(page.getByRole('heading', { level: 1, name: /Hiring, or have a problem worth solving/ })).toBeVisible()
  await expect(page.getByRole('link', { name: /Connect professionally/ })).toHaveAttribute('href', /linkedin/)
  await expect(page.getByRole('heading', { name: 'Or send a message' })).toBeVisible()
  // The Contact page is already the question, so its footer is only the bottom row.
  await expect(page.locator('#contact-title')).toHaveCount(0)
})

test('each new writeup opens and is linked from its project page', async ({ page }) => {
  const pairs = [
    ['network-growth-assistant', 'fetching-links-you-dont-trust'],
    ['network-growth-assistant', 'stopping-an-ai-from-inventing-facts'],
    ['linklocker', 'sign-in-behind-a-proxy'],
    ['tu-do', 'tu-do-theme-switching-at-random'],
    ['traceback', 'engineering-with-ai-beyond-code-generation'],
    ['signaldesk', 'signaldesk-dns-rebinding-feed-guard'],
  ]
  for (const [project, note] of pairs) {
    // The project page ends with a card for each of its writeups.
    await page.goto(`/work/${project}`)
    await expect(
      page.getByRole('link', { name: /Writeup from this project/ }).and(page.locator(`[href="/writeups/${note}"]`)),
    ).toBeVisible()
    await page.goto(`/writeups/${note}`)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    expect(await page.locator('pre').count()).toBeGreaterThan(0)
  }
})

test('the Traceback writeup opens with the AI disclosure statement', async ({ page }) => {
  await page.goto('/writeups/engineering-with-ai-beyond-code-generation')
  const callout = page.locator('#note-body [data-callout]')
  await expect(callout).toBeVisible()
  await expect(callout).toHaveText(
    'I used AI to draft code, tests and docs. I chose the requirements and architecture, reviewed every change, and checked the result with tests and benchmarks.',
  )
})

test('writeups have a table of contents that jumps to a heading', async ({ page }) => {
  await page.goto('/writeups/skillmatch-attend-race-condition')
  const toc = page.getByRole('navigation', { name: 'On this page' })
  await expect(toc).toBeVisible()
  await toc.getByRole('link').nth(1).click()
  await expect(page).toHaveURL(/#.+/)
  await expect(page.locator(page.url().slice(page.url().indexOf('#')))).toBeInViewport()
  await expect(page.getByRole('button', { name: /Copy link/ })).toBeVisible()
})

test('on a phone the writeup contents nav scrolls sideways to keep the section being read in view', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/writeups/fetching-links-you-dont-trust')
  await hydrated(page)
  await page.waitForLoadState('networkidle')
  const nav = page.getByRole('navigation', { name: 'On this page' })
  const list = nav.locator('ol')
  const target = page.locator('#note-body h2').last()
  await target.evaluate((element) =>
    window.scrollBy(0, element.getBoundingClientRect().top - window.innerHeight * 0.33),
  )
  const current = nav.locator('[aria-current="location"]')
  await expect(current).toHaveCount(1)
  await expect.poll(() => list.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0)
  await expect
    .poll(async () => {
      const chip = (await current.boundingBox())!
      const row = (await list.boundingBox())!
      return chip.x >= row.x - 1 && chip.x + chip.width <= row.x + row.width + 1
    })
    .toBe(true)
})

test('on a phone the footer band stacks status, one big action and the contact links', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/about')
  await hydrated(page)
  const band = page.locator('#contact')
  await expect(band.getByText('Graduating May 2027 · Open to relocations')).toBeVisible()
  await expect(band.getByRole('link', { name: /Let.s talk/ })).toHaveAttribute('href', '/contact')
  const links = band.getByRole('list', { name: 'Profiles and resume' })
  await expect(links.getByRole('listitem')).toHaveCount(3)
  await expect(links.getByRole('link', { name: /Resume/ })).toHaveAttribute('href', '/Shervin-Babaei-Resume.pdf')
  await expect(links.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute('href', site.linkedin)
  await expect(links.getByRole('link', { name: /GitHub/ })).toHaveAttribute('href', site.github)
  await expect(band.getByRole('button', { name: 'Copy email' })).toBeVisible()
  await expect(page.getByRole('navigation', { name: 'Footer' })).toBeHidden()
})

test('back to top appears after scrolling and returns to the top', async ({ page }) => {
  await page.goto('/')
  await hydrated(page)
  const button = page.getByRole('button', { name: 'Back to top', includeHidden: true })
  await expect(button).toHaveAttribute('aria-hidden', 'true')
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight / 2))
  await expect(button).toHaveAttribute('aria-hidden', 'false')
  // At the very end the footer's own "Back to top" link takes over, so the button gets out of its way.
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  await expect(button).toHaveAttribute('aria-hidden', 'true')
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight / 2))
  await expect(button).toHaveAttribute('aria-hidden', 'false')
  await button.click()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(5)
})

test('inner page headings and their lead run the full width of the page', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  // The Writeups page shares its header row with the totals, so its text column is narrower.
  for (const [path, id, min] of [
    ['/writeups', 'writeups-index-title', 700],
    ['/projects', 'projects-title', 1100],
  ] as const) {
    await page.goto(path)
    const title = (await page.locator(`#${id}`).boundingBox())!
    const lead = (await page.locator(`#${id} + p`).boundingBox())!
    expect(title.width, path).toBeGreaterThan(min)
    expect(Math.round(lead.width), path).toBe(Math.round(title.width))
    // Large enough to read comfortably at that width.
    expect(
      await page.locator(`#${id} + p`).evaluate((el) => parseFloat(getComputedStyle(el).fontSize)),
    ).toBeGreaterThan(21)
  }
})

test('each project shows only its few main tools, all of which are in the full stack', () => {
  for (const project of projects) {
    expect(project.mainStack.length, project.slug).toBeLessThanOrEqual(6)
    expect(project.mainStack.length, project.slug).toBeGreaterThanOrEqual(Math.min(4, project.stack.length))
    for (const item of project.mainStack) expect(project.stack, `${project.slug}: ${item}`).toContain(item)
  }
})

test('the resume PDF is one click away on wide screens: in the header and in the contact section', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')
  const header = page.getByRole('banner')
  await expect(header.getByRole('link', { name: 'Download resume (PDF)' })).toHaveAttribute(
    'href',
    '/Shervin-Babaei-Resume.pdf',
  )
  await expect(page.locator('#contact').getByRole('link', { name: /Resume/ })).toHaveAttribute(
    'href',
    '/Shervin-Babaei-Resume.pdf',
  )
  const response = await page.request.get('/Shervin-Babaei-Resume.pdf')
  expect(response.ok()).toBe(true)
  expect(response.headers()['content-type']).toContain('pdf')
})

test('the home sections run work, AI workflow, writeups, about, contact', async ({ page }) => {
  await page.goto('/')
  const ids = await page.locator('section[id]').evaluateAll((els) => els.map((el) => el.id))
  expect(ids).toEqual(['home', 'work', 'writeups', 'about', 'contact'])
})

test('on a phone every project card on the projects page fits inside the screen', async ({ page }) => {
  for (const width of [360, 390]) {
    await page.setViewportSize({ width, height: 844 })
    await page.goto('/projects')
    await page.waitForLoadState('networkidle')
    const rights = await page
      .locator('[data-project-card]')
      .evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().right)))
    expect(rights.length).toBeGreaterThan(0)
    for (const right of rights) expect(right, `${width}px`).toBeLessThanOrEqual(width)
  }
})

test('about replaces the raw commit feed with selected contributions and one GitHub link', async ({ page }) => {
  await page.goto('/about')
  await page.waitForLoadState('networkidle')
  // No raw activity widget, no live commit request needed for the page to work.
  await expect(page.locator('[data-github]')).toHaveCount(0)
  await expect(page.locator('[data-commit-panel]')).toHaveCount(0)
  const pullRequests = page.locator('#pull-requests')
  await expect(pullRequests.getByRole('heading', { level: 2 })).toHaveText('Selected contributions')
  const githubLink = pullRequests.getByRole('link', { name: /View GitHub/ })
  await expect(githubLink).toHaveAttribute('href', site.github)
  await expect(githubLink).toHaveAttribute('target', '_blank')
  // Three featured pull requests, with the rest behind "Show all".
  const pulls = pullRequests.locator('[data-contribution]')
  await expect(pulls.nth(2)).toBeVisible()
  await expect(pulls.nth(3)).toBeHidden()
  const toggle = pullRequests.getByRole('button', { name: /pull requests/ })
  await expect(toggle).toHaveAccessibleName('Show all 6 pull requests')
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await toggle.click()
  await expect(pulls.nth(5)).toBeVisible()
  await expect(toggle).toHaveAccessibleName('Show fewer pull requests')
  await expect(toggle).toHaveAttribute('aria-expanded', 'true')
  await toggle.click()
  await expect(pulls.nth(3)).toBeHidden()
})

test('a visitor who scrolls before the page hydrates stays where they scrolled', async ({ page }) => {
  // Hold the app's code back so the scroll happens on the prerendered page, as on a slow phone.
  await page.route(/\/assets\/index-[\w-]+\.js$/, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 800))
    await route.continue()
  })
  await page.goto('/work/skillmatch')
  await page.evaluate(() => window.scrollTo({ top: 1500, behavior: 'instant' }))
  await hydrated(page)
  await page.waitForTimeout(300)
  expect(await page.evaluate(() => Math.round(window.scrollY))).toBe(1500)
})

test('with a mouse the custom cursor follows the pointer, reacts to what it is over, and keeps the I-beam in fields', async ({
  page,
}) => {
  await page.goto('/contact')
  await hydrated(page)
  const layer = page.locator('[data-custom-cursor]')
  await expect(layer).toBeAttached()
  const html = page.locator('html')
  // Until the mouse moves, the native arrow stays.
  await expect(html).not.toHaveClass(/custom-cursor/)
  expect(await page.evaluate(() => getComputedStyle(document.body).cursor)).not.toBe('none')

  // The page margin, away from running text (which keeps the I-beam).
  await page.mouse.move(4, 300)
  await expect(html).toHaveClass(/custom-cursor/)
  expect(await page.evaluate(() => getComputedStyle(document.body).cursor)).toBe('none')
  const dot = (await layer.locator('> div').last().locator('> div').boundingBox())!
  expect(Math.abs(dot.x + dot.width / 2 - 4)).toBeLessThan(2)
  expect(Math.abs(dot.y + dot.height / 2 - 300)).toBeLessThan(2)

  const link = page.locator('header a[href="/about"]').first()
  await link.hover()
  // A nav link is small, so the ring outlines it instead of sitting on top of it.
  await expect(layer).toHaveAttribute('data-state', 'snap')
  const box = (await link.boundingBox())!
  await expect
    .poll(async () => (await layer.locator('[class*="rounded-full"]').first().boundingBox())!.width)
    .toBeCloseTo(box.width + 8, 0)
  // Pressing fills the ring and sends a pulse out from it. (The page margin, so the press does not follow a link.)
  await page.mouse.move(4, 400)
  await page.mouse.down()
  await expect(layer).toHaveAttribute('data-pressed', '')
  await expect(layer.locator('.cursor-pulse')).toHaveCount(1)
  await page.mouse.up()
  await expect(layer).not.toHaveAttribute('data-pressed')

  const field = page.locator('textarea, input[type="email"], input[type="text"]').first()
  await field.hover()
  await expect(layer).toHaveAttribute('data-state', 'hidden')
  expect(await field.evaluate((element) => getComputedStyle(element).cursor)).toBe('text')

  // Running text gets the I-beam too, so selecting it looks as expected; the header's links still get the ring.
  const paragraph = page.locator('main p').first()
  await paragraph.hover()
  await expect(layer).toHaveAttribute('data-state', 'hidden')
  await expect(html).toHaveAttribute('data-cursor-text', '')
  expect(await paragraph.evaluate((element) => getComputedStyle(element).cursor)).toBe('text')
  await link.hover()
  await expect(layer).toHaveAttribute('data-state', 'snap')
  await expect(html).not.toHaveAttribute('data-cursor-text')

  await page.goto('/projects')
  await hydrated(page)
  await expect(layer).toBeAttached()
  await page.locator('[data-project-card] a[data-cursor="view"]').first().hover()
  await expect(layer).toHaveAttribute('data-state', 'view')
  await expect(layer.getByText('View →')).toHaveCSS('opacity', '1')

  // On a dark panel the cursor takes the dark colours, so its ring does not disappear against the black.
  await page.goto('/')
  await hydrated(page)
  await expect(layer).toBeAttached()
  await page.mouse.move(8, 8)
  await page
    .locator('#contact')
    .getByRole('link', { name: /Let.s talk/ })
    .hover()
  await expect(layer).toHaveAttribute('data-theme', 'dark')
  await link.hover()
  await expect(layer).not.toHaveAttribute('data-theme', 'dark')
})

test('project cards name the case study, and put what the live app needs in its link name', async ({ page }) => {
  await page.goto('/')
  const work = page.locator('#work')
  await expect(work.getByRole('link', { name: 'Traceback case study' })).toHaveAttribute('href', '/work/traceback')
  const demo = work.getByRole('link', {
    name: 'Explore sample errors (Traceback live app: No install: pre-generated demo analyses)',
  })
  await expect(demo).toHaveText(/Explore sample errors/)
  // The access note is not repeated as text beside the link.
  await expect(work).not.toContainText('No install')
  // The signed-in apps show a visible sign-in label; Tu-Do leads with its walkthrough.
  await expect(work.getByRole('link', { name: 'View walkthrough for Tu-Do' })).toHaveAttribute(
    'href',
    '/work/tu-do#walkthrough',
  )
  await expect(work.getByRole('link', { name: /^Sign-up required \(Tu-Do live app\)/ })).toBeVisible()
  // Each card has one pill-shaped action; the tools are plain text, not a second row of pills.
  const card = work.getByRole('heading', { name: 'Traceback' }).locator('xpath=ancestor::div[2]')
  await expect(card.getByRole('list', { name: 'Traceback main tools' })).toContainText('Python')
  expect(
    await card
      .getByRole('list', { name: 'Traceback main tools' })
      .locator('li')
      .first()
      .evaluate((el) => getComputedStyle(el).borderRadius),
  ).toBe('0px')
})

test('project cards label sign-in apps and pair walkthroughs and the lab with their projects', async ({ page }) => {
  await page.goto('/projects')
  for (const [name, label] of [
    ['SkillMatch', 'Sign-up required'],
    ['GitScribe', 'GitHub sign-in required'],
    ['LinkLocker', 'Google sign-in required'],
    ['Network Growth Assistant', 'Sign-up required'],
  ] as const) {
    const card = page
      .locator('[data-project-card]')
      .filter({ has: page.getByRole('heading', { name }) })
      .first()
    await expect(card.getByRole('link', { name: `${label} (${name} live app)` })).toBeVisible()
  }
  const nga = page.locator('[data-project-card]').filter({ hasText: 'Network Growth Assistant' }).first()
  await expect(nga.getByRole('link', { name: 'View walkthrough for Network Growth Assistant' })).toHaveAttribute(
    'href',
    '/work/network-growth-assistant#walkthrough',
  )
  const thinkboard = page.locator('[data-project-card]').filter({ hasText: 'ThinkBoard' }).first()
  await expect(thinkboard.getByRole('link', { name: 'Try the rate-limiter lab for ThinkBoard' })).toHaveAttribute(
    'href',
    '/lab',
  )
})

test('a case study behind a sign-in shows its main workflow without an account', async ({ page }) => {
  await page.goto('/work/network-growth-assistant')
  await expect(page.getByRole('heading', { name: 'See it without an account' })).toBeVisible()
  // The external app link says it needs a sign-up; the walkthrough stays first.
  await expect(page.locator('main header').getByRole('link', { name: 'Sign-up required' })).toBeVisible()
  // The account-free walkthrough is the first action, before the external app link.
  const actions = page.locator('main header a')
  await expect(actions.first()).toHaveText(/See it without an account/)
  await expect(actions.first()).toHaveAttribute('href', '#walkthrough')
})

test('SkillMatch leads with a 3-screen registration walkthrough, the team, and one pull request', async ({ page }) => {
  await page.goto('/work/skillmatch')
  await hydrated(page)
  const header = page.locator('main header')
  const built = page.locator('#built')
  await expect(built).toContainText('Three-person BCIT team with Clayton Liang and Ky Thai')
  await expect(built.getByRole('link', { name: /#70/ })).toHaveAttribute(
    'href',
    'https://github.com/ClaisaZ/IDSP-MarketPlace-FSWD/pull/70',
  )
  await header.getByRole('link', { name: /See registration in 3 screens/ }).click()
  await expect(page).toHaveURL(/#walkthrough$/)
  const walkthrough = page.locator('#walkthrough')
  await expect(walkthrough.getByRole('heading', { name: 'See registration in 3 screens' })).toBeInViewport()
  await expect(walkthrough.locator('ol > li')).toHaveCount(3)
  await expect(page.getByRole('link', { name: 'Sign-up required' })).toBeVisible()
})

test('Tu-Do names the client on its card and links every personal claim to a merged pull request', async ({ page }) => {
  await page.goto('/')
  const card = page.locator('#work').getByRole('heading', { name: 'Tu-Do' }).locator('xpath=ancestor::div[2]')
  await expect(card).toContainText('Tri-Cities Chamber of Commerce')

  // Loaded directly, the prerendered page tells the story with the client's problem, one commitment, and the proof.
  await page.goto('/work/tu-do')
  await hydrated(page)
  await expect(page.getByRole('heading', { level: 1, name: 'Tu-Do' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'The problem' })).toBeVisible()
  const walkthrough = page.locator('#walkthrough')
  await expect(walkthrough.getByRole('heading', { name: 'Follow one commitment' })).toBeVisible()
  await expect(walkthrough.locator('ol > li')).toHaveCount(4)
  const repo = 'https://github.com/Tinabcit/IDSP-3380-Group-6'
  await expect(page.getByRole('link', { name: 'Team repository' })).toHaveAttribute('href', repo)
  const built = page.locator('#built')
  for (const pr of [41, 47, 61])
    await expect(built.getByRole('link', { name: new RegExp(`PR #${pr}`) })).toHaveAttribute(
      'href',
      `${repo}/pull/${pr}`,
    )
  await expect(page.locator('#feedback')).toContainText('chamber-theme')

  // On a phone the linked walkthrough opens its section from a direct URL too.
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/work/tu-do#walkthrough')
  await hydrated(page)
  await expect(page.locator('#walkthrough').getByRole('heading', { name: 'Follow one commitment' })).toBeInViewport()
})

test('the search box has a name, and an exact project name ranks first', async ({ page }) => {
  await page.goto('/')
  await hydrated(page)
  // The Ctrl+K listener is attached after hydration, as in the other palette tests.
  await page.waitForLoadState('networkidle')
  await page.keyboard.press('Control+k')
  const input = page.getByRole('combobox', { name: 'Search projects, writing and pages' })
  await expect(input).toBeFocused()
  await input.fill('signaldesk')
  await expect(page.getByRole('option').first()).toHaveText(/^\s*SignalDesk/)
})

test('the resume header shows clickable phone, email and plain-text profile URLs, as on the PDF', async ({ page }) => {
  await page.goto('/resume')
  const header = page.locator('main header')
  await expect(header.getByRole('link', { name: '604-499-5673', exact: true })).toHaveAttribute(
    'href',
    'tel:+16044995673',
  )
  await expect(header.getByRole('link', { name: 'shervinb22@gmail.com', exact: true })).toHaveAttribute(
    'href',
    'mailto:shervinb22@gmail.com',
  )
  await expect(header.getByRole('link', { name: 'github.com/ShervinBabaei2007', exact: true })).toHaveAttribute(
    'href',
    'https://github.com/ShervinBabaei2007',
  )
  await expect(header.getByRole('link', { name: 'shervin-babaei.me', exact: true })).toHaveAttribute(
    'href',
    'https://shervin-babaei.me',
  )
  await expect(header.getByRole('link', { name: 'linkedin.com/in/shervin-babaei', exact: true })).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/shervin-babaei/',
  )
  await expect(header.getByRole('link')).toHaveText([
    '604-499-5673',
    'shervinb22@gmail.com',
    'github.com/ShervinBabaei2007',
    'shervin-babaei.me',
    'linkedin.com/in/shervin-babaei',
  ])
})

test('all three resume version cards show the same hover effect and orange cursor outline', async ({ page }) => {
  await page.goto('/resume')
  await hydrated(page)
  const layer = page.locator('[data-custom-cursor]')
  await expect(layer).toBeAttached()
  for (const variant of resumeVariants) {
    const option = page.locator(`[data-resume-option="${variant.id}"]`)
    await page.mouse.move(0, 0)
    const before = await option.evaluate((el) => getComputedStyle(el).boxShadow)
    await option.hover()
    await expect.poll(() => option.evaluate((el) => getComputedStyle(el).boxShadow)).not.toBe(before)
    const button = option.getByRole('button')
    await button.hover()
    await expect(layer).toHaveAttribute('data-state', 'snap')
    const box = (await button.boundingBox())!
    await expect
      .poll(async () => (await layer.locator('[class*="rounded-full"]').first().boundingBox())!.width)
      .toBeCloseTo(box.width + 8, 0)
  }
})

test('the Selected badge stays in the same corner of every resume version card', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/resume')
  await hydrated(page)
  const offsets: { right: number; bottom: number; height: number }[] = []
  for (const variant of resumeVariants) {
    const button = page.getByRole('button', { name: new RegExp(variant.label) })
    await button.focus()
    await page.keyboard.press('Enter')
    const card = page.locator(`[data-resume-option="${variant.id}"]`)
    const badge = card.getByText('Selected', { exact: true })
    const cardBox = (await card.boundingBox())!
    const badgeBox = (await badge.boundingBox())!
    offsets.push({
      right: Math.round(cardBox.x + cardBox.width - (badgeBox.x + badgeBox.width)),
      bottom: Math.round(cardBox.y + cardBox.height - (badgeBox.y + badgeBox.height)),
      height: Math.round(cardBox.height),
    })
  }
  for (const offset of offsets) expect(offset).toEqual(offsets[0])
})

test('with reduced motion the selected work is visible at once', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await context.newPage()
  await page.goto('/')
  await hydrated(page)
  // Nothing in the work grid waits for a scroll-in animation.
  await expect(page.locator('#work [data-reveal]')).toHaveCount(0)
  await page.locator('#work').scrollIntoViewIfNeeded()
  await expect(page.locator('#work h3').first()).toBeVisible()
  await context.close()
})

test('an unknown case study or writeup shows the 404 page inside the site shell', async ({ page }) => {
  for (const path of ['/work/no-such-project', '/writeups/no-such-writeup']) {
    await page.goto(path)
    await hydrated(page)
    await expect(page.getByRole('navigation', { name: 'Where to go instead' })).toBeVisible()
    await expect(page.getByRole('banner')).toBeVisible()
  }
})

test('Back returns to where you were on the previous page', async ({ page }) => {
  await page.goto('/projects')
  await hydrated(page)
  const link = page.locator('main').getByRole('link', { name: 'Jinterest case study' })
  await link.scrollIntoViewIfNeeded()
  const before = await page.evaluate(() => window.scrollY)
  expect(before).toBeGreaterThan(400)
  await link.click()
  await expect(page).toHaveURL(/\/work\/jinterest$/)
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(50)
  await page.goBack()
  await expect(page).toHaveURL(/\/projects$/)
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(before - 50)
})

// What this browser has saved about its visits (the persisted Zustand store), written once the page has loaded.
const visits = (page: Page) => page.evaluate(() => localStorage.getItem('visits') ?? '')

test('search lists recently viewed case studies before you type', async ({ page }) => {
  for (const slug of ['gitscribe', 'skillmatch']) {
    await page.goto(`/work/${slug}`)
    await expect.poll(() => visits(page)).toContain(`"${slug}"`)
  }
  await page.waitForLoadState('networkidle')
  await page.keyboard.press('Control+k')
  const recent = page.getByRole('group', { name: 'Recently viewed' })
  await expect(recent.getByRole('option')).toHaveText([/SkillMatch/, /GitScribe/])
  await page.getByRole('combobox', { name: 'Search projects, writing and pages' }).fill('gitscribe')
  await expect(recent).toHaveCount(0)
})

test('a writeup you have opened is marked Read on the writeup lists', async ({ page }) => {
  await page.goto('/writeups')
  await hydrated(page)
  await expect(page.locator('[data-read-tag]')).toHaveCount(0)
  await page.goto('/writeups/one-blocking-call-froze-my-bot')
  await expect.poll(() => visits(page)).toContain('one-blocking-call-froze-my-bot')
  await page.goto('/writeups')
  await hydrated(page)
  const card = page.getByRole('link', { name: /How one blocking call froze my Discord bot/ })
  await expect(card.locator('[data-read-tag]')).toHaveText(/Read/)
  await expect(page.locator('[data-read-tag]')).toHaveCount(1)
})

test('pages load only their own route code, and only the home page loads the harbour desk', async ({
  page,
  context,
}) => {
  const homeScripts: string[] = []
  page.on('request', (request) => {
    if (request.resourceType() === 'script') homeScripts.push(new URL(request.url()).pathname)
  })
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  // Give the idle callback time to run; monitoring is allowed, other pages' code is not.
  await page.waitForTimeout(1200)
  expect(homeScripts).toContain('/harbour-desk.js')
  const otherRouteChunks =
    /\/assets\/(AIWorkflow|CaseStudyPage|ProjectsPage|ResumePage|AboutPage|WriteupsIndexPage|LabPage|ContactPage|BuiltPage)-[\w-]+\.js$/
  expect(homeScripts.filter((path) => otherRouteChunks.test(path))).toEqual([])

  const other = await context.newPage()
  const otherScripts: string[] = []
  other.on('request', (request) => {
    if (request.resourceType() === 'script') otherScripts.push(new URL(request.url()).pathname)
  })
  await other.goto('/about')
  await other.waitForLoadState('networkidle')
  await other.waitForTimeout(500)
  expect(otherScripts).not.toContain('/harbour-desk.js')
  expect(otherScripts.filter((path) => otherRouteChunks.test(path))).toContainEqual(
    expect.stringMatching(/\/assets\/AboutPage-[\w-]+\.js$/),
  )
  await other.close()
})

test('How this site is built can open the home page in inspect mode', async ({ page }) => {
  await page.goto('/how-its-built')
  await hydrated(page)
  await page.getByRole('button', { name: 'Inspect the home page' }).click()
  await expect(page).toHaveURL(/\/$/)
  await expect(page.getByRole('status').filter({ hasText: 'Inspect mode' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('status').filter({ hasText: 'Inspect mode' })).toHaveCount(0)
})

test('the resume leads with a summary and skills, then experience, projects, education and open source, and reads cleanly as text', async ({
  page,
}) => {
  await page.goto('/resume')
  await expect(page.locator('main h2')).toHaveText([
    'Professional Summary',
    'Technical Skills',
    'Experience',
    'Selected Projects',
    'Education',
    'Open Source Contributions',
  ])
  await expect(page.getByRole('region', { name: 'Professional Summary' })).toContainText(
    'Developed web applications for an industry client and independent software projects using React, TypeScript, Next.js, Node.js, Python, FastAPI and PostgreSQL.',
  )
  const skills = page.getByRole('region', { name: 'Technical Skills' })
  await expect(skills).toContainText('Frontend: React, Next.js, Tailwind CSS')
  await expect(skills).toContainText(
    'Engineering & Testing: REST APIs, Database Design, pytest, Git, Vitest, Playwright, Docker, GitHub Actions (CI/CD)',
  )
  await expect(skills).toContainText('Backend: Node.js')
  await expect(skills).toContainText('GitHub Actions (CI/CD)')
  await expect(skills).not.toContainText(/pgTAP|axe/)
  const main = page.locator('main')
  await expect(main.locator('header')).toContainText(
    'Vancouver, BC | Open to relocation | Authorized to work in Canada without sponsorship',
  )
  await expect(main.locator('header')).toContainText('github.com/ShervinBabaei2007')
  await expect(main.locator('header')).toContainText('shervin-babaei.me')
  await expect(main.locator('header')).toContainText('linkedin.com/in/shervin-babaei')
  await expect(main.locator('header')).not.toContainText('Available May 2027')
  await expect(main.locator('.resume-sheet')).not.toContainText('·')
  await expect(main).toContainText('Software Developer, BCIT Industry Client Project')
  await expect(main).toContainText('authored 35 of 75 merged pull requests')
  await expect(main).toContainText('Sponsorship Platform — Tri-Cities Chamber of Commerce')
  await expect(main).toContainText('British Columbia Institute of Technology (BCIT)')
  await expect(main).toContainText('Diploma in Full-Stack Web Development | Expected May 2027')
  await expect(main).toContainText('Academic Average: 91%')
  await expect(main).toContainText('Hack the Break 2026: Top 6 of 36 teams')
  await expect(main).not.toContainText('Teammates built the contract-reading prototype')
  await expect(main).toContainText('SSRF protection for redirects and DNS rebinding')
  await expect(main).toContainText('composite foreign keys')
  await expect(main).toContainText('Open Source Contributions')
  await expect(main).toContainText(
    'Crawlee (Apify) | Merged PR #4163: Corrected lifecycle documentation describing keepAlive and stop() behaviour.',
  )
  await expect(main).not.toContainText(/co-op|internship/i)
})

test('availability says where I live and where I would work, and a start date only adds to it', async ({ page }) => {
  expect(availabilityLine()).toBe(
    'Based in Vancouver. Seeking full-time new-grad software engineering roles, full-stack or backend. Open to relocations. Legally authorized to work in Canada without sponsorship.',
  )
  expect(heroAvailabilityLine()).toBe('Seeking full-time new-grad roles · Graduating May 2027 · Open to relocations')
  expect(heroAvailabilityShortLine()).toBe('full-time new-grad · Graduating May 2027')
  expect(footerAvailabilityLine()).toBe('Graduating May 2027 · Open to relocations')
  expect(resumeAvailabilityLine()).toBe(
    'Vancouver, BC | Open to relocations | Legally authorized to work in Canada without sponsorship',
  )
  // No start date is shown until one is confirmed in site.ts; a confirmed date replaces graduation as the timing.
  expect(site.availability.from).toBe('')
  const later = availabilityLine({ ...site.availability, from: 'June 2027' })
  expect(later).toBe(
    'Based in Vancouver. Seeking full-time new-grad software engineering roles, full-stack or backend. Open to relocations. Legally authorized to work in Canada without sponsorship. Available from June 2027.',
  )
  expect(heroAvailabilityLine({ ...site.availability, from: 'June 2027' })).toBe(
    'Seeking full-time new-grad roles · Available June 2027 · Open to relocations',
  )
  expect(heroAvailabilityShortLine({ ...site.availability, from: 'June 2027' })).toBe(
    'full-time new-grad · Available June 2027',
  )
  expect(footerAvailabilityLine({ ...site.availability, from: 'June 2027' })).toBe(
    'Available June 2027 · Open to relocations',
  )
  expect(resumeAvailabilityLine({ ...site.availability, from: 'June 2027' })).toBe(
    'Vancouver, BC | Open to relocations | Available June 2027 | Legally authorized to work in Canada without sponsorship',
  )
  await page.goto('/contact')
  const lead = page.locator('main').getByText(availabilityLine(), { exact: false }).first()
  await expect(lead).toBeVisible()
  // The response-time promise appears once on the page, beside the form, not in the introduction too.
  await expect(page.locator('main')).toContainText('I reply within two business days.')
  expect(
    await page
      .locator('main')
      .getByText(/two business days/)
      .count(),
  ).toBe(1)
})
