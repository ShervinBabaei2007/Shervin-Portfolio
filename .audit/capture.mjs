/* global process, console, document */
import { chromium } from '@playwright/test'
import { mkdir } from 'node:fs/promises'

const phase = process.argv[2] ?? 'before'
const base = 'http://localhost:5173'
const routes = [
  '/',
  '/about',
  '/projects',
  '/writeups',
  '/work/skillmatch',
  '/writeups/skillmatch-attend-race-condition',
  '/contact',
  '/resume',
  '/ai-workflow',
  '/lab',
  '/how-its-built',
  '/missing',
]
const widths = [390, 768, 1440, 2560]

await mkdir(`.audit/${phase}`, { recursive: true })
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
})
const context = await browser.newContext({ deviceScaleFactor: 1 })
const page = await context.newPage()
for (const width of widths) {
  await page.setViewportSize({ width, height: width < 700 ? 844 : 1000 })
  for (const route of routes) {
    await page.goto(base + route, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(250)
    const name = `${phase}-${route === '/' ? 'home' : route.slice(1).replaceAll('/', '-')}-${width}.png`
    await page.screenshot({ path: `.audit/${phase}/${name}`, fullPage: false })
  }
}
await browser.close()
console.log(`captured ${phase}`)
