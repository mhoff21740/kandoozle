import { describe, expect, test } from 'vitest'
import { decide } from '../verdict'
import { calmAnswers, findJob } from './testHelpers'

describe('bedroom-check', () => {
  const job = () => findJob('bedroom-check')
  const stepAt = (phrase: string) => job().steps!.findIndex((s) => s.text.includes(phrase))
  const step = (phrase: string) => job().steps![stepAt(phrase)]

  test('makes tonight safe first, and settles everything before the calls and the result', () => {
    const order = ['Know the words', 'Make tonight safe', 'Measure the window', 'Check both kinds of alarm', 'Measure the ceiling', 'Check the heat', 'Test for radon', 'holding up', 'old materials', 'Draw the room', 'Call your building department', 'Call a licensed electrician', 'Read your result', 'Before anyone sleeps here'].map(stepAt)
    expect(order).toEqual([...order.keys()])
    expect(job().steps).toHaveLength(order.length)
  })

  // Window, ceiling and radon figures come from the county, city and EPA pages in the job's sources.
  test('states the sourced figures, and says every window test must pass', () => {
    const window = step('Measure the window').text
    for (const figure of ['821', '5.7 square feet', '720', '5 square feet', '24 inches high', '20 inches wide', '44 inches']) expect(window).toContain(figure)
    expect(window).toContain('must pass every one')
    expect(step('Measure the ceiling').text).toContain('7 feet')
    expect(step('Test for radon').text).toContain('4 pCi/L')
  })

  test('nobody sleeps there while the way out or the smoke alarm is in doubt', () => {
    expect(step('Make tonight safe').stop?.join(' ')).toContain('Nobody sleeps in this room')
    expect(step('Check both kinds of alarm').text).toContain("doesn't notice smoke")
  })

  test('a room with no way out is for a pro, and a room with one shows the steps', () => {
    expect(decide(job(), { ...calmAnswers(job()), 'way-out': 'no' }).verdict).toBe('call-a-pro')
    expect(decide(job(), { ...calmAnswers(job()), 'way-out': 'yes' }).verdict).toBe('try-it')
  })

  test('never claims a place has approved 2x3, and says which walls have no steps yet', () => {
    expect(JSON.stringify(job())).not.toContain('Washington County')
    for (const phrase of ['wall with an outside door', 'wall with a window', 'finished ceiling', 'old drywall']) expect(step('Read your result').text).toContain(phrase)
  })

  // Each of these came from the standalone review of the finished text.
  test('keeps people out of the room wherever a check fails or an answer stops them', () => {
    const stops = (phrase: string) => step(phrase).stop?.join(' ')
    expect(step('Measure the window').text).toContain('fixed ladder or steps')
    expect(stops('Measure the window')).toMatch(/dug-out space fails.*nobody sleeps here/)
    for (const phrase of ['Make tonight safe', 'Check both kinds of alarm']) expect(stops(phrase)).toContain('carbon monoxide alarm outside it')
    expect(stops('Call your building department')).toContain('nobody sleeps in it')
    expect(stops('Before anyone sleeps here')).toContain('Nobody sleeps here')
    for (const id of ['pipes', 'gas-heat', 'structure', 'damp']) {
      const q = job().questions.find((q) => q.id === id)!
      expect(q.kind === 'safety' && q.stopGuidance, id).toMatch(/[Nn]obody should sleep here/)
    }
  })

  test('a professional all-clear lets the reader carry on', () => {
    const text = (id: string) => job().questions.find((q) => q.id === id)!.text
    expect(text('structure')).toContain("Don't count anything a structural engineer has checked")
    expect(text('gas-heat')).toContain("Don't count one that your building department")
  })

  test('uses the average of two radon tests, and unplugs the air conditioner', () => {
    expect(step('Test for radon').text).toContain('Add the two results and divide by 2')
    expect(step('Make tonight safe').text).toContain('unplug it')
  })

  test('leads to the paneling or the wall prep, and every guide that starts on a wall sends bedrooms here', () => {
    expect([job().next?.job, job().orNext?.job]).toEqual(['paneling-removal', 'basement-wall-prep'])
    for (const id of ['paneling-removal', 'basement-wall-prep', 'foam-board-wall', 'foam-stud-wall', 'insulate-wall', 'window-wall-plan']) expect(JSON.stringify(findJob(id))).toContain(job().title + ' guide')
  })
})
