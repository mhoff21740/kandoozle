// @vitest-environment jsdom
import { beforeEach, expect, test } from 'vitest'
import { isDay, localDay, readSaved } from './storage'

beforeEach(() => localStorage.clear())

test('the day is the local one', () => {
  expect(localDay(new Date(2026, 0, 5, 23, 30))).toBe('2026-01-05')
})

test.each([
  ['2026-12-26', true],
  ['soon', false],
  [['2026-12-26'], false],
  [undefined, false],
])('isDay(%j) is %s', (value, expected) => {
  expect(isDay(value)).toBe(expected)
})

test.each(['not json', 'null', '5'])('damaged data %s reads as empty', (raw) => {
  localStorage.setItem('k', raw)
  expect(readSaved('k')).toEqual({})
})
