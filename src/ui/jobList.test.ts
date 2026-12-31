// @vitest-environment jsdom
import { beforeEach, describe, expect, it, test } from 'vitest'
import { jobs } from '../jobs'
import { saveProgress } from '../progress'
import { forVariant } from '../variants'
import { renderJobList, WALL_STAGES } from './jobList'

test('shows one link per job with its title and summary', () => {
  const root = document.createElement('div')
  renderJobList(root, jobs)

  const links = Array.from(root.querySelectorAll('a'))
  expect(links).toHaveLength(jobs.length)
  for (const job of jobs) {
    const link = links.find((a) => a.getAttribute('href') === `#/job/${job.id}`)
    expect(link, job.id).toBeDefined()
    expect(link?.textContent).toContain(job.title)
    expect(link?.textContent).toContain(job.summary)
  }
})

test('lists the jobs in alphabetical order by title', () => {
  const titles = jobs.map((j) => j.title)
  expect(titles).toEqual([...titles].sort((a, b) => a.localeCompare(b)))
})

test('each job card has one decorative icon that adds no text', () => {
  const root = document.createElement('div')
  renderJobList(root, jobs)
  for (const link of Array.from(root.querySelectorAll('a'))) {
    expect(link.querySelectorAll('svg')).toHaveLength(1)
    expect(link.querySelector('svg')?.textContent).toBe('')
  }
})

describe('front page groups', () => {
  const draw = (list = jobs) => {
    const root = document.createElement('div')
    renderJobList(root, list)
    return root
  }
  const ids = (root: HTMLElement) =>
    [...root.querySelectorAll('a')].map((a) => a.getAttribute('href')!.replace('#/job/', ''))

  it('puts the small jobs first, then the wall guides in working order, each once', () => {
    expect(ids(draw())).toEqual([
      'drywall-cut-fit',
      'drywall-patch-hole',
      'light-switch-replace',
      'basement-wall-prep',
      'foam-board-wall',
      'foam-stud-wall',
      'insulate-wall',
      'hang-drywall',
      'tape-drywall',
      'paint-drywall',
    ])
  })

  it('names the two groups and every stage', () => {
    const root = draw()
    expect([...root.querySelectorAll('h2')].map((h) => h.textContent)).toEqual(['Small jobs', 'Finish a basement wall'])
    expect([...root.querySelectorAll('h3')].map((h) => h.textContent)).toEqual([
      '1. Get the wall ready',
      '2. Insulate it: pick one',
      '3. Cover it',
      '4. Smooth the joints',
      '5. Paint it',
    ])
  })

  it('lists only guides that exist', () => {
    for (const id of WALL_STAGES.flatMap((stage) => stage.jobs)) expect(jobs.map((j) => j.id)).toContain(id)
  })

  it('shows a guide nobody has placed yet with the small jobs', () => {
    const root = draw([...jobs, { ...jobs[0], id: 'brand-new' }])
    expect(ids(root).indexOf('brand-new')).toBe(3)
  })
})

describe('progress on the job list', () => {
  beforeEach(() => localStorage.clear())
  const lines = () => {
    const root = document.createElement('div')
    renderJobList(root, jobs)
    return [...root.querySelectorAll('.job-progress')].map((line) => [
      line.closest('a')!.getAttribute('href'),
      line.textContent,
    ])
  }

  it('shows how far a started guide is', () => {
    const steps = jobs.find((j) => j.id === 'drywall-cut-fit')!.steps!
    saveProgress('drywall-cut-fit', steps.slice(0, 3).map((step) => step.text), {})
    expect(lines()).toEqual([['#/job/drywall-cut-fit', `3 of ${steps.length} steps done`]])
  })

  it('names the wall when a guide has versions', () => {
    const wood = forVariant(jobs.find((j) => j.id === 'hang-drywall')!, 'wood')!
    saveProgress('hang-drywall/wood', [wood.steps![0].text], {})
    expect(lines()).toEqual([
      ['#/job/hang-drywall', `Wood studs (2x3, 2x4 or 2x6): 1 of ${wood.steps!.length} steps done`],
    ])
  })

  it('shows nothing for guides not started, or when no saved step is left in the guide', () => {
    saveProgress('drywall-cut-fit', ['A step that was reworded.'], {})
    expect(lines()).toEqual([])
  })
})
