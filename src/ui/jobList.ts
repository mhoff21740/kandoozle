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

// One line per started version of a guide, so a returning reader can see their ticks were kept.
function progressLines(job: Job): HTMLElement[] {
  const versions = job.variants?.map((v) => ({ key: `${job.id}/${v.id}`, name: `${v.label}: `, steps: forVariant(job, v.id)?.steps }))
  return (versions ?? [{ key: job.id, name: '', steps: job.steps }]).flatMap(({ key, name, steps = [] }) => {
    const saved = findProgress(key)?.done ?? []
    const count = steps.filter((step) => saved.includes(step.text)).length
    return count ? [element('span', `${name}${count} of ${steps.length} steps done`, 'job-progress')] : []
  })
}

// Draws the first screen: one big link per job.
export function renderJobList(root: HTMLElement, jobs: Job[]): void {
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
  root.replaceChildren(
    element('h1', 'Should you try it yourself?'),
    element('p', 'Pick a job. A few quick questions will tell you whether to try it, practice first, call a pro, or stop.'),
    list,
  )
}
