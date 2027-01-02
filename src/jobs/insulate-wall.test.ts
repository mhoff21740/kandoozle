import { describe, expect, test } from 'vitest'
import { decide } from '../verdict'
import { forVariant } from '../variants'
import { calmAnswers, findJob } from './testHelpers'

describe('insulate-wall', () => {
  const job = findJob('insulate-wall')
  const stepText = (id: string) => forVariant(job, id)!.steps!.map((s) => s.text).join(' ')

  test.each(['wood', 'furring', 'metal'])('the %s version leads to the same hang-drywall version', (id) => {
    const version = forVariant(job, id)!
    expect(version.steps!.length).toBeGreaterThan(0)
    expect(version.tools.length).toBeGreaterThan(0)
    expect(version.next!.job).toBe(`hang-drywall/${id}`)
    for (const tool of version.tools) expect(tool.cost, tool.name).toMatch(/\$\d/)
  })

  test('a first-timer practices first, and someone experienced can try it', () => {
    expect(decide(job, calmAnswers(job)).verdict).toBe('practice-first')
    expect(decide(job, { ...calmAnswers(job), 'insulated-before': 'yes' }).verdict).toBe('try-it')
  })

  // Figures and warnings come from the makers and code pages in the job's sources.
  test.each(['wood', 'metal'])('%s says how to size batts and which way the paper faces', (id) => {
    expect(stepText(id)).toContain('1/2 inch bigger')
    expect(stepText(id)).toContain('toward the room')
    expect(stepText(id)).toMatch(/never add plastic/i)
  })

  test.each(['wood', 'furring', 'metal'])('%s keeps its safety warnings, in a safe order', (id) => {
    const text = stepText(id)
    for (const phrase of ['brick, block or metal', 'licensed gas fitter', 'IC rated', "don't trust it", 'shower or tub walls']) {
      expect(text).toContain(phrase)
    }
    // Wiring and pipes are inspected before insulation hides them.
    expect(text.indexOf('before insulation goes in')).toBeGreaterThan(-1)
    expect(text.indexOf('before insulation goes in')).toBeLessThan(text.indexOf('Measure every'))
  })

  test('old knob-and-tube wiring stops the job', () => {
    const wiring = job.questions.find((q) => q.id === 'wiring')!
    expect(wiring.text).toContain('china knobs')
    expect(wiring.kind === 'safety' && wiring.stopGuidance).toContain('knob-and-tube')
  })

  test('only metal asks for full-width batts', () => {
    expect(stepText('metal')).toContain('16 or 24 inches wide')
    expect(stepText('wood')).not.toContain('16 or 24 inches wide')
  })

  test('furring covers its foam, stops for the wrong strips and never mentions batts', () => {
    const text = stepText('furring')
    for (const phrase of ['at least 1/2 inch thick', '6 to 12 inches apart', 'side to side', 'no added vapor retarder']) {
      expect(text).toContain(phrase)
    }
    expect(text).not.toMatch(/\bbatts?\b/i)
  })
})
