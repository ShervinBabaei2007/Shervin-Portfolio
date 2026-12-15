import images from '@/data/images.json'

type ImageInfo = {
  width: number
  height: number
  avif?: boolean
  zoomSrc?: string
  variants: { src: string; width: number }[]
}
// Size and variant info for every image, keyed by its path.
const catalog = images as Record<string, ImageInfo>

type ResponsiveImageProps = {
  src: string
  alt: string
  /** How wide the image is drawn, for the browser to pick a file. See MDN "sizes". */
  sizes: string
  /** Above-the-fold images load eagerly and are fetched first. */
  priority?: boolean
  /** Load the largest asset when the screenshot viewer opens. */
  fullResolution?: boolean
  className?: string
}

// The AVIF copy sits next to each WebP file under the same name.
const toAvif = (path: string) => path.replace(/\.webp$/, '.avif')

/**
 * Screenshot with intrinsic width/height (no layout shift), an AVIF source for
 * browsers that support it, and a srcset of the smaller copies (480px and
 * 960px, or 240px for phone shots) so each screen downloads the smallest file
 * that is sharp enough. File info comes from src/data/images.json, written by
 * `npm run images`.
 */
function ResponsiveImage({
  src,
  alt,
  sizes,
  priority = false,
  fullResolution = false,
  className,
}: ResponsiveImageProps) {
  const info = catalog[src]
  const imageSrc = fullResolution ? (info?.zoomSrc ?? src) : src
  const files = !fullResolution && info?.variants.length ? [...info.variants, { src, width: info.width }] : []
  const srcSetFor = (toFormat: (path: string) => string) =>
    files.length ? files.map((file) => `${toFormat(file.src)} ${file.width}w`).join(', ') : undefined
  // `sizes` only matters when there is a choice of files.
  const sizesAttr = files.length ? sizes : undefined
  return (
    // display: contents keeps the <picture> wrapper from affecting layout; the <img> stays the layout box.
    <picture className="contents">
      {info?.avif && <source type="image/avif" srcSet={srcSetFor(toAvif) ?? toAvif(imageSrc)} sizes={sizesAttr} />}
      <img
        src={imageSrc}
        alt={alt}
        width={info?.width}
        height={info?.height}
        srcSet={srcSetFor((path) => path)}
        sizes={sizesAttr}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        className={className}
      />
    </picture>
  )
}

export default ResponsiveImage
