import { describe, expect, test } from 'vitest'
import { decide } from '../verdict'
import { validateJob } from '../validateJob'
import type { Job } from '../types'
import { forVariant } from '../variants'
import { jobs } from '.'
import { calmAnswers } from './testHelpers'

// Loads every job file in this folder, so new jobs are tested automatically.
const modules = import.meta.glob('./*.json', { eager: true, import: 'default' })
const jobFiles = Object.entries(modules) as [string, Job][]

// Lists the picture files without loading them.
const pictures = Object.keys(import.meta.glob('../../public/{steps,signs,compare,tools}/**/*.webp')).map((path) =>
  path.replace('../../public/', ''),
)

describe('job files', () => {
  test('there is at least one job file', () => {
    expect(jobFiles.length).toBeGreaterThan(0)
  })

  test('every file is named after its job id', () => {
    expect(jobFiles.map(([file]) => file)).toEqual(jobFiles.map(([, job]) => `./${job.id}.json`))
  })

  test('includes the patch-a-small-hole job', () => {
    expect(jobFiles.map(([, job]) => job.id)).toContain('drywall-patch-hole')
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

// Ticks are matched to steps by their wording (progress.ts).
test('no version of a guide repeats a step’s wording', () => {
  for (const job of jobs) {
    for (const version of job.variants ? job.variants.map((v) => forVariant(job, v.id)!) : [job]) {
      const texts = (version.steps ?? []).map((step) => step.text)
      expect(new Set(texts).size, version.title).toBe(texts.length)
    }
  }
})
