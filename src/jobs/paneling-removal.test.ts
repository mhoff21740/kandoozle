import { describe, expect, test } from 'vitest'
import { decide } from '../verdict'
import { calmAnswers, findJob } from './testHelpers'

describe('paneling-removal', () => {
  const job = () => findJob('paneling-removal')
  const stepAt = (phrase: string) => job().steps!.findIndex((s) => s.text.startsWith(phrase))
  const step = (phrase: string) => job().steps![stepAt(phrase)]
  const stops = (phrase: string) => step(phrase).stop?.join(' ')

  test('settles tests, power and the ceiling before the trim, and looks before taking it off', () => {
    const order = ['Know the words', 'Have your answers', 'Make the room safe', 'Get yourself', 'Turn off the breakers', 'Clear the wall', 'Take the trim off', 'Take a first look', 'Take the paneling off', 'Take off strips nailed across studs', 'Pull the leftover nails', 'What did you find?', 'Clean up'].map(stepAt)
    expect(order).toEqual([...order.keys()])
    expect(job().steps).toHaveLength(order.length)
  })

  test('turns away walls no guide can finish, before anything is opened', () => {
    for (const phrase of ['has a window', 'outside door', 'finished ceiling above it', 'shower', 'garage']) expect(step('Know the words').text).toContain(phrase)
    expect(stops('Know the words')).toMatch(/outside door.*leave the paneling and trim on/)
    expect(stops('Know the words')).toMatch(/needs outlets.*finished ceiling.*contractor/)
  })

  test('needs the test results, the building department and the electrician first', () => {
    expect(stops('Have your answers')).toContain('If any answer is missing, stop')
    for (const phrase of ['behind the paneling', 'permit', 'capped', 'every cable in the wall']) expect(step('Have your answers').text).toContain(phrase)
  })

  test('an outlet box on a strip comes off before the strip does', () => {
    expect(step('Have your answers').text).toMatch(/box is fastened to a strip on a block or concrete wall.*must come off first/)
    const visits = findJob('bedroom-check').steps!.find((s) => s.text.startsWith('Call a licensed electrician'))!
    expect(visits.text).toContain('Visit two is before any strips come off the block walls')
    expect(visits.stop?.join(' ')).toContain('Never pull off a strip that still has a box or cable on it.')
  })

  test('the ceiling check is in the steps, where a reader who is not sure can still see it', () => {
    expect(stops('Clear the wall')).toMatch(/ceiling.*can't tell, stop/)
    expect(job().questions.find((q) => q.id === 'structure')!.text).not.toMatch(/rest/)
  })

  test('old drywall, untested finds and stubborn glue stop at the first look', () => {
    const text = stops('Take a first look')
    for (const phrase of ['old drywall', "isn't on your test results", 'glue']) expect(text).toContain(phrase)
    expect(step('Take a first look').text).toMatch(/Never use a heat gun, solvent or power saw/)
  })

  test('never lets a reader weaken the house', () => {
    const rule = 'Never cut, move or remove a stud, post or beam.'
    for (const phrase of ['Know the words', 'Take off strips nailed across studs', 'What did you find?']) expect(stops(phrase)).toContain(rule)
    expect(step('Take off strips nailed across studs').text).toMatch(/front face/)
    expect(stops('Take off strips nailed across studs')).toMatch(/diagonal.*between the studs/)
  })

  test('every find has somewhere to go', () => {
    const text = step('What did you find?').text
    for (const phrase of ['Prep a basement wall', 'Hang drywall', 'Insulate a wall', 'metal studs', 'inside wall made of block', 'fluffy insulation', 'carpenter', 'more than 24 inches']) expect(text).toContain(phrase)
    expect(job().next?.job).toBe('basement-wall-prep')
    expect(job().orNext?.job).toBe('hang-drywall/wood')
  })

  test('keeps people safe during and after the work', () => {
    expect(stops('Make the room safe')).toMatch(/Nobody sleeps in this room/)
    expect(step('Turn off the breakers').text).toContain('both sides')
    expect(stops('Clean up')).toMatch(/bare, damaged or waiting for an electrician, leave the power off/)
    expect(step('Clean up').text).toContain('"Start again"')
  })

  test('a first-timer practices first, and someone who has used a pry bar can try it', () => {
    expect(decide(job(), calmAnswers(job())).verdict).toBe('practice-first')
    expect(decide(job(), { ...calmAnswers(job()), 'pry-bar-before': 'yes' }).verdict).toBe('try-it')
  })

  test('a cable that only passes through is switched off, and tested once it shows', () => {
    expect(step('Have your answers').text).toContain('which breaker turns it off')
    expect(step('Turn off the breakers').text).toContain("every breaker on your electrician's list")
    expect(stops('Take the paneling off')).toMatch(/uncover a cable, stop prying/)
    expect(stops('Take off strips nailed across studs')).toMatch(/cable or pipe.*stop and call/)
  })

  test('no safety question can be answered the wrong way round', () => {
    for (const q of job().questions.filter((q) => q.kind === 'safety')) {
      expect(q.text).toContain("Don't count")
      expect(q.text).not.toContain("hasn't")
    }
  })

  test('a second wall gets its own safety questions', () => {
    expect(step('Clean up').text).toContain('"Start over"')
  })

  test('the stop list covers damage, allows what is normal, and names who to call', () => {
    const text = step('Take a first look').text
    for (const phrase of ['melted, bare or damaged', 'bowed, leaning or crumbling', 'Bare wood', 'call an electrician', 'call a plumber', 'waterproofing contractor', 'structural engineer', 'smell gas', '"Start over"']) expect(text).toContain(phrase)
  })

  test('doorways, filled outside walls, shared walls and walls without wiring each get an answer', () => {
    expect(step('What did you find?').text).toContain("Don't count the doorway")
    expect(step('What did you find?').text).toContain("already insulation between them, leave it")
    expect(stops('Know the words')).toContain('shared with another home')
    expect(step('Clean up').text).toContain("no wiring in or on this wall, turn the power back on")
    expect(stops('Take the paneling off')).toContain('call a drywall contractor')
  })

  test('the guides around it send paneled walls here', () => {
    const title = job().title
    expect(findJob('basement-wall-prep').steps![0].text).toContain(title)
    expect(findJob('bedroom-check').steps!.at(-1)!.text).toContain(title)
    expect(findJob('hang-drywall').steps!.find((s) => s.text.startsWith('If foam is behind the studs'))!.text).toContain('If an inside wall has no insulation')
  })
})
