import { describe, expect, test } from 'vitest'
import { decide } from '../verdict'
import { calmAnswers, findJob } from './testHelpers'

describe('paint-drywall', () => {
  const job = () => findJob('paint-drywall')
  const stepAt = (phrase: string) => job().steps!.findIndex((s) => s.text.includes(phrase))
  const stepText = (phrase: string) => job().steps![stepAt(phrase)].text

  test('cleans before primer, primes before paint, and puts the plates on before the power', () => {
    const order = ['Choose the paint', 'Work out how much', 'Get fresh air moving', 'Know who stays out', 'Turn off the breakers', 'Check the power is off', 'Check the wall', 'Wipe off all the sanding dust', 'Prime the edges', 'Roll the primer', 'Check the primed wall', 'First coat of paint', 'Roll that wall', 'Second coat', 'Clean up', 'Finish'].map(stepAt)
    expect(order).not.toContain(-1)
    expect(order).toEqual([...order].sort((a, b) => a - b))
    expect(job().steps).toHaveLength(20)
    const last = stepText('Finish')
    expect(last.indexOf('cover plates')).toBeLessThan(last.indexOf('breakers back on'))
  })

  test('states the sourced figures, and lets the can win', () => {
    expect(stepText('Work out how much')).toContain('350 to 450 square feet')
    expect(stepText('Warm the room')).toContain('50°F')
    expect(stepText('Prime the edges')).toContain('2-1/2 inch')
    expect(stepText('Roll the primer')).toContain('3/8-inch')
    expect(stepText('Finish')).toContain('2 to 3 days')
    for (const phrase of ['Know the words', 'Warm the room', 'Check the primed wall', 'Second coat']) expect(stepText(phrase)).toContain('can')
  })

  test('never seals a basement wall, and uses water-based paint only', () => {
    const paint = stepText('Choose the paint')
    expect(paint).toContain('latex')
    expect(paint).toMatch(/basement.*vinyl wallpaper.*waterproofing paint.*vapor barrier/)
  })

  test('protects people from fumes, live boxes and dust', () => {
    for (const who of ['children', 'pregnant', 'breathing problems']) expect(stepText('Know who stays out')).toContain(who)
    for (const phrase of ['stop painting', '911']) expect(stepText('Know who stays out')).toContain(phrase)
    expect(stepText('Turn off the breakers')).toContain('outlet that still has power')
    expect(stepText('Turn off the breakers')).toContain('never an extension cord')
    expect(stepText('Check the primed wall')).toContain('N95')
  })

  // Each of these came from the safety review of the finished text.
  test('proves the tester works, checks open boxes, and never powers loose wires', () => {
    for (const phrase of ['sump pump', 'furnace', 'tape over each breaker']) expect(stepText('Turn off the breakers')).toContain(phrase)
    const check = stepText('Check the power is off')
    for (const phrase of ['know is live', 'stays silent there, don\'t trust it', 'inside each box', 'without touching', 'start of each day']) expect(check).toContain(phrase)
    expect(check.indexOf('don\'t trust it')).toBeLessThan(check.indexOf('cover plates'))
    expect(stepText('Finish')).toContain('loose wires')
    expect(findJob('tape-drywall').steps!.at(-1)!.text).toContain('loose wires')
  })

  test('needs a way in for air, safe heat, and care with old edges and tape', () => {
    expect(stepText('Get fresh air moving')).toContain('two openings')
    expect(stepText('Warm the room')).toContain('burns fuel')
    expect(stepText('Check the wall')).toContain('N95')
    expect(stepText('Check the wall')).toContain('water-based sealer')
    expect(stepText('along any edge you')).toContain('1978')
    expect(stepText('Check the primed wall')).toContain('Wash the brush')
    expect(stepText('Clean up')).toContain('Leave the tape on the boxes')
  })

  // Same warning as the foam guides: a fan blowing out can pull exhaust gas into the room.
  test('allows the fan only where nothing burns fuel', () => {
    const air = stepText('Get fresh air moving')
    for (const phrase of ['burns fuel', 'don\'t use a fan that blows out', 'carbon monoxide alarm']) expect(air).toContain(phrase)
    expect(air.indexOf('burns fuel')).toBeLessThan(air.indexOf('set a box fan'))
    expect(job().tools.find((t) => t.name === 'Box fan')!.note).toContain('nothing in your home burns fuel')
  })

  test('sands bumps, fills hollows, and seals torn paper before filling', () => {
    const wall = stepText('Check the wall')
    expect(wall.indexOf('sealer')).toBeLessThan(wall.indexOf('joint compound'))
    expect(stepText('Check the primed wall')).toContain('Fill hollows')
    expect(stepText('Warm the room')).toContain('55°F')
  })

  test('tells readers the real time and the deal-breakers before they buy, and spares new drywall in old homes', () => {
    expect(stepAt('Before you buy anything')).toBeLessThan(stepAt('Choose the paint'))
    expect(stepText('Before you buy anything')).toContain('2 to 3 days of fresh air')
    expect(job().questions.find((q) => q.id === 'old-surface')!.text).toContain('New drywall and new joint compound don\'t count')
    expect(stepText('Second coat')).toContain('recoat')
    expect(stepText('Second coat')).toContain('edge tape')
  })

  test('carries every safety answer over from taping, and experience decides try or practice', () => {
    for (const q of job().questions) if (q.kind === 'safety') expect(q.coveredBy, q.id).toBeDefined()
    const tape = findJob('tape-drywall')
    expect(tape.next?.job).toBe('paint-drywall')
    expect(tape.steps!.at(-1)!.text).toContain('Prime and paint new drywall')
    expect(decide(job(), { ...calmAnswers(job()), 'painted-before': 'yes' }).verdict).toBe('try-it')
    expect(decide(job(), calmAnswers(job())).verdict).toBe('practice-first')
  })
})
