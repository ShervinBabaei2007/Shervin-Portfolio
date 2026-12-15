// Creates smaller copies of every large screenshot in public/projects/ (480px and 960px wide, or 240px for narrow
// phone shots) and of every project cover (480px, 800px and 1088px), an AVIF twin of each WebP file, and records
// each image's size in src/data/images.json. Components use that file for width/height (no layout shift), srcset
// (each screen gets the smallest copy that is sharp enough) and the AVIF <source>.
// Usage: npm run images   (also runs at the end of npm run screenshots)
import { existsSync, readdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import sharp from 'sharp'
import { root } from './lib.mjs'

// 480px covers a phone at 1x and small thumbnails; 960px covers most phones at 2-3x and the 620px desktop cards.
const WIDE = [480, 960]
// Narrow phone screenshots are drawn at 75 to 150px wide on the project cards, so they get a 240px copy instead.
const NARROW = [240]
// Project covers are 16:9 and arrive at 1600px with 480, 800 and 1088px copies.
const COVER = [480, 800, 1088]
// Screenshots no wider than this count as narrow phone shots.
const NARROW_MAX = 600
const dir = resolve(root, 'public/projects')
const images = {}

/** The AVIF file name that sits beside a WebP file. */
const toAvif = (file) => file.replace(/\.webp$/, '.avif')
// The small copies this script writes end in -<width>.webp, so they are skipped as sources.
const isCopy = (file) => /-(240|480|800|960|1080|1088)\.webp$/.test(file)
// A 1600px cover is the source; its smaller copies share the same name and a width suffix.
const isCover = (file) => /-1600\.webp$/.test(file)

for (const file of readdirSync(dir).sort()) {
  if (!file.endsWith('.webp') || isCopy(file)) continue
  const source = resolve(dir, file)
  const { width, height } = await sharp(source).metadata()
  const entry = { width, height, avif: true, variants: [] }
  await sharp(source)
    .avif({ quality: 73, effort: 4, chromaSubsampling: '4:4:4' })
    .toFile(resolve(dir, toAvif(file)))
  if (isCover(file)) {
    for (const target of COVER) {
      const copy = file.replace(/-1600\.webp$/, `-${target}.webp`)
      const copyPath = resolve(dir, copy)
      if (!existsSync(copyPath)) {
        await sharp(source).resize({ width: target }).webp({ quality: 92, smartSubsample: true }).toFile(copyPath)
      }
      await sharp(copyPath)
        .avif({ quality: 73, effort: 4, chromaSubsampling: '4:4:4' })
        .toFile(resolve(dir, toAvif(copy)))
      entry.variants.push({ src: `/projects/${copy}`, width: target })
    }
    images[`/projects/${file}`] = entry
    continue
  }
  for (const target of width > NARROW_MAX ? WIDE : NARROW) {
    // Only make a copy when it saves real bytes (the original is over 25% wider).
    if (width <= target * 1.25) continue
    const copy = file.replace(/\.webp$/, `-${target}.webp`)
    await sharp(resolve(dir, file))
      .resize({ width: target })
      .webp({ quality: 92, smartSubsample: true })
      .toFile(resolve(dir, copy))
    await sharp(resolve(dir, file))
      .resize({ width: target })
      .avif({ quality: 73, effort: 4, chromaSubsampling: '4:4:4' })
      .toFile(resolve(dir, toAvif(copy)))
    entry.variants.push({ src: `/projects/${copy}`, width: target })
  }
  // Serve this export only when the screenshot viewer opens.
  if (width < 1080) {
    const zoom = file.replace(/\.webp$/, '-1080.webp')
    const image = sharp(resolve(dir, file)).resize({ width: 1080, kernel: 'lanczos3' })
    await image.clone().webp({ quality: 88, smartSubsample: true }).toFile(resolve(dir, zoom))
    await image.avif({ quality: 68, effort: 5, chromaSubsampling: '4:4:4' }).toFile(resolve(dir, toAvif(zoom)))
    entry.zoomSrc = `/projects/${zoom}`
  }
  images[`/projects/${file}`] = entry
}

writeFileSync(resolve(root, 'src/data/images.json'), `${JSON.stringify(images, null, 2)}\n`)
console.log(`Recorded ${Object.keys(images).length} images in src/data/images.json`)
