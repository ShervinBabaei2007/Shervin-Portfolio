import type { NoteSubject } from '@/data/notes'
import type { Project } from '@/data/projects'

// Small colour marks beside labels. The meaning is the same on every page:
// - Terracotta (the main accent): front-facing screens, so Full-stack, Frontend and Frontend writeups.
// - Harbour teal: server, systems and AI work, so AI tools and Systems projects, and Backend, AI and Infrastructure writeups.
// - Brass gold: awards and highlights, so Hackathon projects and the Featured writeup tag.
// - Muted grey: general practice, so Testing writeups.
// Labels always carry the meaning; colour is only a cue.
const categoryAccent: Record<Project['category'], { dot: string; tint: string }> = {
  'Full-stack': { dot: 'bg-primary', tint: 'bg-primary/8' },
  Frontend: { dot: 'bg-primary', tint: 'bg-primary/8' },
  'AI tools': { dot: 'bg-harbour', tint: 'bg-harbour-tint' },
  Systems: { dot: 'bg-harbour', tint: 'bg-harbour-tint' },
  Hackathon: { dot: 'bg-brass', tint: 'bg-brass-tint' },
}

const subjectDots: Record<NoteSubject, string> = {
  Frontend: 'bg-primary',
  Backend: 'bg-harbour',
  AI: 'bg-harbour',
  Infrastructure: 'bg-harbour',
  Testing: 'bg-muted-foreground',
}

export const categoryDot = (category: Project['category']) => categoryAccent[category].dot
export const categoryTint = (category: Project['category']) => categoryAccent[category].tint
export const subjectDot = (subject: NoteSubject) => subjectDots[subject]
export const featuredAccent = 'text-brass'
