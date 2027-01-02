// @vitest-environment jsdom
import { describe, expect, vi, test } from 'vitest'
import { jobs } from '../jobs'
import type { Decision, Verdict } from '../types'
import { renderVerdict } from './verdictPage'

const job = jobs.find((j) => j.id === 'drywall-cut-fit')!
const DISCLAIMER = 'general guidance, not professional advice. If you’re unsure about anything, contact the right professional'

function draw(decision: Decision): HTMLElement {
  const root = document.createElement('div')
  renderVerdict(root, job, decision)
  return root
}

const stopDecision: Decision = {
  verdict: 'stop',
  reasons: [],
  stopNotes: [{ question: 'Could there be live wires here?', guidance: 'Find the breaker and test first.' }],
}
const practiceDecision: Decision = {
  verdict: 'practice-first',
  reasons: ['A first cut is easy to get wrong.'],
  stopNotes: [],
}

describe('Stop page', () => {
  test('shows every stop note and the label, and no tools or practice steps', () => {
    const root = draw(stopDecision)
    expect(root.querySelector('h1')?.textContent).toBe('Stop')
    expect(root.textContent).toContain('Could there be live wires here?')
    expect(root.textContent).toContain('Find the breaker and test first.')
    expect(root.textContent).not.toContain(job.tools[0].name)
    expect(root.textContent).not.toContain(job.practiceStep)
  })
})

describe('Practice-first page', () => {
  test('shows reasons, tools with cost, practice step, mistakes and the good-enough check', () => {
    const text = draw(practiceDecision).textContent ?? ''
    expect(text).toContain('A first cut is easy to get wrong.')
    for (const tool of job.tools) {
      expect(text).toContain(tool.name)
      expect(text).toContain(tool.cost)
    }
    expect(text).toContain(job.practiceStep)
    for (const mistake of job.commonMistakes) expect(text).toContain(mistake)
    expect(text).toContain(job.goodEnough)
  })

  test('lists what we considered, with the reason for each hazard that does not apply', () => {
    const text = draw(practiceDecision).textContent ?? ''
    expect(job.notApplicable.length).toBeGreaterThan(0)
    for (const entry of job.notApplicable) expect(text).toContain(entry.reason)
  })
})

describe('Call a pro page', () => {
  test('gives the reasons and what we considered, but no tools or practice steps', () => {
    const root = draw({ verdict: 'call-a-pro', reasons: ['A mistake here can cause a fire.'], stopNotes: [] })
    const text = root.textContent ?? ''
    expect(root.querySelector('h1')?.textContent).toBe('Call a pro')
    expect(text).toContain('A mistake here can cause a fire.')
    expect(text).toContain(job.notApplicable[0].reason)
    expect(text).not.toContain(job.tools[0].name)
    expect(text).not.toContain(job.practiceStep)
    expect(text).not.toContain(job.goodEnough)
  })
})

describe('every verdict', () => {
  const verdicts: Verdict[] = ['try-it', 'practice-first', 'call-a-pro', 'stop']

  test.each(verdicts)('%s shows the disclaimer and a Start over link', (verdict) => {
    const decision: Decision = verdict === 'stop' ? stopDecision : { verdict, reasons: ['Because.'], stopNotes: [] }
    const root = draw(decision)
    expect(root.textContent).toContain(DISCLAIMER)
    expect(root.querySelector('a[href="#/"]')).not.toBeNull()
  })
})

describe('encouragement', () => {
  const lines: Record<string, string> = {
    'try-it': 'You’ve got this. Take your time.',
    'practice-first': 'Good news: a little practice makes this doable.',
  }

  test.each(Object.keys(lines))('%s gets one encouraging line and a check icon', (verdict) => {
    const root = draw({ verdict: verdict as Verdict, reasons: ['Because.'], stopNotes: [] })
    expect(root.querySelectorAll('.verdict-line')).toHaveLength(1)
    expect(root.querySelector('.verdict-line')?.textContent).toBe(lines[verdict])
    expect(root.querySelector('h1 svg')).not.toBeNull()
    expect(root.querySelector('h1')?.textContent).not.toContain('You’ve')
  })

  test.each(['call-a-pro', 'stop'] as const)('%s stays serious: no line and no icon', (verdict) => {
    const decision: Decision = verdict === 'stop' ? stopDecision : { verdict, reasons: ['Because.'], stopNotes: [] }
    const root = draw(decision)
    expect(root.querySelector('.verdict-line')).toBeNull()
    expect(root.querySelector('svg')).toBeNull()
  })
})

describe('numbered steps', () => {
  const withSteps = {
    ...job,
    steps: [{ text: 'Trim the loose paper.' }, { text: 'Stick on the patch.', image: 'steps/x/2.webp', alt: 'A mesh patch.' }],
  }

  function drawSteps(verdict: Verdict): HTMLElement {
    const root = document.createElement('div')
    renderVerdict(root, withSteps, verdict === 'stop' ? stopDecision : { verdict, reasons: ['Because.'], stopNotes: [] })
    return root
  }

  test.each(['try-it', 'practice-first'] as const)('%s shows the steps in order, with their pictures', (verdict) => {
    const root = drawSteps(verdict)
    const items = root.querySelectorAll('ol.steps li')
    expect(items).toHaveLength(2)
    expect(items[0].textContent).toBe('Trim the loose paper.')
    expect(items[0].querySelector('img')).toBeNull()
    const image = items[1].querySelector('img')
    expect(image?.getAttribute('src')).toBe(`${import.meta.env.BASE_URL}steps/x/2.webp`)
    expect(image?.getAttribute('alt')).toBe('A mesh patch.')
    expect(image?.getAttribute('loading')).toBe('lazy')
  })

  test.each(['call-a-pro', 'stop'] as const)('%s shows no steps', (verdict) => {
    expect(drawSteps(verdict).querySelector('ol.steps')).toBeNull()
  })

  test('a job without steps has no Steps section', () => {
    const root = document.createElement('div')
    renderVerdict(root, { ...job, steps: undefined }, practiceDecision)
    expect(root.querySelector('ol.steps')).toBeNull()
  })
})

test('a step caption shows under its step', () => {
  const root = document.createElement('div')
  renderVerdict(root, { ...job, steps: [{ text: 'Cut.', caption: 'Stay clear.' }] }, practiceDecision)
  expect(root.querySelector('ol.steps li .caption')?.textContent).toBe('Stay clear.')
})

test('a step shows one sentence per line, with part titles and its stop rules boxed together', () => {
  const text = 'Drill a hole. Keep it level. Look inside. If wet, stop. Call a pro. Wipe it.'
  const step = { text, parts: [{ title: 'Look first', from: 'Look inside.' }], stop: ['If wet, stop.', 'Call a pro.'] }
  const root = document.createElement('div')
  renderVerdict(root, { ...job, steps: [step] }, practiceDecision)
  const box = root.querySelector('.step-text')!
  expect([...box.children].map((el) => el.tagName + (el.className && `.${el.className}`))).toEqual(['P', 'P', 'H3', 'P', 'DIV.stop-rules', 'P'])
  expect(box.querySelector('h3')?.textContent).toBe('Look first')
  expect([...box.querySelectorAll('.stop-rules p')].map((p) => p.textContent)).toEqual(['If wet, stop.', 'Call a pro.'])
  expect([...box.querySelectorAll('p')].map((p) => p.textContent).join(' ')).toBe(text)
})

describe('comparisons', () => {
  const comparisons = [{ caption: 'Gap', good: 'compare/a.webp', goodAlt: 'Small gap.', bad: 'compare/b.webp', badAlt: 'Forced in.' }]

  test('shows the good picture then the bad one, each labeled in words', () => {
    const root = document.createElement('div')
    renderVerdict(root, { ...job, comparisons }, practiceDecision)
    const box = root.querySelector('.comparison')!
    expect(Array.from(box.querySelectorAll('.label')).map((l) => l.textContent)).toEqual(['Good', 'Not this'])
    expect(Array.from(box.querySelectorAll('img')).map((i) => i.alt)).toEqual(['Small gap.', 'Forced in.'])
  })

  test('are not shown on a Stop page', () => {
    const root = document.createElement('div')
    renderVerdict(root, { ...job, comparisons }, stopDecision)
    expect(root.querySelector('.comparison')).toBeNull()
  })
})

describe('tool pictures', () => {
  test('shows a decorative picture beside each tool that has one', () => {
    const root = document.createElement('div')
    const tools = [{ name: 'Tape measure', cost: '$5', image: 'tools/tape-measure.webp' }, { name: 'Rag', cost: '$1' }]
    renderVerdict(root, { ...job, tools }, practiceDecision)
    const items = Array.from(root.querySelectorAll('ul.tools li'))
    expect(items.map((i) => i.querySelectorAll('img').length)).toEqual([1, 0])
    expect(items[0].querySelector('img')?.getAttribute('alt')).toBe('')
    expect(items[0].textContent).toContain('Tape measure')
  })
})

test('leaves out "What we considered" when there is nothing to list', () => {
  const root = document.createElement('div')
  renderVerdict(root, { ...job, notApplicable: [] }, practiceDecision)
  expect(root.textContent).not.toContain('What we considered')
})

describe('next job link', () => {
  const next = { job: 'later/a', label: 'Next: Later' }
  const links = (verdict: Verdict, withNext = true) => {
    const root = document.createElement('div')
    const decision = verdict === 'stop' ? stopDecision : { verdict, reasons: ['Why.'], stopNotes: [] }
    renderVerdict(root, withNext ? { ...job, next } : job, decision)
    return Array.from(root.querySelectorAll('a'))
      .filter((a) => a.textContent?.startsWith('Next'))
      .map((a) => [a.textContent, a.getAttribute('href')])
  }

  test.each(['try-it', 'practice-first'] as const)('shows once on %s', (verdict) => {
    expect(links(verdict)).toEqual([['Next: Later', '#/job/later/a']])
  })

  test.each(['stop', 'call-a-pro'] as const)('never shows on %s', (verdict) => {
    expect(links(verdict)).toEqual([])
  })

  test.each([['try-it', 2], ['practice-first', 2], ['stop', 0]] as const)('a second choice on %s: %i links', (verdict, count) => {
    const prep = jobs.find((j) => j.id === 'basement-wall-prep')!
    const root = document.createElement('div')
    renderVerdict(root, prep, verdict === 'stop' ? stopDecision : { verdict, reasons: ['Why.'], stopNotes: [] })
    const hrefs = [...root.querySelectorAll('a')].map((a) => a.getAttribute('href')).filter((href) => href !== '#/')
    expect(hrefs).toEqual(['#/job/foam-board-wall', '#/job/foam-stud-wall'].slice(0, count))
  })

  test('does not show for a job without one', () => {
    expect(links('try-it', false)).toEqual([])
  })
})

describe('step check boxes', () => {
  const twoSteps = { ...job, steps: [{ text: 'Trim the loose paper.' }, { text: 'Stick on the patch.' }] }

  function drawTicks(done: string[] = [], decision: Decision = practiceDecision) {
    const root = document.createElement('div')
    const onChange = vi.fn()
    document.body.append(root)
    renderVerdict(root, twoSteps, decision, { done, onChange })
    const boxes = () => [...root.querySelectorAll<HTMLInputElement>('ol.steps input[type=checkbox]')]
    const tally = () => root.querySelector('.tally')?.textContent
    const again = () => [...root.querySelectorAll('button')].find((b) => b.textContent === 'Start again')!
    return { root, onChange, boxes, tally, again }
  }

  test('each step has a Done box, ticked from saved wording', () => {
    const { boxes, tally } = drawTicks(['Stick on the patch.'])
    expect(boxes().map((b) => b.checked)).toEqual([false, true])
    expect(boxes().map((b) => b.closest('li')!.classList.contains('done'))).toEqual([false, true])
    expect(boxes().map((b) => b.closest('label')!.textContent)).toEqual(['Done', 'Done'])
    expect(tally()).toBe('1 of 2 done')
  })

  test('ticking reports the wording', () => {
    const { boxes, tally, onChange } = drawTicks()
    boxes()[0].click()
    expect(onChange).toHaveBeenLastCalledWith(['Trim the loose paper.'])
    expect(tally()).toBe('1 of 2 done')
    boxes()[0].click()
    expect(onChange).toHaveBeenLastCalledWith([])
  })

  test('saved wording that no longer exists is not counted', () => {
    expect(drawTicks(['Old wording.']).tally()).toBe('0 of 2 done')
  })

  test('Start again clears only after a yes', () => {
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false)
    const { boxes, tally, again, onChange } = drawTicks(['Stick on the patch.'])
    again().click()
    expect(onChange).not.toHaveBeenCalled()
    expect(tally()).toBe('1 of 2 done')
    confirm.mockReturnValue(true)
    again().click()
    expect(onChange).toHaveBeenLastCalledWith([])
    expect(boxes().some((b) => b.checked)).toBe(false)
    expect(tally()).toBe('0 of 2 done')
    confirm.mockRestore()
  })

  test('stop shows no boxes', () => {
    expect(drawTicks([], stopDecision).root.querySelector('input')).toBeNull()
  })
})
