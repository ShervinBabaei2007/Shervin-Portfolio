import { useLocation } from 'react-router'
import { resumeVariants } from '@/data/resume'
import { site } from '@/data/site'
import { useUiStore } from '@/stores/ui'

/**
 * The resume file for header and footer downloads: the selected version on the resume page, and the default
 * full-stack copy everywhere else.
 */
export function useResumeDownload() {
  const { pathname } = useLocation()
  const variantId = useUiStore((state) => state.resumeVariant)
  if (pathname !== '/resume') return { href: site.resume.href, filename: site.resume.filename }
  const variant = resumeVariants.find((item) => item.id === variantId) ?? resumeVariants[0]
  return { href: variant.href, filename: variant.filename }
}
