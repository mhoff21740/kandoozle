import { element } from './ui/dom'

// The app's old name: changing it would forget readers' choice.
const KEY = 'nofeardiy-app:theme' // also read by the script in index.html, which sets the mode before the page appears

// Switches between light and dark. The label says what a tap does.
export function themeButton(): HTMLButtonElement {
  const root = document.documentElement
  const isDark = () => root.dataset.theme === 'dark'
  const label = () => (isDark() ? 'Use light mode' : 'Use dark mode')
  const button = element('button', label(), 'back')
  button.type = 'button'
  button.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark'
    root.dataset.theme = next
    button.textContent = label()
    const phone = window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    try {
      // Choosing what the phone already uses means matching the phone again.
      if (next === phone) localStorage.removeItem(KEY)
      else localStorage.setItem(KEY, next)
    } catch {
      // Not remembered; the choice still works until the page closes.
    }
  })
  return button
}
