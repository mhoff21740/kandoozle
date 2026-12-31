// @vitest-environment jsdom
import { expect, test } from 'vitest'
import page from '../index.html?raw'

test('every screen has the app name, which leads home, and the light or dark button', async () => {
  document.body.innerHTML = '<div id="app"></div>'
  await import('./main')
  const name = document.querySelector('header a')
  expect(name?.textContent).toBe('Kandoozle')
  expect(name?.getAttribute('href')).toBe('#/')
  expect(document.querySelector('header button')?.textContent).toMatch(/^Use (dark|light) mode$/)
})

test('the browser tab shows the app name', () => {
  expect(page).toContain('<title>Kandoozle</title>')
})
