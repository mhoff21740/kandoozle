import { describe, expect, test } from 'vitest'
import { decide } from '../verdict'
import { calmAnswers, findJob } from './testHelpers'

describe('window-wall-plan', () => {
  const job = () => findJob('window-wall-plan')
  const stepAt = (start: string) => job().steps!.findIndex((s) => s.text.startsWith(start))
  const stops = (start: string) => job().steps![stepAt(start)].stop?.join(' ')

  test('tests, asks and signs before anything comes off, and checks after each person works', () => {
    const order = ['Know the words', 'Check and measure', 'Get old materials tested', 'Call your building department', 'Find a contractor', 'Get it in writing', 'Clear and prep', 'Let the contractor', 'Build the rest', 'Do the last check'].map(stepAt)
    expect(order).toEqual([...order.keys()])
    expect(job().steps).toHaveLength(order.length)
  })

  test('keeps its red warnings', () => {
    expect(stops('Get old materials tested')).toContain('Nothing comes off yet')
    expect(stops('Find a contractor')).toContain("Don't build the window part yourself.")
    expect(stops('Clear and prep')).toContain('written list')
    expect(stops('Let the contractor')).toContain('No strip, stud or board may cross the window.')
    expect(stops('Let the contractor')).toContain('No foam may show')
    expect(stops('Build the rest')).toContain('across the window')
    expect(job().steps![stepAt('Get it in writing')].text).toContain('written list of what you must leave alone')
  })

  test('names the other guides by their real titles, and leads to the paneling or the prep', () => {
    const text = job().steps!.map((s) => s.text).join(' ')
    for (const id of ['bedroom-check', 'paneling-removal', 'basement-wall-prep', 'foam-board-wall', 'foam-stud-wall', 'hang-drywall', 'tape-drywall', 'paint-drywall']) {
      expect(text, id).toContain(findJob(id).title)
    }
    expect([job().next?.job, job().orNext?.job]).toEqual(['paneling-removal', 'basement-wall-prep'])
    expect(decide(job(), calmAnswers(job())).verdict).toBe('try-it')
  })
})
