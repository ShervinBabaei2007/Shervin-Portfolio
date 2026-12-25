import { useLocation } from 'react-router'
import { resumeVariantOptions } from '@/data/resumeOptions'
import { site } from '@/data/site'
import { toast } from '@/lib/toast'
import { useUiStore } from '@/stores/ui'

/** Confirms a resume download with the chosen version and file name. */
export function announceResumeDownload(label: string, filename: string) {
  toast.info('Downloading resume', { description: `${label} · ${filename}` })
}

/**
 * The resume file for header and footer downloads: the selected version on the resume page, and the default
 * full-stack copy everywhere else.
 */
export function useResumeDownload() {
  const { pathname } = useLocation()
  const variantId = useUiStore((state) => state.resumeVariant)
  if (pathname !== '/resume') {
    const fallback = resumeVariantOptions.fullstack
    return {
      href: site.resume.href,
      filename: site.resume.filename,
      onDownload: () => announceResumeDownload(fallback.label, site.resume.filename),
    }
  }
  const variant = resumeVariantOptions[variantId] ?? resumeVariantOptions.fullstack
  return {
    href: variant.href,
    filename: variant.filename,
    onDownload: () => announceResumeDownload(variant.label, variant.filename),
  }
}
