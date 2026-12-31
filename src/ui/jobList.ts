import { findProgress } from '../progress'
import type { Job } from '../types'
import { forVariant } from '../variants'
import { element } from './dom'
import { icon, type IconName } from './icons'

const JOB_ICONS: Record<string, IconName> = {
  'basement-wall-prep': 'wall',
  'drywall-cut-fit': 'wall',
  'drywall-patch-hole': 'patch',
  'foam-board-wall': 'wall',
  'foam-stud-wall': 'wall',
  'hang-drywall': 'wall',
  'insulate-wall': 'wall',
  'light-switch-replace': 'switch',
  'paint-drywall': 'wall',
  'tape-drywall': 'wall',
}

// The order for finishing a wall. Guides not named here are listed as small jobs.
export const WALL_STAGES: { title: string; hint?: string; jobs: string[] }[] = [
  { title: 'Get the wall ready', jobs: ['basement-wall-prep'] },
  {
    title: 'Insulate it: pick one',
    hint: 'Bare block or concrete: foam board, or foam board and a 2x3 wall if it needs outlets. Studs or strips already up: Insulate a wall.',
    jobs: ['foam-board-wall', 'foam-stud-wall', 'insulate-wall'],
  },
  { title: 'Cover it', jobs: ['hang-drywall'] },
  { title: 'Smooth the joints', jobs: ['tape-drywall'] },
  { title: 'Paint it', jobs: ['paint-drywall'] },
]

// One line per started version of a guide, so a returning reader can see their ticks were kept.
function progressLines(job: Job): HTMLElement[] {
  const versions = job.variants?.map((v) => ({ key: `${job.id}/${v.id}`, name: `${v.label}: `, steps: forVariant(job, v.id)?.steps }))
  return (versions ?? [{ key: job.id, name: '', steps: job.steps }]).flatMap(({ key, name, steps = [] }) => {
    const saved = findProgress(key)?.done ?? []
    const count = steps.filter((step) => saved.includes(step.text)).length
    return count ? [element('span', `${name}${count} of ${steps.length} steps done`, 'job-progress')] : []
  })
}

// One big link per job.
function jobCards(jobs: Job[]): HTMLElement {
  const list = element('ul', undefined, 'job-list')
  for (const job of jobs) {
    const link = element('a')
    link.href = `#/job/${job.id}`
    const text = element('span', undefined, 'job-text')
    text.append(element('strong', job.title), element('span', job.summary), ...progressLines(job))
    const badge = element('span', undefined, 'job-icon')
    badge.append(icon(JOB_ICONS[job.id] ?? 'wrench'))
    link.append(badge, text)
    const item = element('li')
    item.append(link)
    list.append(item)
  }
  return list
}

// Draws the first screen: the small jobs, then the wall guides in working order.
export function renderJobList(root: HTMLElement, jobs: Job[]): void {
  const inWall = WALL_STAGES.flatMap((stage) => stage.jobs)
  const stages = WALL_STAGES.flatMap(({ title, hint, jobs: ids }, i) => [
    element('h3', `${i + 1}. ${title}`, 'stage'),
    ...(hint ? [element('p', hint, 'why')] : []),
    jobCards(ids.flatMap((id) => jobs.find((job) => job.id === id) ?? [])),
  ])
  root.replaceChildren(
    element('h1', 'Should you try it yourself?'),
    element('p', 'Pick a job. A few quick questions will tell you whether to try it, practice first, call a pro, or stop.'),
    element('h2', 'Small jobs', 'group'),
    jobCards(jobs.filter((job) => !inWall.includes(job.id))),
    element('h2', 'Finish a basement wall', 'group'),
    element('p', 'Do these in order. Not a basement? Start at the step that fits your wall.'),
    ...stages,
  )
}
