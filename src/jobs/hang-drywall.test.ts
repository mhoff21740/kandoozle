import { describe, expect, test } from 'vitest'
import { decide } from '../verdict'
import { forVariant } from '../variants'
import { calmAnswers, findJob } from './testHelpers'

describe('hang-drywall', () => {
  const job = findJob('hang-drywall')

  test.each(['wood', 'furring', 'metal'])('the %s version is a complete job with its own screw step', (id) => {
    const version = forVariant(job, id)!
    expect(version.tools.length).toBeGreaterThan(0)
    expect(version.steps!.filter((s) => s.text.startsWith("Screw to "))).toHaveLength(1)
  })

  test('a first-timer who passes every safety check practices first, so sees the guide', () => {
    expect(decide(job, calmAnswers(job)).verdict).toBe('practice-first')
  })
})

// Figures taken from the 2021 IRC (Maryland's base code); see the job's sources.
test.each(['wood', 'furring', 'metal'])('hang drywall (%s) states the code figures', (id) => {
  const text = forVariant(findJob('hang-drywall'), id)!.steps!.map((s) => s.text).join(' ')
  const screws = forVariant(findJob('hang-drywall'), id)!.steps!.find((s) => s.text.startsWith('Screw to '))!.text
  expect(screws).toContain('every gap is 16 inches or less, screws can be up to 16 inches apart')
  expect(screws).toContain('any gap is more than 16 inches, no more than 12 inches')
  expect(text).toContain('1/4-inch gap')
  expect(text).not.toContain('thin scraps')
})
