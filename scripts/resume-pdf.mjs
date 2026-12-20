// Prints the /resume page to the three resume PDFs in public/ so the PDFs never
// drift from the website. The full-stack version is also written as the default
// Shervin-Babaei-Resume.pdf used by every resume link on the site.
// Usage: npm run build && npm run resume:pdf
import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { preview } from 'vite'
import { importTs, launchBrowser, root } from './lib.mjs'

if (!existsSync(resolve(root, 'dist/resume.html'))) {
  console.error('Run `npm run build` first.')
  process.exit(1)
}

const { resume, resumeVariants } = await importTs('src/data/resume.ts')

/** Adds Title, Author, Subject and Keywords by appending an incremental PDF Info object. */
function setPdfInfo(file, { title, author, subject, keywords }) {
  const before = readFileSync(file)
  const pdf = before.toString('latin1')
  const lastTrailer = pdf.lastIndexOf('trailer')
  if (lastTrailer === -1) return
  const startxrefIndex = pdf.indexOf('startxref', lastTrailer)
  const trailer = pdf.slice(lastTrailer, startxrefIndex)
  const sizeMatch = trailer.match(/\/Size\s+(\d+)/)
  const rootMatch = trailer.match(/\/Root\s+(\d+\s+\d+\s+R)/)
  const prevMatch = pdf.slice(startxrefIndex).match(/startxref\s+(\d+)/)
  if (!sizeMatch || !rootMatch || !prevMatch) return
  const size = Number(sizeMatch[1])
  const rootRef = rootMatch[1]
  const prev = prevMatch[1]
  const escape = (value) => `(${value.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')})`
  const info = `${size} 0 obj\n<</Title ${escape(title)} /Author ${escape(author)} /Subject ${escape(subject)} /Keywords ${escape(keywords)} /Creator ${escape(author)} /Producer ${escape('Shervin Babaei portfolio')}>>\nendobj\n`
  const prefix = '\n'
  const objectOffset = before.length + Buffer.byteLength(prefix, 'latin1')
  const xrefOffset = objectOffset + Buffer.byteLength(info, 'latin1')
  const appendix = `${prefix}${info}xref\n${size} 1\n${String(objectOffset).padStart(10, '0')} 00000 n \ntrailer\n<</Size ${size + 1} /Root ${rootRef} /Info ${size} 0 R /Prev ${prev}>>\nstartxref\n${xrefOffset}\n%%EOF\n`
  writeFileSync(file, Buffer.concat([before, Buffer.from(appendix, 'latin1')]))
}

// Serve the built site on its own port so it does not clash with the dev server or the test server.
const server = await preview({ root, preview: { port: 4317, strictPort: true }, logLevel: 'silent' })
const browser = await launchBrowser()
try {
  const page = await browser.newPage()
  for (const variant of resumeVariants) {
    const url =
      variant.id === 'fullstack' ? 'http://localhost:4317/resume' : `http://localhost:4317/resume?variant=${variant.id}`
    await page.emulateMedia({ media: 'screen', colorScheme: 'light' })
    await page.goto(url, { waitUntil: 'networkidle' })
    await page.locator(`[data-resume-variant="${variant.id}"]`).waitFor({ state: 'attached', timeout: 15000 })
    await page.evaluate(() => document.fonts.ready)
    // Use the print stylesheet in light colours, the same look as printing from a browser.
    await page.emulateMedia({ media: 'print', colorScheme: 'light' })
    const title = `${resume.name} - ${variant.label} Resume`
    await page.evaluate((value) => {
      document.title = value
    }, title)
    const target = resolve(root, 'public', variant.filename)
    await page.pdf({ path: target, format: 'Letter', printBackground: false, preferCSSPageSize: true, tagged: true })
    const info = {
      title,
      author: resume.name,
      subject: 'Software Development Resume',
      keywords: `${variant.label}, Software Development, ${variant.skills[0][1]}`,
    }
    setPdfInfo(target, info)
    // Also update the built copy, so a deploy of the current dist/ serves the new PDFs.
    const distTarget = resolve(root, 'dist', variant.filename)
    if (existsSync(resolve(root, 'dist'))) copyFileSync(target, distTarget)
    if (variant.id === 'fullstack') {
      const alias = resolve(root, 'public', resume.defaultFilename)
      copyFileSync(target, alias)
      if (existsSync(resolve(root, 'dist'))) copyFileSync(target, resolve(root, 'dist', resume.defaultFilename))
      console.log(`Wrote public/${resume.defaultFilename}`)
    }
    console.log(`Wrote public/${variant.filename}`)
  }
} finally {
  await browser.close()
  await new Promise((done) => server.httpServer.close(done))
}
