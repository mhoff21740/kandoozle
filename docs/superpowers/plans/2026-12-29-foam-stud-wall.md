# Foam Board and a 2x3 Wall Guide Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the guide `foam-stud-wall`, "Foam board and a 2x3 wall".

**Architecture:** One new JSON job in the shape of `src/jobs/foam-board-wall.json`. No new app code; `src/jobs/index.ts` picks up JSON files. Small wording edits to three existing guides.

**Tech Stack:** Vite, TypeScript, Vitest.

**Spec:** `docs/superpowers/specs/2026-12-29-foam-stud-wall-design.md`

## Global Constraints
- Work on branch `basement-stud-wall`. Merge and push only when the user says so.
- Plain beginner English; say what each new word means.
- No new dependencies. No `variants`, `coveredBy` or `next` in the new job.
- At most 7 questions; every hazard covered.
- A figure goes in the guide only after its source has been opened and read. Otherwise the step says to ask the building department.
- Step wording is unique within a guide (ticks are matched by wording).
- JSON and test files use CRLF.
- Run tests from PowerShell. Run tests, `tsc` and `build` at the same time.

## Review Focus
1. Foam sits bare behind the studs for weeks while waiting. The guide must say to book first, keep flames, welding, soldering, grinding and torches away, and keep people out.
2. The floor hides heating pipes, wires or cables. Question 2 or 6 stops, and the test hole comes before any foam.
3. Joists run along the wall, so the top plate has nothing to fasten to. Step 14 must cover wood blocks between the joists.
4. A reader builds on a wall that really holds the house, or removes a post. Step 1 says: do not cut, move or remove any post, beam, joist or wall.
5. Old floor tiles under the bottom plate. Question 5 stops before drilling.

---

### Task 1: The guide and its tests

**Files:**
- Create: `src/jobs/foam-stud-wall.json`
- Modify: `src/jobs/jobs.test.ts` (new `describe` after the foam-board-wall one)

**Interfaces:**
- Produces: job id `foam-stud-wall`; question ids `wiring, pipes, gas-heat, damp, coatings, wall-sound, built-before`; pictures under `steps/foam-stud-wall/`, `compare/foam-stud-wall-*`, `tools/`.

- [ ] **Step 1: Create the branch.** `git switch -c basement-stud-wall`, then commit the spec and this plan.

- [ ] **Step 2: Open the sources** for every figure under "Numbers and where they come from" in the spec (web-fetch agent; prefer the adopted Maryland IRC on up.codes, and Tapcon's sheets), and the foam and glue makers' word that glued foam needs no screws. Note in the spec which were confirmed. Confirm each tested figure before writing tests; if one can't be confirmed, stop and tell the user.

- [ ] **Step 3: Write the failing tests.**

```ts
describe('foam-stud-wall', () => {
  const job = () => jobFiles.map(([, j]) => j).find((j) => j.id === 'foam-stud-wall')!
  const stepAt = (phrase: string) => job().steps!.findIndex((s) => s.text.includes(phrase))
  const stepText = (phrase: string) => job().steps![stepAt(phrase)].text

  test('tests the floor before gluing, marks and frames after sealing, and waits for the electrician before drywall', () => {
    const order = ['Call your building department', 'Measure the wall', 'Buy everything', 'Turn off the breakers', 'Drill one test hole', 'Glue the first sheet', 'Seal every joint', 'Mark where the frame goes', 'Fasten the top plate', 'Fasten the bottom plate', 'Put in the studs', 'Add fireblocking', 'Stop for the electrician', 'Cover the frame'].map(stepAt)
    expect(order).not.toContain(-1)
    expect(order).toEqual([...order].sort((a, b) => a - b))
    expect(order.at(-1)).toBe(job().steps!.length - 1)
  })

  test('states its key figures', () => {
    expect(stepText('Measure the wall')).toContain('16 inches on center')
    expect(stepText('Fasten the bottom plate')).toContain('treated')
    expect(stepText('Add fireblocking')).toContain('every 10 feet')
    expect(stepText('Stop for the electrician')).toContain('protector plates')
    expect(stepText('Cover the frame')).toContain('at least 1/2 inch thick')
    expect(stepText('Seal every joint')).toMatch(/never add plastic/i)
  })

  test('allows new outlets, and stops for floor and tile dangers', () => {
    const text = (id: string) => job().questions.find((q) => q.id === id)!.text
    expect(text('wiring')).toContain('New outlets are fine')
    expect(text('pipes')).toContain('inside the floor')
    expect(text('coatings')).toContain('floor tiles')
    expect(text('wall-sound')).toContain('post-tensioned')
    expect(decide(job(), { ...calmAnswers(job()), 'built-before': 'yes' }).verdict).toBe('try-it')
    expect(decide(job(), calmAnswers(job())).verdict).toBe('practice-first')
  })
})
```

- [ ] **Step 4: Run them.** `npx vitest run src/jobs` — Expected: FAIL, job is undefined.

- [ ] **Step 5: Write `foam-stud-wall.json`.** Content: the spec's questions, stop advice, 21 steps (in order, using the test phrases), "How the frame is built" and "The rest of the guide" (tools, counting, practice step, common mistakes, good enough, comparisons, sources). `rules`: `built-before: no` gives `practice-first`; `defaultVerdict: "try-it"`. Copy the foam steps (cut, first board, rest, seal, let set), the look-again step, the get-ready step and the breaker step from `foam-board-wall.json`, removing strip and floor-mark sentences. Replace the wall test screw check with the floor test screw check; before gluing, the electrician is booked too; "look again" covers wall and floor. Keep the questions' "If foam already covers the wall" wording. Reuse their pictures and tool pictures; give new frame steps new paths under `steps/foam-stud-wall/`.

- [ ] **Step 6: Run tests.** Expected: the new tests pass; the only failures are "picture is missing".

- [ ] **Step 7: Commit.** `feat: 2x3 wall guide text`

### Task 2: The guides around it

**Files:** Modify `src/ui/jobList.ts` (`'foam-stud-wall': 'wall'`), `src/jobs/drywall-hang.json`, `src/jobs/foam-board-wall.json`, `src/jobs/basement-wall-prep.json`, `src/jobs/jobs.test.ts`.

- [ ] **Step 1: Write the failing test.** Also change the existing loop for `wood` and `metal` (`jobs.test.ts` about line 279): replace `.not.toContain('foam')` with `.toContain('If foam board is behind the studs')`.

```ts
test('neighbouring guides point to the 2x3 wall', () => {
  const find = (id: string) => jobFiles.map(([, j]) => j).find((j) => j.id === id)!
  expect(find('hang-drywall').variants![0].label).toBe('Wood studs (2x3, 2x4 or 2x6)')
  const w = find('foam-board-wall').questions.find((q) => q.id === 'wiring')!
  expect(w.kind === 'safety' && w.stopGuidance).toContain('Foam board and a 2x3 wall')
  expect(find('foam-board-wall').steps![1].text).toContain('Foam board and a 2x3 wall')
  expect(find('basement-wall-prep').steps![0].text).toContain('Foam board and a 2x3 wall')
})
```

- [ ] **Step 2: Run it.** Expected: FAIL on the label.
- [ ] **Step 3: Make these edits.** Changing a step unticks it for people who saved it.
  - `drywall-hang.json` label: "Wood studs (2x3, 2x4 or 2x6)".
  - Damp question, add at the end: "With a stud wall in front of foam, answer for the wood, the floor and the foam you can see."
  - The wood/metal "Check the insulation" step, add at the start: "If foam board is behind the studs, leave the spaces empty: don't add insulation or a vapor retarder, and skip the vapor retarder step. Otherwise:"
  - The wood/metal floor gap step, add at the end: "If foam is behind the studs in a basement, leave 1/2 inch instead, and cut the bottom row 1/4 inch shorter."
  - The wood/metal bottom row step, add at the end: "Use 1/2-inch spacers if foam is behind the studs."
  - `foam-board-wall.json` wiring stop advice, add at the end: "If you want outlets there, see the Foam board and a 2x3 wall guide."
  - `foam-board-wall.json` call step, after "this guide doesn't fit": "; see Foam board and a 2x3 wall".
  - `basement-wall-prep.json` first step, add at the end: "For a wall that needs outlets, use Foam board and a 2x3 wall instead." `next` stays.
- [ ] **Step 4: Run tests, `npx tsc --noEmit` and `npm run build` together.** Expected: only picture failures.
- [ ] **Step 5: Commit.** `feat: point the other guides to the 2x3 wall`

### Task 3: Safety review and picture prompts

**Files:** Create `docs/foam-stud-wall-image-prompts.md`.

- [ ] **Step 1: One fresh reviewer** reads the new guide with the spec and this plan's Review Focus, looking for ways a beginner gets hurt or has to tear work out. Fix what it finds, test first where a test fits. Commit.
- [ ] **Step 2: Write the prompts**, copying the rules of `docs/foam-board-wall-image-prompts.md`, but replace the strip rules and the bans on outlets, cables and studs: boxes and cables show in the electrician picture, and studs and brackets show in the frame pictures. A picture never shows untreated wood on concrete, a drill held at a slant, or a stud wall leaning. Batch 1 is six test pictures, then stop. Every new picture path in the JSON appears once.
- [ ] **Step 3: Check** every missing picture path is named in the prompts (short node script). Commit.

### Task 4: Check in the browser (after the pictures)

- [ ] Look at each picture by eye; write redo prompts for wrong ones.
- [ ] `npm test`, `tsc`, `build` together. Expected: all pass.
- [ ] Phone width: each safety "Yes" and "Not sure" gives Stop; both question 7 answers show all 21 steps; "Hang drywall" wood version still reads right.
- [ ] Ask before merging and pushing.
