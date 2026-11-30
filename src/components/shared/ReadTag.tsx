import { Check } from 'lucide-react'
import { useVisitsStore } from '@/stores/visits'

/** A quiet "Read" mark on a writeup card once this browser has opened that writeup. Nothing on the first render. */
function ReadTag({ slug }: { slug: string }) {
  const read = useVisitsStore((state) => state.readWriteups.includes(slug))
  if (!read) return null
  return (
    <span className="inline-flex items-center gap-1 text-muted-foreground" data-read-tag>
      <Check className="size-3.5" aria-hidden="true" />
      Read<span className="sr-only"> before</span>
    </span>
  )
}

export default ReadTag
