// Remembers, on this device only, which guide's safety questions were all answered "No".
const KEY = 'nofeardiy-app:passed' // the app's old name: changing it would lose what readers saved

export interface Passed {
  variant?: string
  date: string // the local day, like "2026-12-26"
}

// Storage can be blocked or hold anything, so a problem here only means "ask everything".
function read(): Record<string, unknown> {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(KEY) ?? '{}')
    return typeof value === 'object' && value !== null ? (value as Record<string, unknown>) : {}
  } catch {
    return {}
  }
}

export function findPassed(jobId: string, variant: string | undefined): Passed | undefined {
  const entry = read()[jobId] as Partial<Passed> | undefined
  if (!entry || !/^\d{4}-\d{2}-\d{2}$/.test(String(entry.date)) || entry.variant !== variant) return undefined
  return entry as Passed
}

export function savePassed(jobId: string, variant: string | undefined, now = new Date()): void {
  const two = (n: number) => String(n).padStart(2, '0')
  const date = `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...read(), [jobId]: { variant, date } }))
  } catch {
    // Not remembered; the next guide asks everything.
  }
}

export function clearPassed(): void {
  try {
    localStorage.removeItem(KEY)
  } catch {
    // Blocked storage holds nothing to forget.
  }
}
