// @vitest-environment jsdom
import { beforeEach, expect, test, vi } from 'vitest'
import { clearPassed, findPassed, savePassed } from './carry'

const KEY = 'nofeardiy-app:passed'

beforeEach(() => {
  vi.restoreAllMocks()
  localStorage.clear()
})

test('finds what was saved, with today’s local date', () => {
  savePassed('insulate-wall', 'wood', new Date(2026, 11, 26, 23, 30))
  expect(findPassed('insulate-wall', 'wood')).toEqual({ variant: 'wood', date: '2026-12-26' })
})

test('another wall type or another job finds nothing', () => {
  savePassed('insulate-wall', 'wood')
  expect(findPassed('insulate-wall', 'metal')).toBeUndefined()
  expect(findPassed('hang-drywall', 'wood')).toBeUndefined()
})

test('clearing forgets everything', () => {
  savePassed('insulate-wall', 'wood')
  clearPassed()
  expect(findPassed('insulate-wall', 'wood')).toBeUndefined()
})

test.each(['not json', 'null', '[]', '{"insulate-wall":5}', '{"insulate-wall":{"variant":"wood","date":"soon"}}', '{"insulate-wall":{"variant":"wood","date":["2026-12-26"]}}'])(
  'damaged data %s finds nothing',
  (raw) => {
    localStorage.setItem(KEY, raw)
    expect(findPassed('insulate-wall', 'wood')).toBeUndefined()
  },
)

test('blocked storage is not an error', () => {
  for (const method of ['getItem', 'setItem', 'removeItem'] as const) {
    vi.spyOn(Storage.prototype, method).mockImplementation(() => {
      throw new Error('blocked')
    })
  }
  expect(() => savePassed('insulate-wall', 'wood')).not.toThrow()
  expect(() => clearPassed()).not.toThrow()
  expect(findPassed('insulate-wall', 'wood')).toBeUndefined()
})

test('reads and writes the format the live site already uses', () => {
  const raw = '{"insulate-wall":{"variant":"wood","date":"2026-12-26"}}'
  localStorage.setItem(KEY, raw)
  expect(findPassed('insulate-wall', 'wood')).toEqual({ variant: 'wood', date: '2026-12-26' })
  localStorage.clear()
  savePassed('insulate-wall', 'wood', new Date(2026, 11, 26))
  expect(localStorage.getItem(KEY)).toBe(raw)
})
