import { describe, expect, test } from 'vitest'
import { decide } from '../verdict'
import { calmAnswers, findJob } from './testHelpers'

describe('basement-wall-prep', () => {
  const job = findJob('basement-wall-prep')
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
