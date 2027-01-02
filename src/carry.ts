import { isDay, localDay, readSaved, writeSaved } from './storage'

// Remembers, on this device only, which guide's safety questions were all answered "No".
const KEY = 'nofeardiy-app:passed' // the app's old name: changing it would lose what readers saved

export interface Passed {
  variant?: string
  date: string // the local day, like "2026-12-26"
}

export function findPassed(jobId: string, variant: string | undefined): Passed | undefined {
  const entry = readSaved(KEY)[jobId] as Partial<Passed> | undefined
  if (!entry || !isDay(entry.date) || entry.variant !== variant) return undefined
  return entry as Passed
}

// If it can't be saved, the next guide asks everything.
export function savePassed(jobId: string, variant: string | undefined, now = new Date()): void {
  writeSaved(KEY, { ...readSaved(KEY), [jobId]: { variant, date: localDay(now) } })
}

export function clearPassed(): void {
  try {
    localStorage.removeItem(KEY)
  } catch {
    // Blocked storage holds nothing to forget.
  }
}
