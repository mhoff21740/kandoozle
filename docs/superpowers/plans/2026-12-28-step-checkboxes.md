# Step Check Boxes Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Readers tick off guide steps, and the phone remembers their place.

**Architecture:** A new `src/progress.ts` saves ticked step wording and check-in answers in `localStorage`, like `src/carry.ts`. The result page draws the check boxes. `src/app.ts` shows a one-screen safety question before returning a reader to a half-finished guide.

**Tech Stack:** Vite, vanilla TypeScript, Vitest with jsdom. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-28-step-checkboxes-design.md`

## Global Constraints

- Saved on this phone and browser only. No account, nothing sent anywhere.
- A tick is matched by the step's exact wording, never by its number.
- Check box label: `Done`. Counter: `4 of 31 done`. Reset button: `Start again`.
- Welcome screen heading: `Welcome back. Is any of this true today?`; buttons `No, none of these` and `Yes or not sure`, styled the same.
- Blocked or damaged storage: the guide still works, it just doesn't remember.
- Add text with `element()` or `textContent`, never `innerHTML`.
- Work on branch `step-checkboxes`. Commit there. Merge and push only when the user says so.
- Commit messages end with `Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>`.

## Review Focus

1. Saving fails (private browsing, full storage): ticking still works on screen. Task 1.
2. Every ticked step has since been reworded: the normal check-in, no welcome screen. Task 3.
3. A damaged saved entry (`null`, `done` not a list, bad date): the normal check-in. Task 1.
4. Ticks on the wood version of a guide: none on the metal version. Task 3.
5. Reload on a result address with ticks: the welcome screen, not question 1. Task 3.

---

### Task 1: Saving progress

**Files:**
- Create: `src/progress.ts`, `src/progress.test.ts` (`// @vitest-environment jsdom`)

**Interfaces:**
- Produces:
  ```ts
  export interface Progress { done: string[]; answers: Record<string, Answer>; date: string } // date like "2026-12-28", local time
  export function findProgress(key: string): Progress | undefined // key is "jobId" or "jobId/variantId"
  export function saveProgress(key: string, done: string[], answers: Record<string, Answer>, now?: Date): void // empty done removes the entry
  ```
- Storage key: `nofeardiy-app:progress`, holding `{ [key]: Progress }`.

- [ ] **Step 1:** `git switch -c step-checkboxes`, then commit the spec and this plan.
- [ ] **Step 2: Write the failing tests** (`localStorage.clear()` before each):
  - `saves and finds ticks by guide and version`: after `saveProgress('a/wood', ['Cut.'], {q: 'no'}, new Date(2026, 11, 28))`, `findProgress('a/wood')` equals `{done: ['Cut.'], answers: {q: 'no'}, date: '2026-12-28'}` and `findProgress('a/metal')` is `undefined`.
  - `keeps other guides`: save `a`, save `b`, both are found.
  - `no ticks removes the entry`: save then `saveProgress(key, [], {})`, find is `undefined`.
  - `ignores damaged entries`: `test.each` over raw strings `'nonsense'`, `'null'`, `{"a":null}`, `{"a":{"done":"x","answers":{},"date":"2026-12-28"}}`, `{"a":{"done":[],"answers":null,"date":"2026-12-28"}}`, `{"a":{"done":[],"answers":{},"date":"soon"}}`; all give `undefined`.
  - `blocked storage does not throw`: `vi.spyOn(Storage.prototype, 'getItem' / 'setItem')` to throw; save and find don't throw.
- [ ] **Step 3:** Run `npm test -- progress`. Expected: FAIL, module not found.
- [ ] **Step 4: Implement** `src/progress.ts`, with the same `read()` and `try` pattern as `src/carry.ts`.
- [ ] **Step 5:** Run `npm test -- progress`. Expected: PASS.
- [ ] **Step 6: Commit** `feat: save ticked steps on the phone`

### Task 2: Check boxes on the result page

**Files:**
- Modify: `src/ui/verdictPage.ts`, `src/ui/verdictPage.test.ts`, `src/style.css`

**Interfaces:**
- Produces: `renderVerdict(root: HTMLElement, job: Job, decision: Decision, ticks?: { done: string[]; onChange: (done: string[]) => void }): void`. Without `ticks`, the page is as it is today, so existing tests stay unchanged.

- [ ] **Step 1: Write the failing tests** using a two-step job:
  - `each step has a Done box, ticked from saved wording`: with `done: ['Stick on the patch.']`, two `ol.steps input[type=checkbox]`, only the second `checked`, its `li` has class `done`, each box's `label` text is `Done`, and `.tally` reads `1 of 2 done`.
  - `ticking reports the wording`: `.click()` the first box; `onChange` gets `['Trim the loose paper.']` and `.tally` reads `1 of 2 done`; click again, `onChange` gets `[]`.
  - `saved wording that no longer exists is not counted`: `done: ['Old wording.']` reads `0 of 2 done`.
  - `Start again clears after a yes`: `vi.spyOn(window, 'confirm')` returning `false` leaves ticks and doesn't call `onChange`; returning `true` unticks all, calls `onChange([])`, reads `0 of 2 done`.
  - `stop shows no boxes`: no `input` for a stop decision.
- [ ] **Step 2:** Run `npm test -- verdictPage`. Expected: the new tests FAIL.
- [ ] **Step 3: Implement.** Order in the Steps section: `p.tally`, `ol.steps`, `button.back` "Start again". The box goes last in each `li`, wrapped in `label.tick-box`; only the label toggles it, so tapping a picture does nothing. Confirm text: `Clear all your check marks for this guide?`
- [ ] **Step 4: Style** in `src/style.css`: `.tick-box` is a flex row with `min-height: var(--tap)`; its input is `1.75rem` square. `.steps li.done` gets background `#d9f0d4`, and its number circle shows `\2713` with a `2px solid var(--text)` border. Don't reuse the class `.tick`; the check-in ruler owns it.
- [ ] **Step 5:** Run `npm test -- verdictPage`. Expected: PASS.
- [ ] **Step 6: Commit** `feat: check boxes on every guide step`

### Task 3: Welcome back, and wiring it together

**Files:**
- Modify: `src/ui/confirmWall.ts`, `src/app.ts`, `src/app.test.ts`, `src/main.ts`

**Interfaces:**
- Consumes: `findProgress`, `saveProgress` (Task 1); `renderVerdict` with `ticks` (Task 2).
- Produces: `renderConfirmWall(root, questions, note, onAnswer, copy?: { heading: string; other: string })`; the default `copy` is today's heading and button text.

**Behaviour in `renderApp`:**
- On the check-in route, show the welcome screen when the saved entry has at least one `done` wording that matches a current step, has a saved answer for every current question, and every safety answer is `no`. Otherwise `startCheckIn` as today.
- Welcome note: `You last worked on this on December 28, 2026. You have done 4 of 31 steps.` Questions listed: all the job's safety questions.
- `No, none of these`: put the saved answers in `store`, go to the result address, and `scrollIntoView` the first `.steps li:not(.done)` (call it as `?.scrollIntoView?.()`; jsdom lacks it).
- `Yes or not sure`: `clearPassed()`, then `startCheckIn`. Ticks stay.
- When a check-in finishes for a guide with a saved entry, `saveProgress` with the old `done` and the new answers.
- The result page always gets `ticks`; `onChange` calls `saveProgress(key, done, answers)`.
- `src/main.ts`: on `hashchange`, call `window.scrollTo(0, 0)` **before** `draw()`, so the jump to a step isn't undone.

- [ ] **Step 1: Write the failing tests** in `src/app.test.ts`, with a fresh `new Map()` store standing in for a reload:
  - `ticks survive a reload after one safety screen`: finish a check-in, tick step 1, render the check-in address with a new store; heading is the welcome heading and `0` text `Question 1 of` is absent; click `No, none of these`, render the result address with that store; box 1 is checked.
  - `a reload on the result address shows the welcome screen`.
  - `Yes or not sure asks everything and keeps ticks`: question 1 of all; `findProgress(key)!.done` unchanged; `localStorage.getItem('nofeardiy-app:passed')` is `null`.
  - `no ticks, stale wording, a missing answer, or a saved safety yes: normal check-in` (`test.each`).
  - `wood ticks do not appear for metal`: with the `withVariants` fixture, tick under `a`; `b` shows `Question 1 of`.
- [ ] **Step 2:** Run `npm test -- app`. Expected: the new tests FAIL.
- [ ] **Step 3: Implement** the behaviour above.
- [ ] **Step 4:** Run `npm test`. Expected: all PASS.
- [ ] **Step 5: Commit** `feat: welcome back to your place in a guide`

### Task 4: Guide wording, a safeguard, and a real check

**Files:**
- Modify: `src/jobs/drywall-tape.json`, `src/jobs/jobs.test.ts`, `docs/adding-a-job.md`

- [ ] **Step 1: Add test** `no version of a guide repeats a step's wording`: for every job and each of its versions (using `forVariant`), step texts are unique. It passes today; it protects the matching rule.
- [ ] **Step 2:** In the tape guide, replace `This app does not save your check-in, so if the page reloads you will be asked the questions again.` with `Tick each step as you finish it, and this phone will remember your place.`
- [ ] **Step 3:** In `docs/adding-a-job.md`, note: ticks follow step wording, so rewording a step unticks it, and two steps in one version must not read the same.
- [ ] **Step 4:** Run `npm test` and `npm run build`. Expected: all pass, build succeeds.
- [ ] **Step 5:** Run `npm run dev -- --port 5173 --strictPort` and walk it at phone width: tick three steps, reload, answer the welcome screen, confirm you land on step 4, try `Start again`.
- [ ] **Step 6: Commit** `feat: guide text and docs for saved progress`
