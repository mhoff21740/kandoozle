import { describe, expect, test } from 'vitest'
import { decide } from '../verdict'
import type { Answer } from '../types'
import { calmAnswers, findJob } from './testHelpers'

describe('light-switch-replace', () => {
  const job = findJob('light-switch-replace')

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
