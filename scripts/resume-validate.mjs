// Validates the public resume PDFs and writes readable text exports to
// resume-review/ (gitignored, outside public/). Uses poppler tools so it adds
// no dependencies: pdfinfo, pdffonts, pdftotext.
// Usage: npm run build && npm run resume:pdf && npm run resume:validate
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { importTs, root } from './lib.mjs'

const { resume, resumeVariants } = await importTs('src/data/resume.ts')
const reviewDir = resolve(root, 'resume-review')
const problems = []
let passed = 0

function run(command, args) {
  try {
    return execFileSync(command, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
  } catch (error) {
    throw new Error(`${command} failed: ${error.stderr?.trim() || error.message}`)
  }
}

function check(condition, message) {
  if (condition) passed += 1
  else problems.push(message)
}

const normalize = (text) => text.replace(/\s+/g, ' ').trim()
const sentenceCount = (text) => (text.match(/[.!?](?=\s|$)/g) ?? []).length
const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const occurrences = (text, needle) =>
  needle ? (normalize(text).match(new RegExp(escapeRegExp(normalize(needle)), 'g')) ?? []).length : 0
const normalizeUrl = (url) => url.replace(/\/$/, '')

function infoField(info, name) {
  const match = info.match(new RegExp(`^${name}:\\s*(.*)$`, 'm'))
  return match ? match[1].trim() : ''
}

function checkTextMode(mode, text, variant, variantFile) {
  const flat = normalize(text)
  const label = `${variantFile} (${mode})`
  const headings = [
    'PROFESSIONAL SUMMARY',
    'TECHNICAL SKILLS',
    'EXPERIENCE',
    'SELECTED PROJECTS',
    'EDUCATION',
    'OPEN SOURCE',
  ]
  let previous = -1
  for (const heading of headings) {
    const index = flat.indexOf(heading)
    check(index > previous, `${label}: heading "${heading}" is missing, duplicated or out of order`)
    previous = index
  }

  const education = resume.education
  const educationLines = [education.school, education.programLine, education.gpaLine, education.award]
  const educationIndex = flat.indexOf('EDUCATION')
  const educationEnd = flat.indexOf('OPEN SOURCE')
  let previousEducation = educationIndex
  for (const line of educationLines) {
    const index = flat.indexOf(normalize(line))
    check(
      index > previousEducation && index < educationEnd,
      `${label}: education line missing or out of order: ${line}`,
    )
    previousEducation = index
  }

  const headerItems = [
    resume.name,
    variant.label,
    ...resume.availability.split(' | '),
    ...resume.links.map((item) => item.label),
  ]
  for (const item of headerItems) {
    check(flat.includes(normalize(item)), `${label}: header item missing: ${item}`)
  }

  check(flat.includes(normalize(variant.summary)), `${label}: professional summary missing`)
  check(occurrences(text, variant.summary) === 1, `${label}: professional summary duplicated`)

  const experienceStart = flat.indexOf('EXPERIENCE')
  const projectsStart = flat.indexOf('SELECTED PROJECTS')
  const experience = variant.experience
  for (const item of [experience.name, experience.detail, experience.role, experience.stack, experience.date]) {
    const index = flat.indexOf(normalize(item), experienceStart)
    check(index > experienceStart && index < projectsStart, `${label}: experience item missing: ${item}`)
  }
  for (const bullet of experience.bullets) {
    const index = flat.indexOf(normalize(bullet), experienceStart)
    check(
      index > experienceStart && index < projectsStart,
      `${label}: experience bullet missing: ${bullet.slice(0, 60)}…`,
    )
    check(occurrences(text, bullet) === 1, `${label}: experience bullet duplicated: ${bullet.slice(0, 60)}…`)
  }

  let previousProjectIndex = -1
  for (const project of variant.projects) {
    const nameIndex = flat.indexOf(normalize(project.name), previousProjectIndex + 1)
    check(nameIndex > previousProjectIndex, `${label}: project missing or out of order: ${project.name}`)
    const detailIndex = flat.indexOf(normalize(project.detail ?? ''), nameIndex)
    check(project.detail && detailIndex > nameIndex, `${label}: project detail missing: ${project.name}`)
    const headerEnd = flat.indexOf('•', nameIndex)
    const projectBlock = flat.slice(nameIndex, headerEnd === -1 ? undefined : headerEnd)
    const dateIndex = projectBlock.indexOf(normalize(project.date))
    const roleIndex = projectBlock.indexOf(normalize(project.role ?? ''))
    const stackIndex = projectBlock.indexOf(normalize(project.stack))
    check(dateIndex >= 0, `${label}: project date missing in ${project.name}`)
    check(roleIndex >= 0, `${label}: project role missing in ${project.name}`)
    check(stackIndex >= 0, `${label}: project tools missing in ${project.name}`)
    for (const bullet of project.bullets) {
      check(
        flat.includes(normalize(bullet)),
        `${label}: project bullet missing in ${project.name}: ${bullet.slice(0, 60)}…`,
      )
      check(
        occurrences(text, bullet) === 1,
        `${label}: project bullet duplicated in ${project.name}: ${bullet.slice(0, 60)}…`,
      )
    }
    const firstBulletIndex = flat.indexOf(normalize(project.bullets[0]), nameIndex)
    const lastBulletIndex = flat.indexOf(normalize(project.bullets.at(-1)), nameIndex)
    check(
      firstBulletIndex > nameIndex && lastBulletIndex >= firstBulletIndex,
      `${label}: project bullets out of order in ${project.name}`,
    )
    previousProjectIndex = lastBulletIndex
  }

  const openSourceStart = flat.indexOf('OPEN SOURCE')
  const openSource = resume.openSource
  for (const item of [openSource.name, openSource.action, openSource.link.label, openSource.description]) {
    const index = flat.indexOf(normalize(item), openSourceStart)
    check(index > openSourceStart, `${label}: open source item missing or out of order: ${item}`)
  }
  check(occurrences(text, openSource.description) === 1, `${label}: open source item duplicated`)

  for (const [skillLabel, skillValue] of variant.skills) {
    const line = `${skillLabel}: ${skillValue}`
    check(flat.includes(normalize(line)), `${label}: skills line missing: ${skillLabel}`)
    check(occurrences(text, line) === 1, `${label}: skills line duplicated: ${skillLabel}`)
  }
}

mkdirSync(reviewDir, { recursive: true })
const report = []
check(resumeVariants.length === 3, 'expected exactly three resume variants')
check(
  new Set(resumeVariants.map((variant) => variant.summary)).size === resumeVariants.length,
  'variant summaries are not distinct',
)

for (const variant of resumeVariants) {
  const variantFile = `public/${variant.filename}`
  const file = resolve(root, variantFile)
  check(existsSync(file), `${variantFile} does not exist`)
  if (!existsSync(file)) continue
  const bytes = readFileSync(file)
  check(bytes.length > 0 && bytes.subarray(0, 5).toString('latin1') === '%PDF-', `${variantFile} is not a PDF`)
  const summaryWords = variant.summary.trim().split(/\s+/).length
  check(summaryWords >= 35 && summaryWords <= 50, `${variantFile}: summary is ${summaryWords} words, not 35–50`)
  check(sentenceCount(variant.summary) <= 3, `${variantFile}: summary has more than 3 sentences`)
  for (const bullet of [...variant.experience.bullets, ...variant.projects.flatMap((project) => project.bullets)]) {
    check(sentenceCount(bullet) <= 2, `${variantFile}: bullet has more than 2 sentences: ${bullet.slice(0, 60)}…`)
  }
  check(/^Developed\b/.test(variant.summary), `${variantFile}: summary should open with "Developed"`)

  const info = run('pdfinfo', [file])
  check(infoField(info, 'Pages') === '1', `${variantFile}: expected exactly one page`)
  check(
    /^612(\.\d+)? x 792(\.\d+)? pts/.test(infoField(info, 'Page size')),
    `${variantFile}: page size is not US Letter`,
  )
  check(infoField(info, 'Encrypted') === 'no', `${variantFile}: PDF is encrypted`)
  check(infoField(info, 'Title') === `${resume.name} - ${variant.label} Resume`, `${variantFile}: wrong Title metadata`)
  check(infoField(info, 'Author') === resume.name, `${variantFile}: wrong Author metadata`)
  check(Boolean(infoField(info, 'Subject')), `${variantFile}: missing Subject metadata`)
  const keywords = infoField(info, 'Keywords')
  check(
    keywords.includes(variant.label) && keywords.includes('Software Development'),
    `${variantFile}: keywords metadata missing`,
  )

  const fontLines = run('pdffonts', [file])
    .split('\n')
    .slice(2)
    .map((line) => line.trim())
    .filter(Boolean)
  check(fontLines.length > 0, `${variantFile}: no fonts found`)
  for (const line of fontLines) {
    const match = line.match(/\s+(yes|no)\s+(yes|no)\s+(yes|no)\s+\d+\s+\d+$/)
    check(Boolean(match) && match[1] === 'yes', `${variantFile}: font is not embedded: ${line}`)
    check(Boolean(match) && match[3] === 'yes', `${variantFile}: font has no Unicode map: ${line}`)
  }

  const defaultText = run('pdftotext', [file, '-'])
  const wordCount = defaultText.trim().split(/\s+/).length
  check(wordCount >= 380 && wordCount <= 420, `${variantFile}: expected 380-420 words, found ${wordCount}`)
  const layoutText = run('pdftotext', ['-layout', file, '-'])
  const rawText = run('pdftotext', ['-raw', file, '-'])
  const bboxText = run('pdftotext', ['-bbox', file, '-'])
  writeFileSync(resolve(reviewDir, `${variant.id}.txt`), defaultText)

  for (const [mode, text] of [
    ['default', defaultText],
    ['layout', layoutText],
    ['raw', rawText],
  ]) {
    check(
      !text.includes('\uFFFD') && !text.includes('\u0000'),
      `${variantFile} (${mode}): replacement or null character found`,
    )
    checkTextMode(mode, text, variant, variantFile)
  }

  const urls = new Set(
    run('pdfinfo', ['-url', file])
      .split('\n')
      .slice(1)
      .map((line) => line.trim().split(/\s+/).at(-1))
      .filter((url) => url && /^(https?:|mailto:|tel:)/.test(url))
      .map(normalizeUrl),
  )
  const expectedUrls = [
    ...resume.links.map((item) => item.href),
    resume.openSource.link.href,
    ...variant.experience.links.map((item) => item.href),
    ...variant.projects.flatMap((project) => project.links?.map((item) => item.href) ?? []),
  ]
  for (const url of expectedUrls) {
    check(urls.has(normalizeUrl(url)), `${variantFile}: missing link annotation ${url}`)
  }
  check(
    [...urls].filter((url) => url.startsWith('tel:')).length === 1,
    `${variantFile}: expected exactly one phone link`,
  )

  const words = [...bboxText.matchAll(/<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)"/g)]
  check(words.length > 0, `${variantFile}: no selectable text boxes found`)
  const pageWidth = Number(bboxText.match(/<page width="([\d.]+)" height="([\d.]+)"/)?.[1] ?? 612)
  const pageHeight = Number(bboxText.match(/<page width="([\d.]+)" height="([\d.]+)"/)?.[2] ?? 792)
  const boxes = words.map((match) => match.slice(1).map(Number))
  const minX = Math.min(...boxes.map((box) => box[0]))
  const minY = Math.min(...boxes.map((box) => box[1]))
  const maxX = Math.max(...boxes.map((box) => box[2]))
  const maxY = Math.max(...boxes.map((box) => box[3]))
  check(
    minX >= 0 && minY >= 0 && maxX <= pageWidth && maxY <= pageHeight,
    `${variantFile}: text falls outside the page`,
  )
  check(minX >= 24 && maxX <= pageWidth - 24, `${variantFile}: text is outside the side margins`)
  check(minY >= 12 && maxY <= pageHeight - 18, `${variantFile}: text is outside the top or bottom margin`)

  report.push(
    `${variantFile}: ${wordCount} words, ${Math.round(maxY * 10) / 10} pt lowest text, ` +
      `${fontLines.length} embedded font(s), ${urls.size} link(s), ${words.length} text boxes`,
  )
}

const fullStack = resolve(root, 'public/Shervin-Babaei-Full-Stack-Developer.pdf')
const alias = resolve(root, `public/${resume.defaultFilename}`)
check(existsSync(alias), `public/${resume.defaultFilename} does not exist`)
if (existsSync(fullStack) && existsSync(alias)) {
  check(
    Buffer.compare(readFileSync(fullStack), readFileSync(alias)) === 0,
    `${resume.defaultFilename} is not an exact copy of the full-stack PDF`,
  )
}

const summary = [
  ...report,
  '',
  problems.length === 0
    ? `PASS: ${passed} checks across three resume PDFs and the default copy.`
    : `FAIL: ${problems.length} problem(s) after ${passed} passing checks.\n${problems.map((problem) => `- ${problem}`).join('\n')}`,
]
writeFileSync(resolve(reviewDir, 'validation-report.txt'), `${summary.join('\n')}\n`)
console.log(summary.join('\n'))
if (problems.length > 0) process.exit(1)
