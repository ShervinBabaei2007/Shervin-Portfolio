import { projects } from '@/data/projects'

// How many projects list each main tool, counted once per project.
const counts = new Map<string, number>()
for (const project of projects) {
  for (const stack of project.mainStack) counts.set(stack, (counts.get(stack) ?? 0) + 1)
}

/** Main tools used by at least two projects, most common first: the choices in the Projects page stack menu. */
export const stackFilters = [...counts.entries()]
  .filter(([, count]) => count >= 2)
  .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))

/** The stack names the Projects page accepts in a link, in menu order. */
export const filterableStacks = stackFilters.map(([name]) => name)

/** Whether a stack name can narrow the Projects page. */
export function canFilterByStack(name: string) {
  return filterableStacks.includes(name)
}
