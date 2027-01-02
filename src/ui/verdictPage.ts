import { splitSentences } from '../sentences'
import type { Comparison, Decision, Job, Step } from '../types'
import { verdictLabel } from '../verdict'
import { element, picture } from './dom'
import { icon } from './icons'

const DISCLAIMER =
  'This is general guidance, not professional advice. If you’re unsure about anything, contact the right professional before you go on. Rules and conditions vary, so follow local codes and the maker’s instructions.'

function section(title: string, ...content: HTMLElement[]): HTMLElement {
  const box = element('section')
  box.append(element('h2', title), ...content)
  return box
}

function bulletList(items: string[]): HTMLElement {
  const list = element('ul')
  for (const item of items) list.append(element('li', item))
  return list
}

// Tools get a small decorative picture: the name beside it already says what it is.
function toolList(tools: Job['tools']): HTMLElement {
  const list = element('ul', undefined, 'tools')
  for (const tool of tools) {
    const item = element('li')
    if (tool.image) item.append(picture(tool.image, ''))
    item.append(element('span', `${tool.name}: ${tool.cost}${tool.note ? `. ${tool.note}` : ''}`))
    list.append(item)
  }
  return list
}

function stopSections(decision: Decision): HTMLElement[] {
  return decision.stopNotes.map((note) => {
    const box = element('section', undefined, 'stop-note')
    box.append(element('h2', note.question), element('p', note.guidance))
    return box
  })
}

// Encouragement only where the job is doable. Stop and Call a pro stay serious.
const ENCOURAGEMENT: Partial<Record<Decision['verdict'], string>> = {
  'try-it': 'You’ve got this. Take your time.',
  'practice-first': 'Good news: a little practice makes this doable.',
}

function verdictHeading(decision: Decision): HTMLElement[] {
  const heading = element('h1', verdictLabel(decision.verdict), `verdict verdict-${decision.verdict}`)
  const line = ENCOURAGEMENT[decision.verdict]
  if (!line) return [heading]
  heading.prepend(icon('check'))
  return [heading, element('p', line, 'verdict-line')]
}

function consideredSection(job: Job): HTMLElement[] {
  if (job.notApplicable.length === 0) return []
  return [section('What we considered', bulletList(job.notApplicable.map((entry) => `${entry.hazard}: ${entry.reason}`)))]
}

export interface Ticks {
  done: string[] // the wording of each ticked step
  onChange: (done: string[]) => void
}

// Only the label toggles the box, so tapping a step's picture does nothing.
function tickBox(item: HTMLElement, checked: boolean, onToggle: () => void): HTMLInputElement {
  const box = element('input')
  box.type = 'checkbox'
  box.checked = checked
  item.classList.toggle('done', checked)
  box.addEventListener('change', () => {
    item.classList.toggle('done', box.checked)
    onToggle()
  })
  const label = element('label', undefined, 'tick-box')
  label.append(box, 'Done')
  item.append(label)
  return box
}

// One sentence per line, so a long step never reads as a block. Stop rules in a row share one box.
function stepText(step: Step): HTMLElement {
  const box = element('div', undefined, 'step-text')
  let rules: HTMLElement | undefined
  for (const sentence of splitSentences(step.text)) {
    const part = step.parts?.find((p) => p.from === sentence)
    if (part) box.append(element('h3', part.title))
    const isStop = step.stop?.includes(sentence)
    if (!isStop || part) rules = undefined
    if (isStop && !rules) {
      rules = element('div', undefined, 'stop-rules')
      box.append(rules)
    }
    ;(rules ?? box).append(element('p', sentence))
  }
  return box
}

// The Steps section. With ticks it adds a box to every step, a count and a way to start again.
function stepContent(steps: Step[], ticks?: Ticks): HTMLElement[] {
  const list = element('ol', undefined, 'steps')
  const tally = element('p', undefined, 'tally')
  const boxes: [string, HTMLInputElement][] = []
  const count = () => {
    tally.textContent = `${boxes.filter(([, box]) => box.checked).length} of ${steps.length} done`
  }
  const changed = () => {
    count()
    ticks!.onChange(boxes.filter(([, box]) => box.checked).map(([text]) => text))
  }
  for (const step of steps) {
    const item = element('li')
    item.append(stepText(step))
    if (step.image) item.append(picture(step.image, step.alt ?? ''))
    if (step.caption) item.append(element('p', step.caption, 'caption'))
    if (ticks) boxes.push([step.text, tickBox(item, ticks.done.includes(step.text), changed)])
    list.append(item)
  }
  if (!ticks) return [list]
  count()
  const again = element('button', 'Start again', 'back')
  again.type = 'button'
  again.addEventListener('click', () => {
    if (!window.confirm('Clear all your check marks for this guide?')) return
    for (const [, box] of boxes) {
      box.checked = false
      box.closest('li')!.classList.remove('done')
    }
    changed()
  })
  return [tally, list, again]
}

function comparisonBox(comparison: Comparison): HTMLElement {
  const box = element('div', undefined, 'comparison')
  box.append(
    element('h3', comparison.caption),
    element('p', 'Good', 'label good'),
    picture(comparison.good, comparison.goodAlt),
    element('p', 'Not this', 'label bad'),
    picture(comparison.bad, comparison.badAlt),
  )
  return box
}

function nextLink(next: NonNullable<Job['next']>): HTMLElement {
  const link = element('a', next.label, 'back')
  link.href = `#/job/${next.job}`
  return link
}

// How-to sections are for jobs you can try or practice. Not for Stop or Call a pro.
function howToSections(job: Job, ticks?: Ticks): HTMLElement[] {
  return [
    ...(job.steps?.length ? [section('Steps', ...stepContent(job.steps, ticks))] : []),
    section('Tools you’ll need (rough cost)', toolList(job.tools)),
    section('A practice step', element('p', job.practiceStep)),
    section('Common mistakes', bulletList(job.commonMistakes), ...(job.comparisons ?? []).map(comparisonBox)),
    section('How to tell it’s good enough', element('p', job.goodEnough)),
    ...[job.next, job.orNext].flatMap((next) => (next ? [nextLink(next)] : [])),
  ]
}

function bodySections(job: Job, decision: Decision, ticks?: Ticks): HTMLElement[] {
  if (decision.verdict === 'stop') return stopSections(decision)
  const canDoIt = decision.verdict === 'try-it' || decision.verdict === 'practice-first'
  return [bulletList(decision.reasons), ...(canDoIt ? howToSections(job, ticks) : []), ...consideredSection(job)]
}

// Draws the final screen. Stop shows why it's unsafe; Call a pro shows why a pro;
// Try it and Practice first also show the how-to.
export function renderVerdict(root: HTMLElement, job: Job, decision: Decision, ticks?: Ticks): void {
  const start = element('a', 'Start over', 'back')
  start.href = '#/'
  root.replaceChildren(
    element('p', job.title, 'progress'),
    ...verdictHeading(decision),
    ...bodySections(job, decision, ticks),
    element('p', DISCLAIMER, 'disclaimer'),
    start,
  )
}
