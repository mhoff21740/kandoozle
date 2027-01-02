// @vitest-environment jsdom
import { expect, test } from 'vitest'
import { backToJobs, element } from './dom'

test('keeps each fraction together with its whole number and unit, without changing the text', () => {
  const text = 'Use 1-1/4 inch screws, a 1/2-inch gap, and 13-1/2 by 94 inches.'
  const p = element('p', text)
  expect([...p.querySelectorAll('.measure')].map((m) => m.textContent)).toEqual(['1-1/4 inch', '1/2-inch', '13-1/2'])
  expect(p.textContent).toBe(text)
})

test('job text is never treated as page code', () => {
  expect(element('p', '<b>1/2 inch</b>').querySelector('b')).toBeNull()
})

test('the way back to the job list', () => {
  expect(backToJobs().outerHTML).toBe('<a class="back" href="#/">Back to jobs</a>')
})
