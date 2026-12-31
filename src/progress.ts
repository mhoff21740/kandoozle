import type { Answer } from './types'

// Remembers, on this device only, which steps of a guide are ticked and how its check-in was answered.
// Ticks are kept by step wording, so editing a guide can't move them to a different step.
const KEY = 'nofeardiy-app:progress' // the app's old name: changing it would lose readers' ticks

export interface Progress {
  done: string[] // the wording of each ticked step
  answers: Record<string, Answer>
  date: string // the local day, like "2026-12-28"
}

// Storage can be blocked or hold anything, so a problem here only means "nothing saved".
function read(): Record<string, unknown> {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(KEY) ?? '{}')
    return typeof value === 'object' && value !== null ? (value as Record<string, unknown>) : {}
  } catch {
    return {}
  }
}

// The key is the guide's address, like "hang-drywall/wood".
export function findProgress(key: string): Progress | undefined {
  const entry = read()[key] as Partial<Progress> | undefined
  if (!entry || !Array.isArray(entry.done) || typeof entry.answers !== 'object' || entry.answers === null) return undefined
  return typeof entry.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(entry.date) ? (entry as Progress) : undefined
}

export function saveProgress(key: string, done: string[], answers: Record<string, Answer>, now = new Date()): void {
  const two = (n: number) => String(n).padStart(2, '0')
  const date = `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`
  const { [key]: _old, ...others } = read()
  try {
    localStorage.setItem(KEY, JSON.stringify(done.length ? { ...others, [key]: { done, answers, date } } : others))
  } catch {
    // Not remembered; the ticks still work until the page closes.
  }
}
