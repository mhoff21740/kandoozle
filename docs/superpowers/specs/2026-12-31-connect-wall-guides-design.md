# Design and plan: group the front page and connect the wall guides

## Context
The app has 10 guides. Seven take a basement wall from bare block to paint, but the front page is one flat A-to-Z list, so nothing shows that they belong together or which comes first. The path also has gaps: neither foam guide has a button to Hang drywall, and Prep's button leads only to the foam board guide. The goal is that a beginner can see where to start and always has a button to the next guide.

You chose this over beginner testing, a new repair guide or more basement guides, and you chose **small jobs first** on the front page.

## What the reader will see
**Front page**
- **Small jobs:** Cut and fit drywall, Patch a small drywall hole, Replace a light switch.
- **Finish a basement wall**, with the line "Do these in order. Not a basement? Start at the step that fits your wall."
  1. Get the wall ready: Prep a basement wall
  2. Insulate it: pick one. "Bare block or concrete: foam board, or foam board and a 2x3 wall if it needs outlets. Studs or strips already up: Insulate a wall."
  3. Cover it: Hang drywall
  4. Smooth the joints: Tape and mud drywall
  5. Paint it: Prime and paint new drywall

Cards look the same as now, with their icons and saved progress.

**New buttons at the end of guides**

| Guide | Button |
| --- | --- |
| Put up continuous foam board | "Next: Hang drywall", opening Furring strips |
| Foam board and a 2x3 wall | "Next: Hang drywall", opening Wood studs |
| Prep a basement wall | "No outlets needed: Put up continuous foam board" and "Outlets needed: Foam board and a 2x3 wall" |

## My calls (tell me if any are wrong)
- **Coming from a foam guide, Hang drywall asks all its safety questions.** The foam guides ask different ones, so skipping any would be unsafe.
- **No guide step is reworded**, so nobody loses a tick.
- **A future guide that isn't in the wall list shows up under Small jobs by itself**, so it can't go missing.

## The trap to avoid
`src/app.ts` finds the guide before Hang drywall by looking for a `next.job` that is exactly `hang-drywall`, and uses it to carry over Insulate's safety answers. If a foam guide used that same value, it could be found first and Insulate's answers would stop carrying over. So the foam guides use `hang-drywall/furring` and `hang-drywall/wood`. Links with a wall type already work, and they don't match that lookup.

## Files (new branch `connect-wall-guides`, tests first)
- `src/ui/jobList.ts`: a `WALL_STAGES` constant (heading, optional hint, job ids). Move today's card code into a small helper and draw both groups with it. Headings are real `h2` and `h3`.
- `src/style.css`: spacing for the stage headings and hint, only if the current styles don't cover it.
- `src/types.ts`, `src/ui/verdictPage.ts`, `src/validateJob.ts`: one optional field, `orNext`, with the same shape as `next`. It draws a second button with the existing `nextLink` and gets the same check. Only Prep uses it.
- `src/jobs/foam-board-wall.json`, `foam-stud-wall.json`, `basement-wall-prep.json`: the links above.
- `docs/adding-a-job.md`: explain `orNext`, links that name a wall type, and where the front-page order lives.
- This design, saved as `docs/superpowers/specs/2026-12-31-connect-wall-guides-design.md`.

## Tests
- Front page: Small jobs come first, the wall guides are in the order above, every guide appears exactly once, every id in `WALL_STAGES` is a real guide, and an unlisted guide lands under Small jobs.
- Links: every `next` and `orNext` leads to a real guide, and to a real wall type when it names one. This extends the current "its next job exists" test in `src/jobs/jobs.test.ts`.
- Safety: Insulate to Hang drywall still shows the one-screen check. Either foam guide to Hang drywall asks all seven questions.
- Prep shows both buttons after Try it or Practice first, and neither after Stop.

## Verification
- Tests, type check and build, run at the same time.
- Phone-size walk in light and dark mode: front page, both Prep buttons, both foam buttons, Insulate to Hang drywall, saved progress on a card, and no sideways scroll.
- Merge and push only when you say so.

## Not included
New guides, new pictures, a separate page for the wall path, search or filters, and links from the small jobs.

## Changes after: a shorter front page
Asked for on 2026-12-31, because the grouped page was about 3.3 phone screens tall.
- Cards show only the title and saved progress. Each wall guide shows its step number in place of an icon, and only step 2 keeps a heading, because it is a choice. The page is now about 1.4 screens.
- The description moved to the first screen after a tap: question 1, and the "What kind of wall is it?" screen. Some hold warnings that appear nowhere else.
- Considered: one line of description per card (about 1.8 screens), and folding the wall guides behind a tap (hides their order and progress).
