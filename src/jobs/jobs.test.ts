import { describe, expect, test } from 'vitest'
import { decide } from '../verdict'
import { validateJob } from '../validateJob'
import type { Answer, Job } from '../types'
import { forVariant } from '../variants'
import { jobs } from '.'

// Loads every job file in this folder, so new jobs are tested automatically.
const modules = import.meta.glob('./*.json', { eager: true, import: 'default' })
const jobFiles = Object.entries(modules) as [string, Job][]

// Lists the picture files without loading them.
const pictures = Object.keys(import.meta.glob('../../public/{steps,signs,compare,tools}/**/*.webp')).map((path) =>
  path.replace('../../public/', ''),
)

// Answers where every safety question is "no" and every readiness question is "no".
function calmAnswers(job: Job): Record<string, Answer> {
  return Object.fromEntries(job.questions.map((q) => [q.id, 'no' as Answer]))
}

describe('job files', () => {
  test('there is at least one job file', () => {
    expect(jobFiles.length).toBeGreaterThan(0)
  })

  test('includes the patch-a-small-hole job', () => {
    expect(jobFiles.map(([, job]) => job.id)).toContain('drywall-patch-hole')
  })

  describe('light-switch-replace', () => {
    const job = jobFiles.map(([, j]) => j).find((j) => j.id === 'light-switch-replace')

    test('exists', () => {
      expect(job).toBeDefined()
    })

    test('never reaches try-it when the power can not be confirmed off', () => {
      if (!job) throw new Error('light-switch-replace job is missing')
      const experienced = { ...calmAnswers(job), 'switched-before': 'yes' as Answer }
      expect(decide(job, experienced).verdict).toBe('try-it')
      for (const answer of ['yes', 'not-sure'] as const) {
        expect(decide(job, { ...experienced, 'power-not-confirmed': answer }).verdict).toBe('stop')
      }
    })

    test('a first-timer who passes every safety check is told to call a pro', () => {
      if (!job) throw new Error('light-switch-replace job is missing')
      const firstTimer = { ...calmAnswers(job), 'switched-before': 'no' as Answer }
      expect(decide(job, firstTimer).verdict).toBe('call-a-pro')
    })
  })

  describe.each(jobFiles)('%s', (_file, job) => {
    test('has steps, and every step has a picture that exists under public/', () => {
      expect(job.steps?.length).toBeGreaterThan(0)
      for (const step of (job.steps ?? [])) expect(pictures).toContain(step.image)
    })

    test('every tool has a picture that exists under public/', () => {
      for (const tool of job.tools) expect(pictures, tool.name).toContain(tool.image)
    })

    test('its next jobs exist and have the same versions', () => {
      for (const link of [job.next, job.orNext]) {
        if (!link) continue
        // A link may name one version of the next job, like "hang-drywall/wood".
        const [id, version] = link.job.split('/')
        const next = jobFiles.map(([, j]) => j).find((j) => j.id === id)
        expect(next, link.job).toBeDefined()
        if (version) {
          expect(next!.variants?.map((v) => v.id), link.job).toContain(version)
          expect(job.variants).toBeUndefined()
          continue
        }
        // A next job with no versions suits every version of this one.
        if (!next!.variants) continue
        expect(next!.variants.map((v) => v.id)).toEqual(expect.arrayContaining((job.variants ?? []).map((v) => v.id)))
        expect(Boolean(job.variants)).toBe(true)
      }
    })

    test('every coveredBy names a safety question about the same hazard in the one guide before it', () => {
      const covered = job.questions.filter((q) => q.kind === 'safety' && q.coveredBy !== undefined)
      if (covered.length === 0) return
      const before = jobFiles.map(([, j]) => j).filter((j) => j.next?.job === job.id)
      expect(before.length).toBe(1)
      for (const q of covered) {
        if (q.kind !== 'safety') continue
        const earlier = before[0].questions.find((e) => e.id === q.coveredBy)
        expect(earlier?.kind === 'safety' ? earlier.hazard : undefined, q.id).toBe(q.hazard)
      }
    })

    test('passes validation with no problems', () => {
      expect(validateJob(job)).toEqual([])
    })

    test('every safety question picture exists under public/', () => {
      for (const q of job.questions) {
        if (q.kind === 'safety' && q.image) expect(pictures).toContain(q.image)
      }
    })

    test('every comparison picture exists under public/', () => {
      for (const c of job.comparisons ?? []) {
        expect(pictures).toContain(c.good)
        expect(pictures).toContain(c.bad)
      }
    })

    test('every safety question gives Stop for yes and for not-sure', () => {
      const safety = job.questions.filter((q) => q.kind === 'safety')
      expect(safety.length).toBeGreaterThan(0)
      for (const question of safety) {
        for (const answer of ['yes', 'not-sure'] as const) {
          const result = decide(job, { ...calmAnswers(job), [question.id]: answer })
          expect(result.verdict, `${job.id}: '${question.id}' answered ${answer}`).toBe('stop')
        }
      }
    })
  })
})

describe('hang-drywall', () => {
  const job = jobFiles.map(([, j]) => j).find((j) => j.id === 'hang-drywall')!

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
  const text = forVariant(jobFiles.find(([, j]) => j.id === 'hang-drywall')![1], id)!.steps!.map((s) => s.text).join(' ')
  const screws = forVariant(jobFiles.find(([, j]) => j.id === 'hang-drywall')![1], id)!.steps!.find((s) => s.text.startsWith('Screw to '))!.text
  expect(screws).toContain('every gap is 16 inches or less, screws can be up to 16 inches apart')
  expect(screws).toContain('any gap is more than 16 inches, no more than 12 inches')
  expect(text).toContain('1/4-inch gap')
  expect(text).not.toContain('thin scraps')
})

describe('insulate-wall', () => {
  const job = jobFiles.map(([, j]) => j).find((j) => j.id === 'insulate-wall')!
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

describe('basement-wall-prep', () => {
  const job = jobFiles.map(([, j]) => j).find((j) => j.id === 'basement-wall-prep')!
  const stepAt = (phrase: string) => job.steps!.findIndex((s) => s.text.includes(phrase))

  test('looks before removing anything, and tests for damp before cleaning', () => {
    const order = ['First look', 'Third look', 'Take the strips off', 'Start the damp test', 'Rain check', 'Clean off'].map(stepAt)
    expect(order).not.toContain(-1)
    expect(order).toEqual([...order].sort((a, b) => a - b))
    expect(new Set(order).size).toBe(order.length)
  })

  test('someone who has used a pry bar can try it, and a first-timer practices first', () => {
    expect(decide(job, { ...calmAnswers(job), 'pry-bar-before': 'yes' }).verdict).toBe('try-it')
    expect(decide(job, calmAnswers(job)).verdict).toBe('practice-first')
  })

  // Test time comes from the University of Minnesota page in the job's sources.
  test('the damp test runs the full sourced time', () => {
    expect(job.steps![stepAt('Start the damp test')].text).toContain('48 hours')
  })
})

describe('foam-board-wall', () => {
  const find = (id: string) => jobFiles.map(([, j]) => j).find((j) => j.id === id)!
  const stepAt = (phrase: string) => find('foam-board-wall').steps!.findIndex((s) => s.text.includes(phrase))
  const stepText = (phrase: string) => find('foam-board-wall').steps![stepAt(phrase)].text

  test('proves the bare wall holds a screw before gluing, seals before the strips, and ends by covering the foam', () => {
    const order = ['Call your building department', 'Measure the wall', 'Plan the strips', 'Buy everything', 'Look at the bare wall again', 'Turn off the breakers', 'Cut and mark the strips', 'Drill one test hole', 'Glue the first sheet', 'Seal every joint', 'Put up the strips', 'Cover the foam'].map(stepAt)
    expect(order).not.toContain(-1)
    expect(order).toEqual([...order].sort((a, b) => a - b))
    expect(new Set(order).size).toBe(order.length)
    expect(order.at(-1)).toBe(find('foam-board-wall').steps!.length - 1)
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
    const wiring = find('foam-board-wall').questions.find((q) => q.id === 'wiring')!.text
    expect(wiring).toMatch(/^Is there any outlet, switch, light or electrical box on this wall, or any cable running along it/)
    expect(find('foam-board-wall').steps![0].text).toContain('outlets')
  })

  test('asks every safety question in full, and drilling experience decides try or practice', () => {
    const job = find('foam-board-wall')
    for (const q of job.questions) expect(q).not.toHaveProperty('coveredBy')
    expect(decide(job, { ...calmAnswers(job), 'drilled-before': 'yes' }).verdict).toBe('try-it')
    expect(decide(job, calmAnswers(job)).verdict).toBe('practice-first')
  })

  // "No" must always be the safe answer, and a pro's all-clear must let the reader carry on.
  test('its questions can be answered safely with a plain no', () => {
    const text = (id: string) => find('foam-board-wall').questions.find((q) => q.id === id)!.text
    expect(text('damp')).toContain('do you still need to do the damp test or the rain check')
    expect(text('wall-sound')).toMatch(/^Is there anything wrong with this wall that a structural engineer hasn't checked/)
    expect(text('gas-heat')).toContain("your building department hasn't told you")
    expect(find('hang-drywall').questions.find((q) => q.id === 'damp')!.text).toContain('If foam board covers the wall')
    expect(find('hang-drywall').questions.find((q) => q.id === 'framing')!.text).toContain('a small gap at the floor is fine')
    // Readers who come back partway are asked again, when foam may already hide the wall.
    for (const id of ['damp', 'coatings', 'wall-sound']) expect(text(id)).toContain('If foam already covers the wall')
  })

  test('the prep guide leads here, and hang drywall allows for foam behind the strips', () => {
    expect(find('basement-wall-prep').next?.job).toBe('foam-board-wall')
    expect(find('basement-wall-prep').orNext?.job).toBe('foam-stud-wall')
    expect(find('foam-board-wall').next?.job).toBe('hang-drywall/furring')
    expect(find('foam-stud-wall').next?.job).toBe('hang-drywall/wood')
    const furring = forVariant(find('hang-drywall'), 'furring')!.steps!.map((s) => s.text).join(' ')
    expect(furring).toContain('If foam board sits behind the strips')
    expect(furring).toContain('1/2-inch gap')
    for (const id of ['wood', 'metal']) {
      expect(forVariant(find('hang-drywall'), id)!.steps!.map((s) => s.text).join(' ')).toContain('If foam is behind the studs')
    }
  })
})

describe('foam-stud-wall', () => {
  const job = () => jobFiles.map(([, j]) => j).find((j) => j.id === 'foam-stud-wall')!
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

describe('bedroom-check', () => {
  const find = (id: string) => jobFiles.map(([, j]) => j).find((j) => j.id === id)!
  const job = () => find('bedroom-check')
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
    for (const id of ['paneling-removal', 'basement-wall-prep', 'foam-board-wall', 'foam-stud-wall', 'insulate-wall', 'window-wall-plan']) expect(JSON.stringify(find(id))).toContain(job().title + ' guide')
  })
})

test('batts in a 2x3 wall are optional, unfaced and sized for its depth', () => {
  const find = (id: string) => jobFiles.map(([, j]) => j).find((j) => j.id === id)!
  const batts = find('foam-stud-wall').steps!.find((s) => s.text.startsWith('Add batts only if'))!.text
  for (const phrase of ['unfaced', '2-1/2 inch', 'Never add plastic', 'breaker and tester check again']) expect(batts).toContain(phrase)
  // The batts and the foam are settled together, before any foam is up and bare.
  const step = (phrase: string) => find('foam-stud-wall').steps!.find((s) => s.text.startsWith(phrase))!
  expect(step('Call your building department').text).toContain('how thick must the foam be')
  expect(step('Buy everything').stop?.join(' ')).toContain("can't find a batt they accept")
  expect(step('Buy everything').text).toContain('foil or plastic face')
  expect(batts).toContain('framing, fireblocking and wiring inspections')
  expect(find('foam-stud-wall').steps!.at(-1)!.text).toContain('empty unless your building department asked for batts')
  for (const id of ['wood', 'metal']) {
    expect(forVariant(find('hang-drywall'), id)!.steps!.map((s) => s.text).join(' ')).toContain('empty unless your building department asked for unfaced batts')
  }
})

describe('paneling-removal', () => {
  const find = (id: string) => jobFiles.map(([, j]) => j).find((j) => j.id === id)!
  const job = () => find('paneling-removal')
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
    const visits = find('bedroom-check').steps!.find((s) => s.text.startsWith('Call a licensed electrician'))!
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
    expect(find('basement-wall-prep').steps![0].text).toContain(title)
    expect(find('bedroom-check').steps!.at(-1)!.text).toContain(title)
    expect(find('hang-drywall').steps!.find((s) => s.text.startsWith('If foam is behind the studs'))!.text).toContain('If an inside wall has no insulation')
  })
})

describe('paint-drywall', () => {
  const job = () => jobFiles.map(([, j]) => j).find((j) => j.id === 'paint-drywall')!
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
    expect(jobFiles.map(([, j]) => j).find((j) => j.id === 'tape-drywall')!.steps!.at(-1)!.text).toContain('loose wires')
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
    const tape = jobFiles.map(([, j]) => j).find((j) => j.id === 'tape-drywall')!
    expect(tape.next?.job).toBe('paint-drywall')
    expect(tape.steps!.at(-1)!.text).toContain('Prime and paint new drywall')
    expect(decide(job(), { ...calmAnswers(job()), 'painted-before': 'yes' }).verdict).toBe('try-it')
    expect(decide(job(), calmAnswers(job())).verdict).toBe('practice-first')
  })
})

test('neighbouring guides point to the 2x3 wall', () => {
  const find = (id: string) => jobFiles.map(([, j]) => j).find((j) => j.id === id)!
  expect(find('hang-drywall').variants![0].label).toBe('Wood studs (2x3, 2x4 or 2x6)')
  const w = find('foam-board-wall').questions.find((q) => q.id === 'wiring')!
  expect(w.kind === 'safety' && w.stopGuidance).toContain('Foam board and a 2x3 wall')
  expect(find('foam-board-wall').steps![1].text).toContain('Foam board and a 2x3 wall')
  expect(find('basement-wall-prep').steps![0].text).toContain('Foam board and a 2x3 wall')
  expect(find('basement-wall-prep').steps![0].text).toContain('finish this guide first')
})

describe('a wall with a window', () => {
  const steps = (id: string, version?: string) => {
    const job = jobFiles.map(([, j]) => j).find((j) => j.id === id)!
    return (version ? forVariant(job, version)! : job).steps!
  }

  test('no drywall step has the reader fill a window with a strip', () => {
    const adding = steps('hang-drywall', 'furring').filter((s) => s.text.includes('add another strip'))
    expect(adding).toHaveLength(2)
    for (const s of adding) expect(s.stop?.join(' '), s.text).toContain('Never put a strip across a window or door.')
  })

  const plan = 'Plan a wall around a basement window guide'
  const find = (id: string) => jobs.find((j) => j.id === id)!
  const stops = (id: string, start: string, version?: string) =>
    steps(id, version).find((s) => s.text.startsWith(start))!.stop?.join(' ')

  test('guides that strip or cover a basement wall send a window to the plan guide first', () => {
    for (const id of ['basement-wall-prep', 'foam-board-wall', 'foam-stud-wall', 'paneling-removal']) {
      expect(steps(id)[0].stop?.join(' '), id).toMatch(/has a window, stop here.*unless a contractor.*If not, do the Plan a wall around a basement window guide first/)
      expect(find(id).summary, id).toContain(`If the wall has a window, do the ${plan} first.`)
    }
    expect(steps('basement-wall-prep')[0].stop?.join(' ')).toContain("even if it's already bare")
    expect(steps('foam-board-wall').map((s) => s.text).join(' ')).not.toContain('each side of a window')
  })

  test('a finished window part lets the reader go on, and its wiring does not stop them', () => {
    for (const id of ['foam-board-wall', 'foam-stud-wall']) {
      expect(steps(id)[0].stop?.join(' '), id).toContain("unless a contractor has finished the part around it and you've checked it")
      const wiring = find(id).questions.find((q) => q.id === 'wiring')!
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
    expect(find('paneling-removal').goodEnough).toContain('your written list')
    expect(find('basement-wall-prep').goodEnough).toContain('your written list')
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

describe('window-wall-plan', () => {
  const find = (id: string) => jobs.find((j) => j.id === id)!
  const job = () => find('window-wall-plan')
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
      expect(text, id).toContain(find(id).title)
    }
    expect([job().next?.job, job().orNext?.job]).toEqual(['paneling-removal', 'basement-wall-prep'])
    expect(decide(job(), calmAnswers(job())).verdict).toBe('try-it')
  })
})

// Ticks are matched to steps by their wording (progress.ts).
test('no version of a guide repeats a step’s wording', () => {
  for (const job of jobs) {
    for (const version of job.variants ? job.variants.map((v) => forVariant(job, v.id)!) : [job]) {
      const texts = (version.steps ?? []).map((step) => step.text)
      expect(new Set(texts).size, version.title).toBe(texts.length)
    }
  }
})
