# Tidy the Codebase Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Untangle the few spots that grow with each new guide, with no change a reader can see.

**Architecture:** Shared storage code moves to `src/storage.ts`. `src/app.ts` keeps its public `renderApp`, which hands a small `Visit` object to one function per screen. Guide tests split into one file per guide over a small helper file.

**Tech Stack:** TypeScript 7, Vite 8, Vitest 5 with jsdom. No runtime packages.

**Spec:** `docs/superpowers/specs/2027-01-01-tidy-codebase-design.md`

## Global Constraints

- No change to what readers see, to guide wording, or to the safety rules.
- The storage names `nofeardiy-app:passed`, `nofeardiy-app:progress` and `nofeardiy-app:theme`, and the saved shapes, must not change.
- No new packages.
- Every existing test still runs, except the placeholder in `src/smoke.test.ts`. Start: 406 tests in 18 files.
- Run commands from a folder path starting with a capital `C:`. From `c:` every test file crashes before it starts.
- "Full check" means `npm test` and `npx tsc`, both exiting 0.

## Review Focus

- A reader with ticks saved by today's live site opens the new one: their ticks and answers are found (Task 1).
- A reader with a pass saved by today's live site: the next guide still offers the one-screen confirmation (Task 1).
- Saved data whose date isn't plain text: treated as nothing saved, so everything is asked (Task 1).
- A returning reader who confirms nothing is wrong lands on their first unticked step, once, not on every later visit (Task 3).
- A new guide whose file name and id differ: a test names the file (Task 5).

---

### Task 1: One copy of the storage code

**Files:** Create `src/storage.ts`, `src/storage.test.ts`. Modify `src/carry.ts`, `src/progress.ts`, `src/carry.test.ts`, `src/progress.test.ts`.

**Interfaces (produces, in `src/storage.ts`):**
- `readSaved(key: string): Record<string, unknown>`: `{}` when storage is blocked, damaged or not an object
- `writeSaved(key: string, value: object): void`: silent when storage is blocked
- `localDay(now: Date): string`: like `"2026-12-26"`, in local time
- `isDay(value: unknown): value is string`: a string matching `/^\d{4}-\d{2}-\d{2}$/`

The exported functions of `carry.ts` and `progress.ts` keep their signatures. `theme.ts` stores a plain word, not JSON, so leave it alone.

- [ ] **Step 1:** Pin today's saved format. These pass before and after the change.

```ts
// carry.test.ts
test('reads and writes the format the live site already uses', () => {
  const raw = '{"insulate-wall":{"variant":"wood","date":"2026-12-26"}}'
  localStorage.setItem(KEY, raw)
  expect(findPassed('insulate-wall', 'wood')).toEqual({ variant: 'wood', date: '2026-12-26' })
  localStorage.clear()
  savePassed('insulate-wall', 'wood', new Date(2026, 11, 26))
  expect(localStorage.getItem(KEY)).toBe(raw)
})

// progress.test.ts
test('reads and writes the format the live site already uses', () => {
  const raw = '{"a/wood":{"done":["Cut."],"answers":{"q":"no"},"date":"2026-12-28"}}'
  localStorage.setItem('nofeardiy-app:progress', raw)
  expect(findProgress('a/wood')).toEqual({ done: ['Cut.'], answers: { q: 'no' }, date: '2026-12-28' })
  localStorage.clear()
  saveProgress('a/wood', ['Cut.'], { q: 'no' }, day)
  expect(localStorage.getItem('nofeardiy-app:progress')).toBe(raw)
})
```

- [ ] **Step 2:** Run `npx vitest run src/carry.test.ts src/progress.test.ts`. Expected: PASS.
- [ ] **Step 3:** Write the failing tests in `src/storage.test.ts` (jsdom environment, storage cleared before each):

```ts
test('the day is the local one', () => {
  expect(localDay(new Date(2026, 0, 5, 23, 30))).toBe('2026-01-05')
})
test.each([['2026-12-26', true], ['soon', false], [['2026-12-26'], false], [undefined, false]])('isDay(%j) is %s', (value, expected) => {
  expect(isDay(value)).toBe(expected)
})
test.each(['not json', 'null', '5'])('damaged data %s reads as empty', (raw) => {
  localStorage.setItem('k', raw)
  expect(readSaved('k')).toEqual({})
})
```

Also add `'{"insulate-wall":{"variant":"wood","date":["2026-12-26"]}}'` to the damaged-data list in `carry.test.ts`.

- [ ] **Step 4:** Run the three test files. Expected: `storage.test.ts` and the new damaged-data case FAIL.
- [ ] **Step 5:** Create `src/storage.ts`, and use it in `carry.ts` and `progress.ts` in place of their own `read`, `two` and date checks. Keep the comments that explain the old app name and why problems are ignored.
- [ ] **Step 6:** Full check. Expected: PASS.
- [ ] **Step 7:** Commit: `refactor: share the saved-data code`

### Task 2: One "Back to jobs" link

**Files:** Modify `src/ui/dom.ts`, `src/ui/dom.test.ts`, `src/ui/checkIn.ts`, `src/ui/confirmWall.ts`, `src/ui/variantPicker.ts`.

**Interfaces (produces, in `src/ui/dom.ts`):** `backToJobs(): HTMLAnchorElement`

- [ ] **Step 1:** Write the failing test in `dom.test.ts` (add the jsdom environment line if it's missing):

```ts
test('the way back to the job list', () => {
  expect(backToJobs().outerHTML).toBe('<a class="back" href="#/">Back to jobs</a>')
})
```

- [ ] **Step 2:** Run `npx vitest run src/ui/dom.test.ts`. Expected: FAIL.
- [ ] **Step 3:** Add `backToJobs` and use it in the three screens. Leave "Start over" in `verdictPage.ts`: its words differ.
- [ ] **Step 4:** Full check. Expected: PASS.
- [ ] **Step 5:** Commit: `refactor: share the back to jobs link`

### Task 3: Untangle the screen picker

**Files:** Modify `src/app.ts`, `src/app.test.ts`.

**Interfaces:** `renderApp(root, hash, jobs, store?)` and `AnswerStore` are unchanged. Inside `app.ts`, not exported:

```ts
// One reader's visit to one guide.
interface Visit {
  root: HTMLElement
  jobs: Job[]
  found: Job // as it is in the job list
  job: Job // the chosen version of it
  variantId?: string
  key: string // the job's address, and what its answers are saved under
  store: AnswerStore
}
```

| Function | Job |
|---|---|
| `openResult(visit: Visit, answers: Record<string, Answer>): void` | stores the answers and goes to the result address |
| `forget(visit: Visit): void` | today's `forget`: clears passes and answers, keeps ticks |
| `startCheckIn(visit: Visit): void` | today's `startCheckIn`, which now also updates saved progress and opens the result |
| `showCheckIn(visit: Visit): void` | the welcome-back screen if `canResume`, otherwise `startCheckIn` |
| `showResult(visit: Visit): void` | the verdict, or back to the check-in when there are no answers |

- [ ] **Step 1:** Pin the return-to-your-place behavior in the `saved progress` group, using that group's existing helpers and saved data. Name: `'a returning reader lands on their first unticked step, once'`. Set `Element.prototype.scrollIntoView = vi.fn()` and remove it afterwards. Assert it is called once, on the first `.steps li:not(.done)`, after "No, none of these" and drawing the result address, and is still called only once after drawing that address again.
- [ ] **Step 2:** Run `npx vitest run src/app.test.ts`. Expected: PASS, since it describes today's behavior. Comment out the `scrollIntoView` line, see it FAIL, and put the line back.
- [ ] **Step 3:** Restructure into the functions above. Keep these exactly:
  - Resuming calls `openResult` without saving progress, so the saved date doesn't change. A finished check-in saves progress first, and only if an entry exists.
  - `startCheckIn` finds the next and earlier guides from `found` and `jobs`, never from `job`, whose `next` link is rewritten.
  - A pass is saved only when the next guide has a covered question and the verdict isn't `stop`.
  - A missing result uses `location.replace`, then draws the check-in.
- [ ] **Step 4:** Full check. Expected: PASS, with no existing test edited. No function in `app.ts` is over 50 lines.
- [ ] **Step 5:** Commit: `refactor: split the screen picker into one function per screen`

### Task 4: One test file per guide

**Files:** Create `src/jobs/testHelpers.ts` and the test files below. Modify `src/jobs/jobs.test.ts`.

**Interfaces (produces, in `src/jobs/testHelpers.ts`):**
- `findJob(id: string): Job`: throws `No guide has the id '<id>'` when missing
- `calmAnswers(job: Job): Record<string, Answer>`: moved from `jobs.test.ts`

| New file in `src/jobs/` | What moves there from `jobs.test.ts` |
|---|---|
| `light-switch-replace.test.ts` | its group |
| `hang-drywall.test.ts` | its group, and `hang drywall (%s) states the code figures` |
| `insulate-wall.test.ts`, `basement-wall-prep.test.ts`, `foam-board-wall.test.ts`, `bedroom-check.test.ts`, `paneling-removal.test.ts`, `paint-drywall.test.ts`, `window-wall-plan.test.ts` | the group of the same name |
| `foam-stud-wall.test.ts` | its group, and `batts in a 2x3 wall are optional…` |
| `wall-guides.test.ts` | `neighbouring guides point to the 2x3 wall` and the group `a wall with a window` |

`jobs.test.ts` keeps the checks that run on every guide, the two "there is a job" tests, and `no version of a guide repeats a step’s wording`.

- [ ] **Step 1:** Record the starting point: the sorted test names without file names, from `npx vitest list src/jobs --json`, and the number of `expect(` in `src/jobs/*.test.ts`. Keep both outside the repo.
- [ ] **Step 2:** Move the tests. Change only how they look up a guide (`findJob`) and their imports. Keep group names, test names, assertions and comments. The light-switch group is now at the top level of its file, so its names lose the `job files >` prefix.
- [ ] **Step 3:** Compare with Step 1. Expected: the same names apart from that prefix, and the same number of `expect(`.
- [ ] **Step 4:** Full check. Expected: PASS, with the same total as after Task 3.
- [ ] **Step 5:** Commit: `test: give each guide its own test file`

### Task 5: Leftovers

**Files:** Delete `src/smoke.test.ts`. Rename `src/jobs/drywall-hang.json` to `hang-drywall.json` and `src/jobs/drywall-tape.json` to `tape-drywall.json`. Modify `src/jobs/jobs.test.ts`.

- [ ] **Step 1:** Write the failing test in `jobs.test.ts`:

```ts
test('every file is named after its job id', () => {
  expect(jobFiles.map(([file]) => file)).toEqual(jobFiles.map(([, job]) => `./${job.id}.json`))
})
```

- [ ] **Step 2:** Run `npx vitest run src/jobs/jobs.test.ts`. Expected: FAIL, showing the two drywall files.
- [ ] **Step 3:** Rename both with `git mv`, leaving their contents alone. Delete the smoke test with `git rm`.
- [ ] **Step 4:** Full check. Expected: PASS. Run `git diff --cached -M --stat`. Expected: both renames show 0 changed lines.
- [ ] **Step 5:** Commit: `chore: name guide files after their ids and drop the placeholder test`

### Task 6: How-to, finished plans and old branches

**Files:** Modify `docs/adding-a-job.md`. Delete the finished plans in `docs/superpowers/plans/`.

- [ ] **Step 1:** In `docs/adding-a-job.md`:
  - `id` row: add "The file name must match it".
  - Pictures: replace the sentence about prompts with "The prompts used so far are in the files in `docs/` whose names end in `image-prompts.md`: one for most guides, and [step-image-prompts.md](step-image-prompts.md) for the first ones."
  - Reading errors: add "On Windows, if every test file fails at once with `reading 'config'`, the terminal opened the folder as `c:` instead of `C:`. Run `cd "C:\path\to\the\project"` with a capital C and try again."
- [ ] **Step 2:** `git rm` the seven plans dated 2026-12-15 to 2026-12-31. Run `git grep -n "superpowers/plans/2026"`. Fix any link outside the design and this plan.
- [ ] **Step 3:** Full check, then `npm run build`. Expected: both pass. Open `npm run preview` and go through: the job list; one guide to its result; tick a step, reload, and come back to it. Expected: same as the live site.
- [ ] **Step 4:** Commit: `docs: update the how-to and remove finished plans`
- [ ] **Step 5:** List the old branches with `git branch --merged main --format='%(refname:short)'`, leaving out `main` and `tidy-codebase`. Expected: 36. Delete each with `git branch -d`, never `-D`. If one is refused, leave it and report it. Don't touch `origin/ui-polish`.
