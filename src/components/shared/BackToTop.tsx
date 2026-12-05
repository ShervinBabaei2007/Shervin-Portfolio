import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { smoothScrollToTop } from '@/lib/motion'
import { cn } from '@/lib/utils'

/** A round button that appears after a couple of screens of scrolling and returns you to the top of the page. */
function BackToTop() {
  const [visible, setVisible] = useState(false)

  // Show the button once the visitor is more than 1.5 screens down, and hide it again at the very end of the page,
  // where the footer has its own "Back to top" link that the button would otherwise cover.
  useEffect(() => {
    const update = () => {
      const fromEnd = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight)
      setVisible(window.scrollY > window.innerHeight * 1.5 && fromEnd > 240)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  // Scroll up, then move keyboard focus to the main content so the next Tab starts from the top.
  const toTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!smoothScrollToTop()) window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
    document.getElementById('main')?.focus({ preventScroll: true })
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      onClick={toTop}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={cn(
        'fixed right-4 bottom-[calc(1rem+var(--tab-bar-height))] z-30 size-11 rounded-full bg-card shadow-md transition-[opacity,translate] duration-200 motion-reduce:transition-none max-[620px]:right-3 max-[620px]:bottom-[calc(0.75rem+var(--tab-bar-height))] print:hidden',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0',
      )}
    >
      <ArrowUp />
    </Button>
  )
}

export default BackToTop
