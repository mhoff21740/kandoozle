import { describe, expect, test } from 'vitest'
import { decide } from '../verdict'
import { forVariant } from '../variants'
import { calmAnswers, findJob } from './testHelpers'

describe('foam-board-wall', () => {
  const stepAt = (phrase: string) => findJob('foam-board-wall').steps!.findIndex((s) => s.text.includes(phrase))
  const stepText = (phrase: string) => findJob('foam-board-wall').steps![stepAt(phrase)].text

  test('proves the bare wall holds a screw before gluing, seals before the strips, and ends by covering the foam', () => {
    const order = ['Call your building department', 'Measure the wall', 'Plan the strips', 'Buy everything', 'Look at the bare wall again', 'Turn off the breakers', 'Cut and mark the strips', 'Drill one test hole', 'Glue the first sheet', 'Seal every joint', 'Put up the strips', 'Cover the foam'].map(stepAt)
    expect(order).not.toContain(-1)
    expect(order).toEqual([...order].sort((a, b) => a - b))
    expect(new Set(order).size).toBe(order.length)
    expect(order.at(-1)).toBe(findJob('foam-board-wall').steps!.length - 1)
  })

  // Figures come from the Johns Manville, Tapcon and DOE papers in the job's sources.
  test('states the sourced figures', () => {
    expect(stepText('Buy everything')).toContain('1-inch foam takes 3-1/4 inch screws, 1-1/2 inch foam takes 3-3/4 inch, and 2-inch foam takes 4-inch')
    expect(stepText('Buy everything')).toContain('flat head')
    expect(stepText('Drill one test hole')).toContain('1/4 inch longer than your screw')
    expect(stepText('Put up the strips')).toContain('no more than 24 inches apart')
    expect(stepText('Put up the strips')).toContain('1 inch into the wall')
    expect(stepText('Cover the foam')).toContain('at least 1/2 inch thick')
    expect(stepText('Seal every joint')).toMatch(/never add plastic/i)
    expect(stepText('Plan the strips')).toContain('2-1/2 inches out from the corner')
    expect(stepText('Plan the strips')).toContain('24, 48, 72')
    expect(stepText('Drill one test hole')).toContain('4 inches to one side')
  })

  // The room sits unused between the test hole and the strips, so the power goes on and off twice.
  test('turns the power back on after the test hole, and checks it again before the strips', () => {
    expect(stepText('Drill one test hole')).toContain('turn the breakers back on')
    expect(stepText('Put up the strips')).toContain('Do the whole breaker and tester check again')
  })

  test('a wall with outlets, or cable running along it, does not fit', () => {
    const wiring = findJob('foam-board-wall').questions.find((q) => q.id === 'wiring')!.text
    expect(wiring).toMatch(/^Is there any outlet, switch, light or electrical box on this wall, or any cable running along it/)
    expect(findJob('foam-board-wall').steps![0].text).toContain('outlets')
  })

  test('asks every safety question in full, and drilling experience decides try or practice', () => {
    const job = findJob('foam-board-wall')
    for (const q of job.questions) expect(q).not.toHaveProperty('coveredBy')
    expect(decide(job, { ...calmAnswers(job), 'drilled-before': 'yes' }).verdict).toBe('try-it')
    expect(decide(job, calmAnswers(job)).verdict).toBe('practice-first')
  })

  // "No" must always be the safe answer, and a pro's all-clear must let the reader carry on.
  test('its questions can be answered safely with a plain no', () => {
    const text = (id: string) => findJob('foam-board-wall').questions.find((q) => q.id === id)!.text
    expect(text('damp')).toContain('do you still need to do the damp test or the rain check')
    expect(text('wall-sound')).toMatch(/^Is there anything wrong with this wall that a structural engineer hasn't checked/)
    expect(text('gas-heat')).toContain("your building department hasn't told you")
    expect(findJob('hang-drywall').questions.find((q) => q.id === 'damp')!.text).toContain('If foam board covers the wall')
    expect(findJob('hang-drywall').questions.find((q) => q.id === 'framing')!.text).toContain('a small gap at the floor is fine')
    // Readers who come back partway are asked again, when foam may already hide the wall.
    for (const id of ['damp', 'coatings', 'wall-sound']) expect(text(id)).toContain('If foam already covers the wall')
  })

  test('the prep guide leads here, and hang drywall allows for foam behind the strips', () => {
    expect(findJob('basement-wall-prep').next?.job).toBe('foam-board-wall')
    expect(findJob('basement-wall-prep').orNext?.job).toBe('foam-stud-wall')
    expect(findJob('foam-board-wall').next?.job).toBe('hang-drywall/furring')
    expect(findJob('foam-stud-wall').next?.job).toBe('hang-drywall/wood')
    const furring = forVariant(findJob('hang-drywall'), 'furring')!.steps!.map((s) => s.text).join(' ')
    expect(furring).toContain('If foam board sits behind the strips')
    expect(furring).toContain('1/2-inch gap')
    for (const id of ['wood', 'metal']) {
      expect(forVariant(findJob('hang-drywall'), id)!.steps!.map((s) => s.text).join(' ')).toContain('If foam is behind the studs')
    }
  })
})
