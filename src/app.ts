import { clearPassed, findPassed, savePassed } from './carry'
import { decide } from './verdict'
import type { Answer, Job, Question } from './types'
import { parseRoute } from './router'
import { forVariant } from './variants'
import { renderCheckIn } from './ui/checkIn'
import { renderConfirmWall } from './ui/confirmWall'
import { renderJobList } from './ui/jobList'
import { renderVariantPicker } from './ui/variantPicker'
import { renderVerdict } from './ui/verdictPage'

// Answers live only in memory, so a refresh starts the check-in over. Only the fact that a wall
// passed its safety questions is saved (see carry.ts).
export type AnswerStore = Map<string, Record<string, Answer>>

const sharedAnswers: AnswerStore = new Map()

// Runs the check-in, first offering to confirm what the guide before this one already asked.
function startCheckIn(
  root: HTMLElement,
  job: Job,
  found: Job,
  jobs: Job[],
  variantId: string | undefined,
  onDone: (answers: Record<string, Answer>) => void,
): void {
  const isCovered = (q: Question) => q.kind === 'safety' && q.coveredBy !== undefined
  const ask = (questions: Question[], alreadyNo: Question[]) =>
    renderCheckIn(
      root,
      { ...job, questions },
      (given) => {
        const answers = { ...Object.fromEntries(alreadyNo.map((q) => [q.id, 'no' as const])), ...given }
        // Remember a pass only when the guide after this one can use it.
        const next = jobs.find((j) => j.id === found.next?.job)
        if (next?.questions.some(isCovered) && decide(job, answers).verdict !== 'stop') savePassed(found.id, variantId)
        onDone(answers)
      },
      clearPassed,
    )

  // Read the plain job list: forVariant rewrites the next link.
  const earlier = jobs.find((j) => j.next?.job === found.id)
  const passed = earlier && findPassed(earlier.id, variantId)
  const covered = job.questions.filter(isCovered)
  if (!earlier || !passed || covered.length === 0) {
    ask(job.questions, [])
    return
  }
  const [year, month, day] = passed.date.split('-').map(Number)
  const when = new Date(year, month - 1, day).toLocaleDateString('en-US', { dateStyle: 'long' })
  const wall = earlier.variants?.find((v) => v.id === variantId)?.label
  const checked = `You last checked it on ${when} (${[earlier.title, wall].filter(Boolean).join(', ')}).`
  renderConfirmWall(root, covered, checked, (noneTrue) => {
    if (noneTrue) {
      ask(job.questions.filter((q) => !isCovered(q)), covered)
    } else {
      clearPassed()
      ask(job.questions, [])
    }
  })
}

// Decides which screen to draw for the current web address.
export function renderApp(root: HTMLElement, hash: string, jobs: Job[], store: AnswerStore = sharedAnswers): void {
  const route = parseRoute(hash)
  const found = route.screen === 'list' ? undefined : jobs.find((j) => j.id === route.jobId)
  if (!found || route.screen === 'list' || (route.variantId && !found.variants)) {
    renderJobList(root, jobs)
    return
  }
  const job = found.variants ? forVariant(found, route.variantId ?? '') : found
  if (!job) {
    renderVariantPicker(root, found)
    return
  }
  // The job's address, and the key its answers are saved under.
  const key = found.variants ? `${job.id}/${route.variantId}` : job.id
  if (route.screen === 'checkin') {
    startCheckIn(root, job, found, jobs, route.variantId, (answers) => {
      store.set(key, answers)
      window.location.hash = `#/job/${key}/result`
    })
    return
  }
  const answers = store.get(key)
  if (!answers) {
    // Refreshed, or opened a result link directly: there's nothing to show, so start the check-in.
    window.location.replace(`#/job/${key}`)
    renderApp(root, `#/job/${key}`, jobs, store)
    return
  }
  // forVariant adds this version to the next link; a next job without versions takes its plain address.
  const isPlainNext = found.next && !jobs.find((j) => j.id === found.next!.job)?.variants
  renderVerdict(root, isPlainNext ? { ...job, next: found.next } : job, decide(job, answers))
}
