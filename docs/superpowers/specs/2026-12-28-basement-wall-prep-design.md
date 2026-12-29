# Design and plan: "Prep a basement wall" guide
Reviewed in five stages by nine fresh reviewers on 2026-12-28. Every blocker and major finding is fixed below.

## What the review changed
1. **Look first.** The reader now checks behind the plastic through a small cut before removing it, and looks four times in all.
2. **Tested-positive paint now stops them.** Before, someone who knew they had lead paint could honestly answer "No" and carry on.
3. **Damp evidence stays put.** The damp test comes before cleaning, white crust means stop, and a rain check has its own check box.
4. **Power comes back on during the wait**, so a sump pump isn't off for weeks.
5. **No loop:** wires or pipes a pro has cleared no longer stop the reader forever.
6. **Reopening properly:** the reader must tap "Start over" for the app to ask the safety questions again.

## Context
You want a guide for taking old furring strips and plastic off a basement wall, leaving a clean surface for continuous (unbroken) foam board. Nothing covers this today: the furring version of Insulate a wall tells these readers to stop and ask elsewhere. The goal is that a beginner doesn't bury a damp or damaged wall behind new foam.

This is guide 1 of 2. "Put up continuous foam board" gets its own design next.

**How a guide works in this app:** the reader answers a few questions first (the check-in). Any worrying safety answer shows Stop and no steps. Otherwise they see Try it or Practice first, both with the full steps and a check box on each one.

## Your choices
- Two linked guides, prep first.
- Wiring or boxes fastened to the strips: **electrician first**, then come back.
- Hidden damp: stop steps in this guide, and the foam guide's check-in asks again about the bare wall. No new app features.
- Basement walls of poured concrete or block, one version. The wall is already open: no drywall or paneling over the strips.

## Approaches considered
| Way | Trade-off |
|---|---|
| **Stop steps + foam check-in (chosen)** | Uses the app as it is. Relies on the reader heeding the stop steps until the foam guide exists. |
| Second check-in mid-guide | Harder to skip, but a new feature to build. |
| Steps only | Nothing asks again before foam goes on. |

To lower that risk: the reader looks four times, not once. And a reader with ticked steps who taps "Start over" and picks the guide again gets one screen listing every safety question. The damp-test step tells them to do that. (Just switching back to an open page doesn't ask again.)

## Check-in questions
For 1 to 6, "yes" or "not sure" means Stop. Question 7 is yes or no and never stops anyone. "Cleared" means a licensed pro has said this work can go ahead.
1. **Electrical:** any wire, outlet, switch or light on this wall or its strips that an electrician hasn't cleared? Electrician first.
2. **Plumbing:** any water or drain pipe on this wall or its strips that a plumber hasn't cleared, or any that drips or sweats? Plumber first.
3. **Gas:** any gas pipe on or right against this wall that a gas fitter hasn't cleared? Gas fitter first. If you smell gas, leave and call the gas company from outside.
4. **Damp:** water, stains, white chalky crust, a musty smell or mold; or, if you've already done the damp test, was it wet behind a square? Stop advice: fix the source first. Old marks on a repaired wall must be removed by a pro or a sourced safe method, then come back. Call a pro if mold covers more than about 3 by 3 feet.
5. **Asbestos and lead:** can you see pebble-like insulation, or any paint, coating or old glue that **hasn't been tested and found free of lead and asbestos**? Stop advice: test first, or hire a licensed contractor if it's there. Give a sourced year for lead paint, but don't use a year to rule out asbestos.
6. **Structure:** is the wall bowed or leaning; or does it have a crack wider than the sourced limit (without a source: wider than a hairline), or one that is growing, sideways, stair-stepped or uneven; or do the strips hold up shelves, cabinets or a ceiling?
7. **Readiness:** have you used a pry bar before? "No" gives Practice first: the same steps, plus advice to practice.

## The stop list
Printed in full in step 5. Later looks name what that layer may newly show, plus "or anything from the list in step 5".

Water, stains, white crust, a musty smell or mold. Any wire or pipe that isn't cleared. A gas smell (leave, call from outside). Pebble-like insulation. Paint, coating or glue not tested and found free of lead and asbestos. A bowed wall or any crack from question 6. If something spills, leave it, keep people out and call a pro.

## Steps (18, in this order)
1. Words to know, and what this guide isn't for: wood-framed, above-ground, shower and garage walls, or a wall still covered by drywall or paneling. Say plainly that the foam guide isn't ready yet.
2. Call the building department **before removing anything**: permit, inspections, and what they want behind foam.
3. Safety gear, closed door, plastic on the floor, a place for waste. Name the mask rating and vacuum filter from an official source.
4. Turn off the breakers for this area and test. If one also runs a sump pump, freezer or medical equipment, stop until an electrician arranges safe power for it. A silent tester doesn't prove there are no hidden wires. Use a battery light, and run the vacuum from a different circuit, in a dry spot.
5. **First look, before removing anything.** Look through the plastic, then through one small cut near the top. Give the full stop list.
6. Cut the plastic into strips and roll it up, wall side in. If that side is wet, stop.
7. **Second look** at what the plastic was hiding.
8. If there's old insulation between the strips, bag it, then take a **third look** at what it was hiding, before any prying.
9. Take the strips off, starting with one low strip for practice. Pry next to the nails, with a scrap block to protect the wall. Unscrew screwed strips. Look behind each strip as it loosens. Untested glue means stop.
10. Lay strips flat, nails down, and clear them as you go.
11. Pull leftover nails. Cut stubborn ones flush with a hacksaw or nippers. Never grind: it makes harmful dust.
12. Old glue: scrape loose bits only if it's tested and safe. Never sand or grind.
13. **Fourth look, now the wall is fully bare.** Photograph the whole wall.
14. **Start the damp test, before the main cleaning and patching.** Turn the power back on first if no wire is damaged or uncleared; if one is, leave it off and call an electrician. Wipe just the spots where the tape goes, then tape plastic squares low, middle and in corners. Tick this step, tap "Start over", and wait the sourced time. Then pick this guide again, which asks the safety questions again.
15. **Read the damp test.** Any wet behind is a fail: stop. If the tape lifted, test again. Wet only in front means room air: run a dehumidifier and test again. On a painted or sealed wall the test can miss damp, so ask a pro. Take the squares down.
16. **Rain check. Don't tick this until it has rained hard and the wall is still dry.** Don't clean or patch before then.
17. Breakers off and test again. Clean off loose dust, misted first, with the right mask on. Vacuum with the right filter; don't dry sweep. White crust is a stop, not something to clean away. Then fill holes and hairline cracks with masonry patch, let it cure, and check flatness with a long straightedge.
18. Last look with a work light, against the photos from step 13. Power back on, by the same rule as step 14. The bare wall can stay open. Don't cover it until the building department has answered.

## Files
Branch `prep-basement-wall`.
- New `src/jobs/basement-wall-prep.json`, following `src/jobs/insulate-wall.json`. `id` `basement-wall-prep`, `title` "Prep a basement wall". No `variants`, and no `next` until the foam guide exists. `defaultVerdict` is `try-it`; question 7 "no" is a `practice-first` rule.
  - **Practice step:** take off one low strip and check the wall behind it.
  - **Common mistakes:** pulling the plastic before looking; prying against bare block; grinding nails; brushing off white crust; trusting a damp test done in dry weather.
  - **Good enough:** bare, flat, dry after hard rain, no nails sticking out, nothing on the stop list.
  - **Comparisons:** pry bar on a scrap block / pry bar on bare block; nail cut flush / nail left sticking out; dry behind the square / wet behind the square.
- `src/validateJob.ts` (lines 6-7, 202) and its test: one limit of 7 questions for every job, replacing the separate limits of 5 and 7, because this job touches all six dangers the app checks for (questions 1 to 6). Test that 7 pass and 8 fail without versions. Update that line in `docs/adding-a-job.md`.
- `src/jobs/insulate-wall.json`: the furring step will send only people willing to remove their strips here, and the "plastic is already on the wall" step will name this guide. Both keep their "ask your building department" advice. Rewording them unticks those two steps for current readers.
- `src/jobs/jobs.test.ts`: find steps by the fixed openings "First look", "Third look", "Take the strips off", "Start the damp test", "Rain check" and "Clean off"; check their order, and that question 7 gives Try it or Practice first. Step wording must contain those phrases.
- `src/ui/jobList.ts`: `basement-wall-prep` uses the `wall` icon.
- New `docs/basement-wall-prep-image-prompts.md`, in the format of `docs/tape-drywall-image-prompts.md`, saving to `public/steps/basement-wall-prep/`. Batch 1 is a test batch of 6 step pictures; then the other steps, the comparisons, and the tools and signs.
  - **Reuse:** the breakers-off step picture; tool pictures for hammer, utility knife, tester, work light, painter's tape, scrap board, putty knife, screwdriver, straightedge and step stool; signs for pebble insulation, gas pipe, leaking pipe and old wiring.
  - **New tools:** pry bar, hacksaw, nippers, masonry patch, dehumidifier, filtered vacuum, plastic sheeting, waste bags, spray bottle, and safety gear with the right mask (both existing pictures show the wrong kind).
  - **New signs:** a damp basement wall and a cracked or bowed wall.
- Save this design as `docs/superpowers/specs/2026-12-28-basement-wall-prep-design.md`.
- For the foam guide later: don't use `coveredBy` (which lets one screen confirm answers from the guide before) for damp, coatings or structure, so it asks those in full.

## Order of work
1. Check every fact against a real source before writing it. Still needed: an official asbestos source for old coatings and glue, the lead paint year, concrete dust (mask and vacuum), damp-test timing and painted walls, crack width and when a bow needs a pro, white crust, and removing nailed, screwed and glued strips. Anything without a source is left out or worded as "ask", with two exceptions: without a crack-width source, anything wider than a hairline means Stop; and **the guide doesn't ship without a sourced damp-test time**.
2. Save this design to the repo. Raise the question limit, test first.
3. Write the new tests, then the guide's words, the icon, and the two `insulate-wall.json` edits. From here until step 6, "picture is missing" is the only test failure allowed.
4. One fresh reviewer reads the guide for safety mistakes.
5. Write the picture prompts. **You run them in Codex**, batch 1 first, then stop so I can check the style.
6. Check every picture by eye, get every test passing, then finish.

## Verification
`npm test`, `npm run build`, and a phone-width walk: each safety "Yes" and "Not sure" gives Stop, six safety "No" answers show the steps (as Try it or Practice first, depending on question 7), and check boxes save and resume. The tests require a picture for every step and tool, so the guide can't go live before the pictures are done. Merge and push only when you say so.

## Not included
Removing drywall or paneling, treating mold, removing lead or asbestos, waterproofing, crack repair beyond hairlines, and the foam board guide itself.
