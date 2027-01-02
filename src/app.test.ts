// @vitest-environment jsdom
import { beforeEach, expect, test, describe, vi } from 'vitest'
import { jobs } from './jobs'
import { renderApp } from './app'
import { findProgress, saveProgress } from './progress'
import { forVariant } from './variants'

beforeEach(() => localStorage.clear())

function linkCount(root: HTMLElement): number {
  return root.querySelectorAll('a[href^="#/job/"]').length
}

test('the home address shows the job list', () => {
  const root = document.createElement('div')
  renderApp(root, '', jobs)
  expect(linkCount(root)).toBe(jobs.length)
})

test('an address for a job that does not exist shows the job list', () => {
  const root = document.createElement('div')
  renderApp(root, '#/job/does-not-exist', jobs)
  expect(linkCount(root)).toBe(jobs.length)
})

test('a job address shows that job’s first question', () => {
  const root = document.createElement('div')
  renderApp(root, `#/job/${jobs[0].id}`, jobs)
  expect(root.textContent).toContain(`Question 1 of ${jobs[0].questions.length}`)
})

test('a result address with no saved answers goes back to that job’s check-in', () => {
  const root = document.createElement('div')
  const id = jobs[0].id
  window.location.hash = ''
  renderApp(root, `#/job/${id}/result`, jobs, new Map())
  expect(window.location.hash).toBe(`#/job/${id}`)
})

test('a result address with saved answers shows the verdict', () => {
  const root = document.createElement('div')
  const job = jobs.find((j) => j.id === 'drywall-cut-fit')!
  const answers = Object.fromEntries(job.questions.map((q) => [q.id, q.kind === 'safety' ? 'yes' : 'no'] as const))
  renderApp(root, `#/job/${job.id}/result`, jobs, new Map([[job.id, answers]]))
  expect(root.querySelector('h1')?.textContent).toBe('Stop')
})

const withVariants = {
  ...jobs.find((j) => j.id === 'drywall-cut-fit')!,
  id: 'fixture',
  title: 'Fixture',
  variants: [
    { id: 'a', label: 'Wood' },
    { id: 'b', label: 'Metal' },
  ],
}
const calm = Object.fromEntries(withVariants.questions.map((q) => [q.id, 'no' as const]))

function draw(hash: string, store = new Map()): HTMLElement {
  const root = document.createElement('div')
  window.location.hash = ''
  renderApp(root, hash, [withVariants], store)
  return root
}

function choices(root: HTMLElement): (string | null)[] {
  return Array.from(root.querySelectorAll('a[href^="#/job/fixture/"]'), (a) => a.getAttribute('href'))
}

test.each(['#/job/fixture', '#/job/fixture/nope', '#/job/fixture/result', '#/job/fixture/nope/result'])(
  '%s asks which variant',
  (hash) => {
    expect(choices(draw(hash))).toEqual(['#/job/fixture/a', '#/job/fixture/b'])
  },
)

test('the choice screen asks what kind of wall it is', () => {
  expect(draw('#/job/fixture').querySelector('h1')?.textContent).toBe('What kind of wall is it?')
})

test('the first screen of a guide says what the job is, and later questions do not', () => {
  expect(draw('#/job/fixture').textContent).toContain(withVariants.summary)
  const root = draw('#/job/fixture/a')
  expect(root.textContent).toContain('Fixture: Wood')
  expect(root.textContent).toContain(withVariants.summary)
  press(root, 'No')
  expect(root.textContent).toContain('Question 2 of')
  expect(root.textContent).not.toContain(withVariants.summary)
})

test('choosing a variant starts the check-in', () => {
  expect(draw('#/job/fixture/a').textContent).toContain('Question 1 of')
})

test('a variant result is titled with the choice', () => {
  expect(draw('#/job/fixture/a/result', new Map([['fixture/a', calm]])).textContent).toContain('Fixture: Wood')
})

test('answers for one variant do not open another’s result', () => {
  draw('#/job/fixture/b/result', new Map([['fixture/a', calm]]))
  expect(window.location.hash).toBe('#/job/fixture/b')
})

test('a next job with no variants is linked by its plain address', () => {
  const from = { ...withVariants, next: { job: 'drywall-cut-fit', label: 'Next' } }
  const root = document.createElement('div')
  renderApp(root, '#/job/fixture/a/result', [...jobs, from], new Map([['fixture/a', calm]]))
  expect(root.querySelector('a[href="#/job/drywall-cut-fit"]')).not.toBeNull()
})

test('a job without variants shows the list for an address that names one', () => {
  const root = document.createElement('div')
  renderApp(root, '#/job/drywall-cut-fit/foo', jobs)
  expect(root.querySelectorAll('a[href^="#/job/"]').length).toBe(jobs.length)
})

test('finishing a variant check-in saves the answers so its result opens', () => {
  const store = new Map()
  const root = draw('#/job/fixture/a', store)
  for (const question of withVariants.questions) {
    const buttons = Array.from(root.querySelectorAll('button.choice')) as HTMLButtonElement[]
    buttons.find((b) => b.textContent === 'No')!.click()
    expect(question.id).toBeTruthy()
  }
  expect(window.location.hash).toBe('#/job/fixture/a/result')
  renderApp(root, window.location.hash, [withVariants], store)
  expect(root.textContent).toContain('Fixture: Wood')
})

// Answers one check-in by tapping buttons; returns how many questions were asked.
function answer(root: HTMLElement, pick: (heading: string) => string = () => 'No'): number {
  let asked = 0
  while (!window.location.hash.endsWith('/result')) {
    const label = pick(root.querySelector('h1')!.textContent!)
    const button = Array.from(root.querySelectorAll('button.choice')).find((b) => b.textContent === label)
    ;(button as HTMLButtonElement).click()
    asked += 1
  }
  return asked
}

// A fresh in-memory store each time, as after a page reload.
function open(hash: string): HTMLElement {
  const root = document.createElement('div')
  window.location.hash = ''
  renderApp(root, hash, jobs, new Map())
  return root
}

function press(root: HTMLElement, start: string): void {
  Array.from(root.querySelectorAll('button')).find((b) => b.textContent!.startsWith(start))!.click()
}

const passInsulation = () => answer(open('#/job/insulate-wall/wood'))
const HANG = '#/job/hang-drywall/wood'
const CONFIRM = 'Same wall? Is any of this true today?'

test('after insulating, hanging asks one confirmation and then only the readiness question', () => {
  passInsulation()
  const root = open(HANG)
  expect(root.querySelector('h1')?.textContent).toBe(CONFIRM)
  expect(root.querySelectorAll('li').length).toBe(6)
  expect(root.textContent).toContain('Insulate a wall')
  press(root, 'No, none')
  expect(answer(root)).toBe(1)
  expect(window.location.hash).toBe(`${HANG}/result`)
})

test('the confirmed answers reach the verdict', () => {
  passInsulation()
  const store = new Map()
  const root = document.createElement('div')
  renderApp(root, HANG, jobs, store)
  press(root, 'No, none')
  answer(root)
  renderApp(root, window.location.hash, jobs, store)
  expect(root.querySelector('h1')?.textContent).not.toBe('Stop')
})

test('saying it may not be so asks everything, and keeps asking if the reader leaves', () => {
  passInsulation()
  const root = open(HANG)
  press(root, 'Yes, not sure')
  expect(root.textContent).toContain('Question 1 of 7')
  expect(open(HANG).textContent).toContain('Question 1 of 7')
})

test.each(['#/job/insulate-wall/wood', '#/job/tape-drywall', '#/job/light-switch-replace'])(
  'one danger answer in %s forgets the earlier check, even if the reader leaves',
  (hash) => {
    passInsulation()
    press(open(hash), 'Not sure')
    expect(open(HANG).textContent).toContain('Question 1 of 7')
  },
)

test('another wall type, or nothing saved, asks everything', () => {
  expect(open(HANG).textContent).toContain('Question 1 of 7')
  passInsulation()
  expect(open('#/job/hang-drywall/metal').textContent).toContain('Question 1 of 7')
})

test.each([
  ['foam-board-wall', 'hang-drywall/furring'],
  ['foam-stud-wall', 'hang-drywall/wood'],
])('after %s, its next link opens %s and asks everything', (foam, target) => {
  answer(open(`#/job/${foam}`))
  const root = open(`#/job/${jobs.find((j) => j.id === foam)!.next!.job}`)
  expect(root.textContent).toContain('Question 1 of 7')
  expect(answer(root)).toBe(7)
  expect(window.location.hash).toBe(`#/job/${target}/result`)
})

test('the tape guide is asked in full after hanging', () => {
  answer(open(HANG))
  expect(open('#/job/tape-drywall').textContent).toContain('Question 1 of 5')
})

describe('saved progress', () => {
  const guide = jobs.find((j) => j.id === 'drywall-cut-fit')!
  const key = guide.id
  const first = guide.steps![0].text
  const allNo = Object.fromEntries(guide.questions.map((q) => [q.id, 'no' as const]))

  function open(hash: string, store = new Map(), list = jobs) {
    const root = document.createElement('div')
    window.location.hash = ''
    document.body.replaceChildren(root)
    renderApp(root, hash, list, store)
    const click = (label: string) => [...root.querySelectorAll('button')].find((b) => b.textContent === label)!.click()
    return { root, store, click }
  }
  const heading = (root: HTMLElement) => root.querySelector('h1')?.textContent
  const boxes = (root: HTMLElement) => [...root.querySelectorAll<HTMLInputElement>('.steps input')]
  const welcome = 'Welcome back. Is any of this true today?'

  test('ticks survive a reload after one safety screen', () => {
    const before = open(`#/job/${key}`)
    for (const question of guide.questions) before.click(question.kind === 'safety' ? 'No' : 'Yes')
    const result = open(`#/job/${key}/result`, before.store)
    boxes(result.root)[0].click()

    const later = open(`#/job/${key}`)
    expect(heading(later.root)).toBe(welcome)
    expect(later.root.textContent).toContain(`You have done 1 of ${guide.steps!.length} steps.`)
    expect(later.root.textContent).not.toContain('Question 1 of')
    later.click('No, none of these')
    expect(window.location.hash).toBe(`#/job/${key}/result`)
    expect(boxes(open(`#/job/${key}/result`, later.store).root)[0].checked).toBe(true)
  })

  test('a reload on the result address shows the welcome screen', () => {
    saveProgress(key, [first], allNo, new Date(2026, 11, 28))
    const { root } = open(`#/job/${key}/result`)
    expect(heading(root)).toBe(welcome)
    expect(root.textContent).toContain('You last worked on this on December 28, 2026.')
  })

  test('Yes or not sure asks everything and keeps ticks', () => {
    saveProgress(key, [first], allNo)
    localStorage.setItem('nofeardiy-app:passed', '{"x":{"date":"2026-12-28"}}')
    const { root, click } = open(`#/job/${key}`)
    click('Yes or not sure')
    expect(root.textContent).toContain(`Question 1 of ${guide.questions.length}`)
    expect(findProgress(key)?.done).toEqual([first])
    expect(localStorage.getItem('nofeardiy-app:passed')).toBeNull()
  })

  test('a redone check-in replaces the saved answers', () => {
    saveProgress(key, [first], allNo)
    const { click } = open(`#/job/${key}`)
    click('Yes or not sure')
    for (const question of guide.questions) click(question.kind === 'safety' ? 'Yes' : 'No')
    expect(Object.values(findProgress(key)!.answers)).toContain('yes')
    expect(heading(open(`#/job/${key}`).root)).not.toBe(welcome)
  })

  const safety = guide.questions.find((q) => q.kind === 'safety')!
  const { [safety.id]: _gone, ...oneMissing } = allNo
  test.each([
    ['no ticks', [], allNo],
    ['only reworded steps', ['Old wording.'], allNo],
    ['a question with no saved answer', [first], oneMissing],
    ['a saved safety yes', [first], { ...allNo, [safety.id]: 'yes' as const }],
  ])('normal check-in with %s', (_name, done, answers) => {
    saveProgress(key, done, answers)
    expect(open(`#/job/${key}`).root.textContent).toContain('Question 1 of')
  })

  test('a safety yes forgets the old answers, even if the reader then leaves', () => {
    const before = open(`#/job/${key}`)
    for (const question of guide.questions) before.click(question.kind === 'safety' ? 'No' : 'Yes')
    boxes(open(`#/job/${key}/result`, before.store).root)[0].click()

    const later = open(`#/job/${key}`, before.store)
    later.click('Yes or not sure')
    later.click('Yes') // the first question is a safety one; the reader leaves here
    expect(guide.questions[0].kind).toBe('safety')
    expect(boxes(open(`#/job/${key}/result`, before.store).root)).toEqual([])
    expect(heading(open(`#/job/${key}`, before.store).root)).not.toBe(welcome)
    expect(findProgress(key)?.done).toEqual([first])
  })

  test('normal check-in when a saved readiness answer is not yes or no', () => {
    const readiness = guide.questions.find((q) => q.kind === 'readiness')!
    saveProgress(key, [first], { ...allNo, [readiness.id]: 'not-sure' })
    expect(open(`#/job/${key}`).root.textContent).toContain('Question 1 of')
  })

  test('a returning reader lands on their first unticked step, once', () => {
    const scroll = vi.fn()
    Element.prototype.scrollIntoView = scroll
    try {
      saveProgress(key, [first], allNo)
      const welcomeBack = open(`#/job/${key}`)
      welcomeBack.click('No, none of these')
      const { root } = open(`#/job/${key}/result`, welcomeBack.store)
      expect(scroll).toHaveBeenCalledTimes(1)
      expect(scroll.mock.contexts[0]).toBe(root.querySelector('.steps li:not(.done)'))
      open(`#/job/${key}/result`, welcomeBack.store)
      expect(scroll).toHaveBeenCalledTimes(1)
    } finally {
      delete (Element.prototype as Partial<Element>).scrollIntoView
    }
  })

  test('wood ticks do not appear for metal', () => {
    saveProgress('fixture/a', [first], allNo)
    expect(heading(open('#/job/fixture/a', new Map(), [withVariants]).root)).toBe(welcome)
    expect(open('#/job/fixture/b', new Map(), [withVariants]).root.textContent).toContain('Question 1 of')
    expect(forVariant(withVariants, 'b')!.steps![0].text).toBe(first)
  })
})
