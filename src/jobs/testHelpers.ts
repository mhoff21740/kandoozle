import type { Answer, Job } from '../types'
import { jobs } from '.'

export function findJob(id: string): Job {
  const job = jobs.find((j) => j.id === id)
  if (!job) throw new Error(`No guide has the id '${id}'`)
  return job
}

// Answers where every safety question is "no" and every readiness question is "no".
export function calmAnswers(job: Job): Record<string, Answer> {
  return Object.fromEntries(job.questions.map((q) => [q.id, 'no' as Answer]))
}
