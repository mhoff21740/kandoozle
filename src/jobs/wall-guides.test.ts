import { describe, expect, test } from 'vitest'
import { forVariant } from '../variants'
import { findJob } from './testHelpers'

test('neighbouring guides point to the 2x3 wall', () => {
  expect(findJob('hang-drywall').variants![0].label).toBe('Wood studs (2x3, 2x4 or 2x6)')
  const w = findJob('foam-board-wall').questions.find((q) => q.id === 'wiring')!
  expect(w.kind === 'safety' && w.stopGuidance).toContain('Foam board and a 2x3 wall')
  expect(findJob('foam-board-wall').steps![1].text).toContain('Foam board and a 2x3 wall')
  expect(findJob('basement-wall-prep').steps![0].text).toContain('Foam board and a 2x3 wall')
  expect(findJob('basement-wall-prep').steps![0].text).toContain('finish this guide first')
})

describe('a wall with a window', () => {
  const steps = (id: string, version?: string) => {
    const job = findJob(id)
    return (version ? forVariant(job, version)! : job).steps!
  }

  test('no drywall step has the reader fill a window with a strip', () => {
    const adding = steps('hang-drywall', 'furring').filter((s) => s.text.includes('add another strip'))
    expect(adding).toHaveLength(2)
    for (const s of adding) expect(s.stop?.join(' '), s.text).toContain('Never put a strip across a window or door.')
  })

  const plan = 'Plan a wall around a basement window guide'
  const stops = (id: string, start: string, version?: string) =>
    steps(id, version).find((s) => s.text.startsWith(start))!.stop?.join(' ')

  test('guides that strip or cover a basement wall send a window to the plan guide first', () => {
    for (const id of ['basement-wall-prep', 'foam-board-wall', 'foam-stud-wall', 'paneling-removal']) {
      expect(steps(id)[0].stop?.join(' '), id).toMatch(/has a window, stop here.*unless a contractor.*If not, do the Plan a wall around a basement window guide first/)
      expect(findJob(id).summary, id).toContain(`If the wall has a window, do the ${plan} first.`)
    }
    expect(steps('basement-wall-prep')[0].stop?.join(' ')).toContain("even if it's already bare")
    expect(steps('foam-board-wall').map((s) => s.text).join(' ')).not.toContain('each side of a window')
  })

  test('a finished window part lets the reader go on, and its wiring does not stop them', () => {
    for (const id of ['foam-board-wall', 'foam-stud-wall']) {
      expect(steps(id)[0].stop?.join(' '), id).toContain("unless a contractor has finished the part around it and you've checked it")
      const wiring = findJob(id).questions.find((q) => q.id === 'wiring')!
      expect(wiring.text, id).toContain("Don't count wiring, boxes or outlets inside a finished window part")
    }
  })

  test('an outside door still stops the 2x3 and paneling guides', () => {
    for (const id of ['foam-stud-wall', 'paneling-removal']) {
      expect(steps(id)[0].stop?.join(' '), id).toMatch(/If the wall has an outside door,[^.]*(stop here|doesn't fit)/)
    }
  })

  test('clearing a wall leaves what the contractor listed, and sends window walls back', () => {
    expect(stops('basement-wall-prep', 'Take the strips off')).toContain('your written list')
    for (const start of ['Take the trim off', 'Take a first look', 'Take the paneling off']) {
      expect(stops('paneling-removal', start), start).toContain('your written list')
    }
    expect(findJob('paneling-removal').goodEnough).toContain('your written list')
    expect(findJob('basement-wall-prep').goodEnough).toContain('your written list')
    expect(stops('basement-wall-prep', 'Last look')).toContain(plan)
    expect(steps('paint-drywall').at(-1)!.text).toContain(plan)
    expect(steps('bedroom-check').find((s) => s.text.startsWith('Read your result'))!.text).toContain(plan)
    expect(steps('hang-drywall', 'furring').find((s) => s.text.startsWith('For a window or door'))!.text).toContain('stop your sheets at its edge')
  })

  test('someone with bare foam already up is told how to keep it safe, in every guide they may reopen', () => {
    for (const [id, version] of [['foam-board-wall'], ['foam-stud-wall'], ['insulate-wall', 'furring'], ['hang-drywall', 'furring']]) {
      expect(steps(id, version).flatMap((s) => s.stop ?? []).join(' '), id).toMatch(/bare foam is already up on a basement wall with a window, keep flames.*building department today/)
    }
  })

  test('an ordinary framed window is not a gap to fill with a stud', () => {
    for (const id of ['wood', 'metal']) {
      const spacing = steps('hang-drywall', id).find((s) => s.text.startsWith('Check the spacing'))!.text
      expect(spacing).toContain("Don't count a window or the doorway of a room door, and never put a stud across one.")
    }
  })

  test('the strip insulation guide stops only for a basement wall with a window', () => {
    expect(steps('insulate-wall', 'furring').flatMap((s) => s.stop ?? []).join(' ')).toContain(`basement wall with a window, stop here and do the ${plan} first`)
    for (const id of ['wood', 'metal']) expect(steps('insulate-wall', id).flatMap((s) => s.stop ?? []).join(' ')).not.toContain('with a window')
  })
})
