# Design and plan: don't re-ask safety questions along the wall guides
Reviewed by seven fresh reviewers on 2026-12-26.

## Context
Someone doing Insulate a wall, then Hang drywall, then Tape and mud answers nearly the same safety questions again. These jobs are often days apart.

## What the reviewers found (all fixed below)
1. "Has anything changed?" is the wrong question: their own work changed the wall, and some listed questions were never asked before. The screen now asks what is true **today**.
2. Erasing only two guides left old records that could skip a question right after a Stop. Any danger answer now erases everything.
3. Going Back could leave "No" already selected. The new screen is separate from the question screens, so this cannot happen.

## What the reader sees
On opening Hang drywall after passing Insulate a wall (same wall type):

> **Same wall? Is any of this true today?**
> You last checked it on December 26, 2026 (Insulate a wall, wood studs).
> (the covered questions, in this guide's wording)
> [ No, none of these ]  [ Yes, not sure, or a different wall ]

- **No, none of these:** those questions count as "No"; only the others are asked.
- **The other button:** saved records are erased and every question is asked. Not an automatic Stop.
- Both buttons look the same, so skipping is not the highlighted choice.

## Author's choices
- One screen, not silent skipping. Saved on the phone.
- **Hang drywall only.** It goes from 7 screens to 2. Tape and mud stays exactly as it is.

## Rules
- Saved only when every safety answer was "No", and only for a guide whose next guide uses it (today: Insulate). Readiness answers are never saved.
- Any "Yes" or "Not sure" to a safety question, in any guide, erases all saved records at once, even if the reader leaves partway.
- One key, `nofeardiy-app:passed`, holding `{ [jobId]: { variant?, date } }` (date in local time). The latest wall wins.
- The wall type must match.
- Missing, damaged or blocked storage: ask everything. Nothing is sent anywhere. No expiry; the date with year is shown.

## Implementation (test first)
Branch `carry-safety-answers` from `main`.
1. `src/types.ts`: `SafetyQuestion.coveredBy?: string`.
2. New `src/carry.ts` + `src/carry.test.ts` (jsdom): save, find, clear; every storage access inside `try`; check the stored shape.
3. New `src/ui/confirmWall.ts`, like `src/ui/variantPicker.ts`: heading, date, question list, two buttons, "Back to jobs". Scroll to top when leaving it.
4. `src/app.ts`: find the earlier guide in the raw `jobs` list (`forVariant` rewrites `next`). On "No", call `renderCheckIn` with only the other questions and add "no" for the covered ones before `store.set`. Save using `decide(...).verdict !== 'stop'`. Update the "only in memory" comment.
5. `src/ui/checkIn.ts`: one optional fourth argument, `onDanger`, called on a safety "Yes" or "Not sure". If no questions remain, finish at once.
6. JSON: `coveredBy` on Hang's 6 safety questions in `src/jobs/drywall-hang.json`. Tape's files are not touched (its "not saved" step stays true).
7. `src/jobs/jobs.test.ts`: `coveredBy` names a safety question with the same hazard in the one guide that leads here. Document it in `docs/adding-a-job.md`.
8. Save this design as `docs/superpowers/specs/2026-12-26-carry-safety-answers-design.md`.

## Tests
Insulate then Hang asks only "hung before?"; other button asks all 7; a Stop at Tape or Insulate makes Hang ask everything; Tape's check-in is unchanged; leaving after the other button or a "Yes" still asks everything; wrong wall type, corrupt or blocked storage ask everything; works with a fresh in-memory store; storage cleared before each test.

## Verification
`npm test`, `npm run build`, phone-width walk: Insulate, Next, Hang, with a reload between, then Tape to see it unchanged. Merge and push only when you say so.

## Not included
Saving verdicts or progress, telling walls apart, warning pictures on the confirm screen (the other button shows them).
