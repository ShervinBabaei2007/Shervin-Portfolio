import { useState } from 'react'
import {
  Bot,
  Copy,
  Download,
  FileText,
  FolderGit2,
  FlaskConical,
  Hammer,
  History,
  Home,
  LocateFixed,
  Mail,
  NotebookPen,
  UserRound,
  Wrench,
} from 'lucide-react'
import { defaultFilter } from 'cmdk'
import { useNavigate } from 'react-router'
import { toast } from '@/lib/toast'
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command'
import { useResumeDownload } from '@/hooks/useResumeDownload'
import { notes } from '@/data/notes'
import { findProject, projects } from '@/data/projects'
import { site } from '@/data/site'
import { projectsUsing, skillTabs } from '@/data/skills'
import { useUiStore } from '@/stores/ui'
import { useVisitsStore } from '@/stores/visits'

type Props = { open: boolean; onOpenChange: (open: boolean) => void }

// Items whose name (passed as their first keyword) matches the search exactly, starts with it, or contains it, rank
// above items that only mention the words in their description. Every typed word must appear somewhere in the item:
// cmdk's own letter-by-letter matching lets a long description match almost any query, and cmdk keeps the groups in
// their written order, so a loose project match would sit above an exact writeup title.
function rankNamesFirst(value: string, search: string, keywords?: string[]) {
  const query = search.trim().toLowerCase()
  const name = keywords?.[0]?.toLowerCase()
  if (query && name === query) return 1
  if (query && name?.startsWith(query)) return 0.9
  if (query && name?.includes(query)) return 0.8
  const text = `${value} ${keywords?.join(' ') ?? ''}`.toLowerCase()
  if (!query.split(/\s+/).every((word) => text.includes(word))) return 0
  return defaultFilter(value, search, keywords) * 0.5
}

/** The palette's dialog and its items. Loaded the first time the palette opens. */
function CommandPaletteDialog({ open, onOpenChange }: Props) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const allSkills = skillTabs.flatMap((tab) => tab.skills.map((skill) => skill.name))
  const recentSlugs = useVisitsStore((state) => state.recentProjects)
  const recent = recentSlugs.flatMap((slug) => findProject(slug) ?? [])
  const setInspecting = useUiStore((state) => state.setInspecting)
  const resumeDownload = useResumeDownload()
  // Inspect mode reads what is under a mouse pointer. This dialog only renders in the browser, so reading the media
  // query here cannot cause a hydration mismatch.
  const canInspect = window.matchMedia('(hover: hover) and (pointer: fine)').matches

  // Clears the search box whenever the dialog closes.
  const close = (next: boolean) => {
    if (!next) setQuery('')
    onOpenChange(next)
  }
  // Closes the palette, then performs the chosen item's action.
  const run = (action: () => void) => {
    close(false)
    action()
  }

  // Saves the resume rather than opening it in a tab: a link with `download`, clicked for the visitor.
  const downloadResume = () => {
    const link = document.createElement('a')
    link.href = resumeDownload.href
    link.download = resumeDownload.filename
    link.click()
    resumeDownload.onDownload()
  }

  // Copies the email address and confirms (or explains the failure) with a toast.
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      toast.success('Email copied', { description: site.email })
    } catch {
      toast.error('Could not copy', { description: `Email me at ${site.email}` })
    }
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={close}
      title="Search portfolio"
      description="Jump to a project, writing, page, skill, or contact action."
      filter={rankNamesFirst}
    >
      <CommandInput
        aria-label="Search projects, writing and pages"
        placeholder="Search projects, writing, skills, pages…"
        value={query}
        onValueChange={setQuery}
      />
      <CommandList>
        <CommandEmpty>
          <p className="font-medium text-foreground">Nothing matches that.</p>
          <p className="mt-1 text-muted-foreground">
            Try a project name, a skill like &quot;React&quot;, or &quot;resume&quot;.
          </p>
        </CommandEmpty>
        {/* Case studies this browser opened lately, before anything is typed; the search below covers them once it is. */}
        {!query.trim() && recent.length > 0 && (
          <>
            <CommandGroup heading="Recently viewed">
              {recent.map((project) => (
                <CommandItem
                  key={project.slug}
                  value={`recent ${project.name}`}
                  onSelect={() => run(() => navigate(`/work/${project.slug}`))}
                >
                  <History /> {project.name}
                  <span className="ml-auto text-label text-muted-foreground">{project.category}</span>
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandSeparator />
          </>
        )}
        <CommandGroup heading="Projects">
          {projects.map((project) => (
            <CommandItem
              key={project.slug}
              value={`${project.name} ${project.category} ${project.subtitle}`}
              keywords={[project.name]}
              onSelect={() => run(() => navigate(`/work/${project.slug}`))}
            >
              <FileText /> {project.name}
              <span className="ml-auto text-label text-muted-foreground">{project.category}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Writing">
          {notes.map((note) => (
            <CommandItem
              key={note.slug}
              value={`${note.title} ${note.summary} writeup`}
              keywords={[note.title]}
              onSelect={() => run(() => navigate(`/writeups/${note.slug}`))}
            >
              <NotebookPen /> {note.title}
            </CommandItem>
          ))}
        </CommandGroup>
        {/* Skills only appear once you type, because there are about thirty of them and they would crowd the list. */}
        {query.trim() && (
          <>
            <CommandSeparator />
            <CommandGroup heading="Skills">
              {allSkills.map((skill) => {
                const using = projectsUsing(skill)
                if (using.length === 0) return null
                // Opens the first project (in site order) that uses the skill.
                return (
                  <CommandItem
                    key={skill}
                    value={`${skill} skill`}
                    keywords={[skill]}
                    onSelect={() => run(() => navigate(`/work/${using[0].slug}`))}
                  >
                    <Wrench /> {skill}
                    <span className="ml-auto text-label text-muted-foreground">
                      {using[0].name}
                      {using.length > 1 && ` +${using.length - 1}`}
                    </span>
                  </CommandItem>
                )
              })}
            </CommandGroup>
          </>
        )}
        <CommandSeparator />
        <CommandGroup heading="Pages">
          <CommandItem onSelect={() => run(() => navigate('/'))}>
            <Home /> Home
          </CommandItem>
          <CommandItem onSelect={() => run(() => navigate('/projects'))}>
            <FolderGit2 /> Projects
          </CommandItem>
          <CommandItem onSelect={() => run(() => navigate('/about'))}>
            <UserRound /> About
          </CommandItem>
          <CommandItem onSelect={() => run(() => navigate('/resume'))}>
            <FileText /> Resume
          </CommandItem>
          <CommandItem onSelect={() => run(() => navigate('/ai-workflow'))}>
            <Bot /> AI workflow
          </CommandItem>
          <CommandItem onSelect={() => run(() => navigate('/writeups'))}>
            <NotebookPen /> Writing
          </CommandItem>
          <CommandItem onSelect={() => run(() => navigate('/lab'))}>
            <FlaskConical /> Lab: rate-limiter demo
          </CommandItem>
          <CommandItem onSelect={() => run(() => navigate('/how-its-built'))}>
            <Hammer /> How this site is built
          </CommandItem>
          <CommandItem onSelect={() => run(() => navigate('/contact'))}>
            <Mail /> Contact
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem onSelect={() => run(downloadResume)}>
            <Download /> Download resume (PDF)
          </CommandItem>
          <CommandItem onSelect={() => run(() => void copyEmail())}>
            <Copy /> Copy email address
          </CommandItem>
          <CommandItem
            onSelect={() =>
              run(() => {
                window.location.href = `mailto:${site.email}`
              })
            }
          >
            <Mail /> Send an email
          </CommandItem>
          {canInspect && (
            <CommandItem
              onSelect={() =>
                run(() => {
                  setInspecting(true)
                  navigate('/')
                })
              }
            >
              <LocateFixed /> Inspect how the home page is built
            </CommandItem>
          )}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}

export default CommandPaletteDialog
