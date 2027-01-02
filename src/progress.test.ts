// @vitest-environment jsdom
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { findProgress, saveProgress } from './progress'

beforeEach(() => localStorage.clear())
afterEach(() => vi.restoreAllMocks())

const day = new Date(2026, 11, 28)

test('saves and finds ticks by guide and version', () => {
  saveProgress('a/wood', ['Cut.'], { q: 'no' }, day)
  expect(findProgress('a/wood')).toEqual({ done: ['Cut.'], answers: { q: 'no' }, date: '2026-12-28' })
  expect(findProgress('a/metal')).toBeUndefined()
})

test('keeps other guides', () => {
  saveProgress('a', ['One.'], {}, day)
  saveProgress('b', ['Two.'], {}, day)
  expect(findProgress('a')?.done).toEqual(['One.'])
  expect(findProgress('b')?.done).toEqual(['Two.'])
})

test('no ticks removes the entry', () => {
  saveProgress('a', ['One.'], {}, day)
  saveProgress('a', [], {})
  expect(findProgress('a')).toBeUndefined()
})

test.each([
  'nonsense',
  'null',
  '{"a":null}',
  '{"a":{"done":"x","answers":{},"date":"2026-12-28"}}',
  '{"a":{"done":[],"answers":null,"date":"2026-12-28"}}',
  '{"a":{"done":[],"answers":{},"date":"soon"}}',
  '{"a":{"done":[],"answers":{},"date":["2026-12-28"]}}',
])('ignores damaged entries: %s', (raw) => {
  localStorage.setItem('nofeardiy-app:progress', raw)
  expect(findProgress('a')).toBeUndefined()
})

test('blocked storage does not throw', () => {
  const blocked = () => {
    throw new Error('blocked')
  }
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked)
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked)
  expect(() => saveProgress('a', ['One.'], {})).not.toThrow()
  expect(findProgress('a')).toBeUndefined()
})

test('reads and writes the format the live site already uses', () => {
  const raw = '{"a/wood":{"done":["Cut."],"answers":{"q":"no"},"date":"2026-12-28"}}'
  localStorage.setItem('nofeardiy-app:progress', raw)
  expect(findProgress('a/wood')).toEqual({ done: ['Cut.'], answers: { q: 'no' }, date: '2026-12-28' })
  localStorage.clear()
  saveProgress('a/wood', ['Cut.'], { q: 'no' }, day)
  expect(localStorage.getItem('nofeardiy-app:progress')).toBe(raw)
})
