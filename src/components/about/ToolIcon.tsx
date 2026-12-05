import {
  Accessibility,
  Atom,
  CheckCheck,
  Cloud,
  Component,
  Container,
  Cpu,
  Database,
  DatabaseZap,
  Feather,
  Figma,
  FileCode2,
  Github,
  Hexagon,
  KeyRound,
  Layers,
  Leaf,
  Link,
  MonitorPlay,
  Palette,
  Radio,
  Server,
  Shuffle,
  Sparkles,
  TestTube,
  Triangle,
  Webhook,
  Wind,
  Workflow,
  Zap,
  type LucideIcon,
} from 'lucide-react'

// A picture for each skill. The site has no brand-logo set, so a brand gets the Lucide icon nearest its own mark, and
// the languages known by their letters get a small monogram badge instead. A skill missing here gets its initials.
const icons: Record<string, LucideIcon> = {
  SQL: Database,
  React: Atom,
  HTML5: FileCode2,
  CSS3: Palette,
  'Tailwind CSS': Wind,
  'shadcn/ui': Component,
  Figma,
  'Node.js': Hexagon,
  FastAPI: Zap,
  'JWT & OAuth': KeyRound,
  Supabase: DatabaseZap,
  WebSockets: Radio,
  asyncio: Shuffle,
  'REST API': Webhook,
  PostgreSQL: Database,
  MongoDB: Leaf,
  Redis: Layers,
  SQLite: Feather,
  'Git & GitHub': Github,
  'GitHub Actions': Workflow,
  Docker: Container,
  Vercel: Triangle,
  Azure: Cloud,
  Nginx: Server,
  Vitest: CheckCheck,
  pytest: TestTube,
  Playwright: MonitorPlay,
  'axe-core': Accessibility,
  Ollama: Cpu,
  LangChain: Link,
  'Claude Code': Sparkles,
}

const monograms: Record<string, string> = {
  Python: 'Py',
  TypeScript: 'TS',
  JavaScript: 'JS',
  'Next.js': 'N',
  Express: 'ex',
}

/** The icon for one skill, 24px square. Decorative: the skill's name is always written next to it. */
function ToolIcon({ name }: { name: string }) {
  const Icon = icons[name]
  if (Icon) return <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
  const letters = monograms[name] ?? name.slice(0, 2)
  return (
    <span
      aria-hidden="true"
      className="grid size-6 place-items-end rounded-[3px] bg-foreground px-[3px] pb-px font-mono text-[11px] leading-none font-bold text-background"
    >
      {letters}
    </span>
  )
}

export default ToolIcon
