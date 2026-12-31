# Easier-to-read steps Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Show each guide step one sentence per line, with warnings highlighted and explanations folded, and split the foam board guide into smaller steps.

**Architecture:** `Step.text` is split into sentences when drawn. Optional `warn` and `more` lists name sentences to highlight or fold, and an optional `title` heads a step. Saved ticks match when a step's text is inside a saved text, so split steps keep their ticks.

**Tech Stack:** Vite, TypeScript, Vitest + jsdom, plain CSS, native `<details>`.

**Spec:** docs/superpowers/specs/2026-12-31-easier-steps-design.md

## Global Constraints
- No sentence is changed, added, removed or moved. Only the foam board guide gets more steps.
- `warn` and `more` entries are whole sentences copied exactly from that step's `text`; a sentence is never in both.
- Page text is set with `textContent` through `element()`, never `innerHTML`.
- No new dependencies. Work on branch `easier-steps`; merge and push only when the owner says.
- Commit messages end with the session's `Co-Authored-By` line.
- "Run the checks" means `npx vitest run`, `npx tsc --noEmit` and `npx vite build`, started in parallel from the project folder.
- "Phone check" means the dev server at 390 x 844 in light and dark: warnings show, folds open and close, ticking works, no sideways scroll.

**Wording check** (run after every change to a job file; prints nothing when no sentence changed):

```bash
node -e "
const {execSync}=require('child_process'),fs=require('fs');
const words=j=>JSON.stringify([undefined,...(j.variants??[]).map(v=>v.id)].map(id=>j.steps.filter(s=>!id||!s.only||s.only.includes(id)).map(s=>s.text).join(' ')));
for(const f of fs.readdirSync('src/jobs').filter(f=>f.endsWith('.json'))){
  const old=JSON.parse(execSync('git show main:src/jobs/'+f)),now=JSON.parse(fs.readFileSync('src/jobs/'+f));
  if(words(old)!==words(now))console.log('CHANGED',f);
  if(f!=='foam-board-wall.json'&&old.steps.length!==now.steps.length)console.log('STEP COUNT',f);
}"
```

## Review Focus
- No sentence about safety, a condition or a measurement is folded.
- Decimals and closing quotes ("1.5 inches", `."`) are not cut in two.
- A step with no `warn`, `more` or `title` keeps the same words, one sentence per line.
- A reader who ticked an old foam board step finds every part of it ticked, and can untick one part without losing the others.
- Printing or saving as PDF with folds closed shows the folded text.

---

### Task 1: Draw steps as lines, with titles, warnings and folds

**Files:**
- Create: `src/sentences.ts`, `src/sentences.test.ts`
- Modify: `src/types.ts`, `src/ui/verdictPage.ts`, `src/validateJob.ts`, `src/main.ts`, `src/style.css`, `docs/adding-a-job.md`
- Test: `src/ui/verdictPage.test.ts`, `src/validateJob.test.ts`, `src/main.test.ts`

**Interfaces:**
- Produces: `splitSentences(text: string): string[]`, splitting on `/(?<=[.!?]["”)]?)\s+/`; `Step.title?: string`; `Step.warn?: string[]`; `Step.more?: string[]`.

- [ ] **Step 1: Write failing tests**
  - sentences: `splitSentences('Cut 1.5 inches. Then stop! Is it "dry."  Yes?')` equals `['Cut 1.5 inches.', 'Then stop!', 'Is it "dry."', 'Yes?']`.
  - verdictPage, step `{ title: 'Cut', text: 'Cut it. It dries fast. So it grips. If wet, stop. Wipe it.', warn: ['If wet, stop.'], more: ['It dries fast.', 'So it grips.'] }`: the `li` has an `h3` "Cut"; `.step-text` children in order are P, DETAILS, P.warn, P; the details is closed and its summary reads `Why, and more detail`.
  - Same step: the text of every `.step-text p`, in page order and joined with one space, equals `step.text`.
  - verdictPage, step `{ text: 'Trim the loose paper.' }`: the existing `items[0].textContent` assertion still passes; no `details`, no `h3`.
  - validateJob, exact messages: `x: step 1 'more' has a sentence that isn't in its text: 'Not here.'`; `x: step 1 has the same sentence in 'warn' and 'more': 'Cut it.'`; `x: step 1 'more' must be a list.`; `x: step 1 'title' is empty.` (`x` is the job's id). `title`, `warn` and `more` are not unknown fields.
  - main: the test imports `./main` itself, adds a closed `<details class="more">`, dispatches `beforeprint`, and finds it open.
- [ ] **Step 2: Run them; expect the new ones to fail**
- [ ] **Step 3: Implement**
  - `checkSteps` validates the lists against `splitSentences(step.text)`; add the three fields to `ITEM_KEYS.steps`.
  - `stepContent`: optional `h3`, then `div.step-text` with one `p` per sentence, `class="warn"` for warnings, and each run of `more` sentences in one `details.more`. Put a `' '` text node between neighbouring blocks, inside `details` too, never after the last.
  - `main.ts`: on `beforeprint`, open every `details.more`.
  - CSS: `.steps h3 { margin: 0 0 0.5rem; font-family: var(--display); font-size: 1.15rem }`; `.step-text p { margin: 0 0 0.5rem }`; `.step-text .warn { border-left: 0.35rem solid var(--danger); padding-left: 0.5rem; font-weight: 600 }`; `.more summary { min-height: var(--tap); align-content: center; cursor: pointer; color: var(--muted) }`.
  - `docs/adding-a-job.md`: add the fields to the `steps` row, and the spec's warning and fold rules in a short section.
- [ ] **Step 4: Run the checks; expect all pass**
- [ ] **Step 5: Commit** `feat: show guide steps one sentence per line, with warnings and folds`

### Task 2: Keep ticks when a step is split

**Files:**
- Modify: `src/progress.ts`, `src/app.ts` (two places), `src/ui/jobList.ts`, `src/ui/verdictPage.ts`, `docs/adding-a-job.md`
- Test: `src/progress.test.ts`, `src/app.test.ts`, `src/jobs/jobs.test.ts`

**Interfaces:**
- Produces: `isDone(done: string[], text: string): boolean`, true when any entry of `done` includes `text`. It replaces every `done.includes(step.text)`.

- [ ] **Step 1: Write failing tests**
  - progress: `isDone(['Cut it. Glue it.'], 'Glue it.')` is true; `isDone(['Glue it.'], 'Cut it. Glue it.')` is false; `isDone([], 'Cut it.')` is false.
  - app: with saved `done: ['One. Two.']` and steps `One.`, `Two.`, `Three.`, the welcome-back screen says 2 of 3 and the guide shows the first two ticked. Unticking `Two.` saves exactly `['One.']`.
  - jobs, for each version of each job: no step's text is inside another step's text (this one should already pass).
- [ ] **Step 2: Run them; expect the first two to fail**
- [ ] **Step 3: Implement**, and add to "Step wording and saved ticks" in the docs: splitting a step without rewording keeps its ticks.
- [ ] **Step 4: Run the checks; expect all pass**
- [ ] **Step 5: Commit** `feat: keep ticks when a step is split`

### Task 3: Split and mark the foam board guide

**Files:**
- Modify: `src/jobs/foam-board-wall.json`, `docs/adding-a-job.md`
- Test: `src/jobs/jobs.test.ts`

- [ ] **Step 1: Before editing, save a tick to test with.** In the dev server at `/kandoozle/`, tick old step 10 (the test hole). Keep that browser page's storage for Step 6.
- [ ] **Step 2: Write or update tests**
  - Fold check, for each job: no `more` sentence matches `/\b(if|unless|stops?|don[’']t|do not|never|calls?|must|before|until|keep|only|at least|no more than|isn[’']t for|breakers?|power|wir(e|es|ing)|electric\w*|asbestos|mold|masks?|respirators?|goggles|glasses|gloves|fires?|inspect\w*|permits?|shocks?)\b/i`. Prove it can fail by folding one such sentence, running, and undoing.
  - Pictures: a step without a `title` still needs a picture; one with a `title` may have none; any picture named must exist.
  - foam-board-wall has 47 steps. Existing checks that look for a figure in a step now split off must look in the new step that holds it. Keep every figure and every order check, and add: "Look before you vacuum" comes before "Drive a test screw".
- [ ] **Step 3: Split the guide** exactly as the spec's table says. `image`, `alt` and `caption` go together to the part marked "yes".
- [ ] **Step 4: Add `warn` and `more`** by the spec's Rules.
- [ ] **Step 5: Run the checks and the wording check; expect all pass and no output**
- [ ] **Step 6: Phone check** of the whole guide. The tick saved in Step 1 shows as all six test-hole steps ticked. Save the page as PDF with folds closed and confirm a folded sentence is in it.
- [ ] **Step 7: Commit** `feat: split the foam board guide into smaller steps`
- [ ] **Step 8: STOP.** Give the owner the list of folded sentences and ask them to read the guide on a phone: is 47 short steps better, and which steps need a new picture?

### Task 4: Mark the other guides

**Files:**
- Create: `docs/easier-steps-folded.md`
- Modify: every other file in `src/jobs/`: `foam-stud-wall.json`, `basement-wall-prep.json`, `paint-drywall.json`, `insulate-wall.json`, `drywall-hang.json`, `drywall-tape.json` (`warn` and `more`); `drywall-cut-fit.json`, `drywall-patch-hole.json`, `light-switch-replace.json` (`warn` only: no step is over 60 words)

- [ ] **Step 1: Mark one file at a time** by the spec's Rules, with any changes the owner asked for at the stop. After each, run the checks and the wording check, then commit `feat: mark warnings and explanations in the <guide> guide`.
- [ ] **Step 2: Write `docs/easier-steps-folded.md`**: every folded sentence, by guide and step number, for the owner to review. Commit.
- [ ] **Step 3: Phone check** the longest step of each guide.
