import { isDay, localDay, readSaved, writeSaved } from './storage'
import type { Answer } from './types'

// Remembers, on this device only, which steps of a guide are ticked and how its check-in was answered.
// Ticks are kept by step wording, so editing a guide can't move them to a different step.
const KEY = 'nofeardiy-app:progress' // the app's old name: changing it would lose readers' ticks

export interface Progress {
  done: string[] // the wording of each ticked step
  answers: Record<string, Answer>
  date: string // the local day, like "2026-12-28"
}

// The key is the guide's address, like "hang-drywall/wood".
export function findProgress(key: string): Progress | undefined {
  const entry = readSaved(KEY)[key] as Partial<Progress> | undefined
  if (!entry || !Array.isArray(entry.done) || typeof entry.answers !== 'object' || entry.answers === null) return undefined
  return isDay(entry.date) ? (entry as Progress) : undefined
}

export function saveProgress(key: string, done: string[], answers: Record<string, Answer>, now = new Date()): void {
  const { [key]: _old, ...others } = readSaved(KEY)
  writeSaved(KEY, done.length ? { ...others, [key]: { done, answers, date: localDay(now) } } : others)
}
