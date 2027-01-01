import { expect, test } from 'vitest'
import { jobs } from './index'

const wording = (id: string) => JSON.stringify(jobs.find((job) => job.id === id))

test.each(['foam-board-wall', 'foam-stud-wall', 'paint-drywall'])('%s names wood and pellet stoves in its fan warning', (id) => {
  expect(wording(id)).toMatch(/such as a [^.]*fireplace, or wood or pellet stove, [^.]*fan/)
})

test.each(['paneling-removal', 'basement-wall-prep', 'foam-board-wall', 'foam-stud-wall', 'paint-drywall'])('%s covers stoves and alarms before the breakers go off', (id) => {
  expect(wording(id)).toContain('If one runs a pellet stove, shut the stove down the way its manual says and let it cool first.')
  expect(wording(id)).toContain('If one powers a smoke or carbon monoxide alarm, put a working battery alarm nearby first.')
})

test('every question about a home built before 1980 also covers homes of unknown age', () => {
  const questions = jobs.flatMap((job) => JSON.stringify(job).match(/[^"]*built before 1980[^"]*/g) ?? [])
  expect(questions.length).toBeGreaterThanOrEqual(4)
  for (const question of questions) expect(question).toContain("before 1980, or one whose age you don't know")
})

test('the 2x3 wall guide stops where 2x3 studs are not allowed', () => {
  expect(wording('foam-stud-wall')).toContain("If they don't allow 2x3 studs, ")
  expect(wording('foam-stud-wall')).toContain('Rules differ by state and county')
})

test.each(['insulate-wall', 'hang-drywall', 'tape-drywall'])('%s warns about pumps, stoves and alarms before the breakers go off', (id) => {
  const step = jobs.find((job) => job.id === id)?.steps?.find((s) => s.text.includes('Turn off the breakers'))
  expect(step?.stop).toContain('If one of them also runs a sump pump, a freezer or medical equipment, stop until an electrician has set up safe power for it.')
  expect(step?.text).toContain('If one runs a pellet stove, shut the stove down the way its manual says and let it cool first.')
  expect(step?.text).toContain('If one powers a smoke or carbon monoxide alarm, put a working battery alarm nearby first.')
})
