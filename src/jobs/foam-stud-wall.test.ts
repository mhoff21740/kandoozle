import { describe, expect, test } from 'vitest'
import { decide } from '../verdict'
import { forVariant } from '../variants'
import { calmAnswers, findJob } from './testHelpers'

describe('foam-stud-wall', () => {
  const job = () => findJob('foam-stud-wall')
  const stepAt = (phrase: string) => job().steps!.findIndex((s) => s.text.includes(phrase))
  const stepText = (phrase: string) => job().steps![stepAt(phrase)].text

  test('tests the floor before gluing, marks and frames after sealing, and waits for the electrician before drywall', () => {
    const order = ['Call your building department', 'Measure the wall', 'Buy everything', 'Turn off the breakers', 'Drill one test hole', 'Glue the first sheet', 'Seal every joint', 'Mark where the frame goes', 'Fasten the top plate', 'Fasten the bottom plate', 'Put in the studs', 'Add fireblocking', 'Stop for the electrician', 'Add batts only if', 'Cover the frame'].map(stepAt)
    expect(order).not.toContain(-1)
    expect(order).toEqual([...order].sort((a, b) => a - b))
    expect(order.at(-1)).toBe(job().steps!.length - 1)
    expect(job().steps).toHaveLength(22)
  })

  test('states its key figures', () => {
    expect(stepText('Measure the wall')).toContain('16 inches on center')
    expect(stepText('Fasten the bottom plate')).toContain('treated')
    expect(stepText('Add fireblocking')).toContain('every 10 feet')
    expect(stepText('Stop for the electrician')).toContain('protector plates')
    expect(stepText('Cover the frame')).toContain('at least 1/2 inch thick')
    expect(stepText('Seal every joint')).toMatch(/never add plastic/i)
  })

  test('protects ears, eyes and lungs, and keeps the stop rules, wherever the floor is drilled', () => {
    for (const phrase of ['Drill one test hole', 'Fasten the bottom plate']) {
      expect(stepText(phrase)).toContain('ear protection')
      expect(stepText(phrase)).toContain('N95')
      expect(stepText(phrase)).toContain('asbestos')
    }
    expect(stepText('Drill one test hole')).toContain('turn the breakers back on')
    expect(stepText('Fasten the bottom plate')).toContain('breaker and tester check again')
  })

  test('glues only once the floor screw held and the electrician is booked', () => {
    expect(stepText('Glue the first sheet')).toContain('floor test screw held')
    expect(stepText('Glue the first sheet')).toContain('electrician')
    // The foam guide's wood strips are not part of this wall; a "plastic strip" over a drain still is.
    for (const step of job().steps!) expect(step.text).not.toMatch(/strips|floor mark/i)
  })

  // Each of these came from the safety review of the finished text.
  test('checks for cables and pipes before anything is screwed overhead', () => {
    expect(stepText('Mark where the frame goes')).toContain('breaker and tester check again')
    expect(stepText('Mark where the frame goes')).toContain('Never clamp the plate over a cable')
    expect(stepText('Fasten the top plate')).toContain('breaker and tester check')
  })

  test('says where each board goes, so the frame can actually be built', () => {
    expect(stepText('Mark where the frame goes')).toContain('BACK edge')
    expect(stepText('Fasten the top plate')).toContain('strip of 1/2 inch drywall')
    expect(stepText('Fasten the top plate')).toContain('3-1/2 inch')
    expect(stepText('Fasten the bottom plate')).toContain('Drill all the holes')
    expect(stepText('Fasten the bottom plate')).toContain('2 inches from any stud mark')
    expect(stepText('Put in the studs')).toContain('never on the front edge')
    expect(stepText('Put in the studs')).toContain('treated')
    expect(stepText('Measure the wall')).toContain('3/4 inch, then 16, 32, 48')
  })

  test('allows glued fireblocks to be resealed, and buys what is needed before the foam goes up', () => {
    expect(stepText('Stop for the electrician')).toContain('seal the holes')
    for (const item of ['foam boards', 'drywall screws', 'T-square', 'protector plates']) expect(stepText('Buy everything')).toContain(item)
    expect(stepText('Add fireblocking')).toContain('wide side of the stud')
  })

  test('allows new outlets, and stops for floor and tile dangers', () => {
    const text = (id: string) => job().questions.find((q) => q.id === id)!.text
    expect(text('wiring')).toContain('New outlets are fine')
    expect(text('wiring')).toContain('on or along this wall')
    expect(text('pipes')).toContain('inside the floor')
    expect(text('coatings')).toContain('floor tiles')
    expect(text('wall-sound')).toContain('post-tensioned')
    for (const id of ['damp', 'coatings', 'wall-sound']) expect(text(id)).toContain('If foam already covers the wall')
    expect(decide(job(), { ...calmAnswers(job()), 'built-before': 'yes' }).verdict).toBe('try-it')
    expect(decide(job(), calmAnswers(job())).verdict).toBe('practice-first')
  })
})

test('batts in a 2x3 wall are optional, unfaced and sized for its depth', () => {
  const batts = findJob('foam-stud-wall').steps!.find((s) => s.text.startsWith('Add batts only if'))!.text
  for (const phrase of ['unfaced', '2-1/2 inch', 'Never add plastic', 'breaker and tester check again']) expect(batts).toContain(phrase)
  // The batts and the foam are settled together, before any foam is up and bare.
  const step = (phrase: string) => findJob('foam-stud-wall').steps!.find((s) => s.text.startsWith(phrase))!
  expect(step('Call your building department').text).toContain('how thick must the foam be')
  expect(step('Buy everything').stop?.join(' ')).toContain("can't find a batt they accept")
  expect(step('Buy everything').text).toContain('foil or plastic face')
  expect(batts).toContain('framing, fireblocking and wiring inspections')
  expect(findJob('foam-stud-wall').steps!.at(-1)!.text).toContain('empty unless your building department asked for batts')
  for (const id of ['wood', 'metal']) {
    expect(forVariant(findJob('hang-drywall'), id)!.steps!.map((s) => s.text).join(' ')).toContain('empty unless your building department asked for unfaced batts')
  }
})
