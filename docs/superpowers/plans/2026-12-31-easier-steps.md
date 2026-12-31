# Easier-to-read steps Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Show each guide step as short lines, with warnings highlighted and explanations folded away.

**Architecture:** `Step.text` stays unchanged and is split into sentences when drawn. Two optional lists on a step, `warn` and `more`, name sentences to highlight or fold. No data migration.

**Tech Stack:** Vite, TypeScript, Vitest + jsdom, plain CSS, native `<details>`.

**Spec:** docs/superpowers/specs/2026-12-31-easier-steps-design.md

## Global Constraints
- No step's `text` changes; no step added, removed or reordered (ticks are saved by exact wording).
- `warn` and `more` entries are whole sentences copied exactly from that step's `text`; a sentence is never in both.
- Page text is set with `textContent` through `element()`, never `innerHTML`.
- No new dependencies. Work on branch `easier-steps`; merge and push only when the owner says.
- Commit messages end with the session's `Co-Authored-By` line.
- Run commands from the project folder by full path; run `npx vitest run`, `npx tsc --noEmit` and `npx vite build` together.

## Review Focus
- A folded sentence a reader needed (safety, a condition, a measurement): it must be visible.
- A sentence with a decimal or inch mark ("1.5 inches", `."`): it must not be cut in two.
- A step with no `warn`/`more`: reads the same as before, one sentence per line.
- A reader with saved ticks: every tick is still there.
- Printing or saving as PDF with folds closed: the folded text must appear.

---

### Task 1: Draw steps as lines, with warnings and folds

**Files:**
- Create: `src/sentences.ts`, `src/sentences.test.ts`
- Modify: `src/types.ts` (Step), `src/ui/verdictPage.ts` (stepContent), `src/validateJob.ts` (ITEM_KEYS.steps, checkSteps), `src/main.ts`, `src/style.css`, `docs/adding-a-job.md`
- Test: `src/ui/verdictPage.test.ts`, `src/validateJob.test.ts`, `src/main.test.ts`

**Interfaces:**
- Produces: `splitSentences(text: string): string[]`, splitting on `/(?<=[.!?]["”)]?)\s+/`; `Step.warn?: string[]`; `Step.more?: string[]`.

- [ ] **Step 1: Write failing tests**
  - sentences: `splitSentences('Cut 1.5 inches. Then stop! Is it "dry."  Yes?')` equals `['Cut 1.5 inches.', 'Then stop!', 'Is it "dry."', 'Yes?']`.
  - verdictPage, step `{ text: 'Cut it. It dries fast. So it grips. If wet, stop. Wipe it.', warn: ['If wet, stop.'], more: ['It dries fast.', 'So it grips.'] }`: `.step-text` children in order are P, DETAILS, P.warn, P; the details is closed, its summary reads `Why, and more detail`, and it holds both folded sentences; `.step-text` without the summary has `textContent` equal to `step.text` (collect the text of all `p`, joined with a space).
  - verdictPage, plain step `{ text: 'Trim the loose paper.' }`: the existing assertion `items[0].textContent === 'Trim the loose paper.'` still passes, and there is no `details`.
  - validateJob: `more: ['Not in the text.']` gives a problem containing `isn't a sentence of step 1`; the same sentence in `warn` and `more` gives `both 'warn' and 'more'`; a non-list `more` gives `must be a list`; `warn`/`more` are not reported as unknown fields.
  - main: after `window.dispatchEvent(new Event('beforeprint'))`, a closed `details` added to the page is open.
- [ ] **Step 2: Run the tests; expect the new ones to fail**
- [ ] **Step 3: Implement**
  - `checkSteps` validates `warn`/`more` against `splitSentences(step.text)`.
  - `stepContent` builds `div.step-text` in place of the bare text in the `li`: one `p` per sentence, `class="warn"` for warnings, consecutive `more` sentences in one `details.more`. Append a `' '` text node between blocks so words don't run together.
  - `main.ts`: on `beforeprint`, set `open = true` on every `details.more`.
  - CSS: `.step-text p { margin: 0 0 0.5rem }`; `.step-text .warn { border-left: 0.35rem solid var(--danger); padding-left: 0.5rem; font-weight: 600 }`; `.more summary { min-height: var(--tap); display: list-item; align-content: center; cursor: pointer; color: var(--muted) }`.
  - `docs/adding-a-job.md`: describe `warn` and `more` with the spec's "what may be folded" rule.
- [ ] **Step 4: Run tests, type check and build; expect all pass**
- [ ] **Step 5: Commit** `feat: show guide steps one sentence per line, with warnings and folds`

### Task 2: Safety net, then mark the foam board guide

**Files:**
- Modify: `src/jobs/foam-board-wall.json`
- Test: `src/jobs/jobs.test.ts`

**Interfaces:**
- Consumes: `Step.more`.

- [ ] **Step 1: Write the test** in the per-job block: no `more` sentence matches `/\b(if|stop|don[’']t|do not|never|call|must|before|until|keep|breakers?|power|wires?|electrician|asbestos|mold|masks?|respirator|goggles|glasses|gloves|fire|inspector|permit|shock)\b/i`. Check it can fail by folding one such sentence, running, and undoing.
- [ ] **Step 2: Add `warn` and `more`** to every foam-board-wall step over 60 words, following the spec's Rules. When in doubt, leave the sentence visible. Do not touch `text`.
- [ ] **Step 3: Run tests, type check, build; expect all pass.** Check that no text moved: `git diff -U0 -- src/jobs | grep -c '^-.*"text"'` prints `0`.
- [ ] **Step 4: Phone-size walk** of this guide in light and dark: warnings show, folds open and close, no sideways scroll, ticking still works, a tick saved before the change is still ticked.
- [ ] **Step 5: Commit** `feat: fold explanations in the foam board guide`
- [ ] **Step 6: STOP.** Show the owner the list of folded sentences and ask them to read the guide on a phone before the other guides are marked.

### Task 3: Mark the other guides

**Files:**
- Modify: `src/jobs/foam-stud-wall.json`, `basement-wall-prep.json`, `paint-drywall.json`, `insulate-wall.json`, `drywall-hang.json`, `drywall-tape.json`

- [ ] **Step 1: Mark one file at a time** as in Task 2 Step 2 (steps over 60 words), applying anything the owner changed at the stop.
- [ ] **Step 2: After each file, run tests and the unchanged-text check, then commit** `feat: fold explanations in the <guide> guide`
- [ ] **Step 3: Write `docs/easier-steps-folded.md`**: every folded sentence, grouped by guide and step number, for the owner to skim. Commit.
- [ ] **Step 4: Final run of tests, type check, build and a phone-size spot check of one step per guide.**
