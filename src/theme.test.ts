// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import page from '../index.html?raw'
import css from './style.css?raw'
import { themeButton } from './theme'

const KEY = 'nofeardiy-app:theme'
const root = document.documentElement
const phoneIs = (mode: 'light' | 'dark') => vi.stubGlobal('matchMedia', () => ({ matches: mode === 'dark' }))

beforeEach(() => {
  localStorage.clear()
  delete root.dataset.theme
})
afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('themeButton', () => {
  it('switches the mode and names what the next tap does', () => {
    phoneIs('light')
    const button = themeButton()
    expect(button.textContent).toBe('Use dark mode')
    button.click()
    expect(root.dataset.theme).toBe('dark')
    expect(button.textContent).toBe('Use light mode')
    button.click()
    expect(root.dataset.theme).toBe('light')
    expect(button.textContent).toBe('Use dark mode')
  })

  it('saves a choice that differs from the phone, and forgets it when they match again', () => {
    phoneIs('dark')
    root.dataset.theme = 'dark'
    const button = themeButton()
    button.click()
    expect(localStorage.getItem(KEY)).toBe('light')
    button.click()
    expect(localStorage.getItem(KEY)).toBeNull()
  })

  it('still switches when saving is blocked', () => {
    phoneIs('light')
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    themeButton().click()
    expect(root.dataset.theme).toBe('dark')
  })
})

describe('the script at the top of the page', () => {
  const run = () => {
    const script = /<script>([\s\S]*?)<\/script>/.exec(page)
    expect(script).not.toBeNull()
    new Function(script![1])()
    return root.dataset.theme
  }

  it('follows the phone when nothing is saved', () => {
    phoneIs('dark')
    expect(run()).toBe('dark')
    phoneIs('light')
    expect(run()).toBe('light')
  })

  it('lets a saved choice win, and ignores a junk one', () => {
    phoneIs('dark')
    localStorage.setItem(KEY, 'light')
    expect(run()).toBe('light')
    localStorage.setItem(KEY, 'purple')
    expect(run()).toBe('dark')
  })

  it('still follows the phone when storage is blocked', () => {
    phoneIs('dark')
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    expect(run()).toBe('dark')
  })
})

describe('text is easy to read in both modes', () => {
  const colors = (block: string) =>
    Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/g)].map(([, name, hex]) => [name, hex]))
  const blockAfter = (start: string) => {
    const from = css.indexOf(start)
    expect(from, start).toBeGreaterThan(-1)
    return css.slice(from, css.indexOf('}', from))
  }
  const brightness = (hex: string) => {
    const [r, g, b] = [1, 3, 5]
      .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const contrast = (a: string, b: string) => {
    const [low, high] = [brightness(a), brightness(b)].sort((x, y) => x - y)
    return (high + 0.05) / (low + 0.05)
  }

  it.each(['light', 'dark'])('%s mode', (mode) => {
    const light = colors(blockAfter(':root {'))
    const use = mode === 'light' ? light : { ...light, ...colors(blockAfter(":root[data-theme='dark'] {")) }
    if (mode === 'dark') expect(use.page).not.toBe(light.page)
    for (const front of ['text', 'muted', 'focus', 'danger', 'good'])
      for (const back of ['page', 'card'])
        expect(contrast(use[front], use[back]), `${front} on ${back}`).toBeGreaterThanOrEqual(4.5)
    for (const front of ['text', 'muted'])
      expect(contrast(use[front], use.done), `${front} on done`).toBeGreaterThanOrEqual(4.5)
  })

  it('dark ink on every bright box', () => {
    // The rule that puts the ink there. Without it, dark mode shows pale text on yellow.
    expect(css.replace(/\s+/g, ' ')).toContain(
      ".job-icon, .tick.done, .choice[aria-pressed='true'], .verdict, .steps li::before { --text: var(--ink);",
    )
    const { ink, tape } = colors(blockAfter(':root {'))
    const fills = [...css.matchAll(/\.verdict-[\w-]+ \{\s*background: (#[0-9a-f]{6})/g)].map((m) => m[1])
    expect(fills).toHaveLength(3)
    for (const fill of [tape, ...fills]) expect(contrast(ink, fill), fill).toBeGreaterThanOrEqual(4.5)
  })
})
