# Design and plan: "Put up continuous foam board" guide

## Context
"Prep a basement wall" is live and ends at a bare, dry wall. It tells readers the next guide isn't ready. This is that guide: glue unbroken foam board to the bare wall, seal it, screw wood strips through it into the wall, then go to the existing "Hang drywall" guide. The goal is that a beginner ends with foam that is sealed, safely covered, and has strips the drywall can hold on to.

## Approaches considered
| Way | Trade-off |
|---|---|
| **A. Foam, then wood strips on top (you chose this)** | Leads into Hang drywall. Needs drilling into concrete. |
| Foam behind a new stud wall | No drilling through foam, but building a wall is a guide of its own. |
| Foam only | Shorter, but leaves bare foam, which must be covered because it burns. |

## My calls (tell me if any are wrong)
- **One version**, for basement walls of poured concrete or block that have passed the Prep guide.
- **Foam up to 2 inches thick**, one layer, with strips 3/4 inch thick. Screws: 3-1/4 inch for 1-inch foam, 3-3/4 for 1-1/2 inch, 4 for 2-inch (corrected after the safety review: one length would go too deep behind thin foam, or leave nothing spare behind thick foam). Anyone told to use thicker foam is sent back to the building department and the foam maker.
- **Every safety question is asked in full**, even straight after the Prep guide. Damp or a crack can appear between the two.
- **Walls with outlets, switches, lights, or cables or pipes running along them are out** (your decision after the review). The reader is sent to an electrician or plumber to ask if they can be moved off the wall.
- **The bare wall is tested before any glue.** One screw goes through scraps of strip and foam, so a wet or weak wall is found before foam that burns is up.
- **No foam goes up until the drywall is bought and the building department has answered.**
- **Hang drywall is named in words, not linked.** The app only lets one guide lead into Hang drywall, and Insulate a wall already does. Changing that is new app work, and the reader only has to pick "Furring strips" from the list.

## Check-in questions
For 1 to 6, "yes" or "not sure" means Stop. Question 7 never stops anyone.
1. **Electrical:** any outlet, switch, light, box or cable along this wall, or do you need one here; or a cable through the wall that an electrician hasn't cleared?
2. **Plumbing:** any water or drain pipe running along this wall, one through or in it that a plumber hasn't cleared, or one that drips or sweats?
3. **Gas and heat:** any gas pipe running along this wall, one through it that a gas fitter hasn't cleared, or a chimney, flue or heater against this wall?
4. **Damp:** any water, stains, white crust, musty smell or mold; or has the wall not yet passed the damp test and the rain check in the Prep guide?
5. **Asbestos and lead:** any paint, coating or old glue not tested and found free of both?
6. **Structure:** is the wall bowed, leaning or crumbling, or does it have a crack the Prep guide says to stop for?
7. **Readiness:** have you drilled into concrete or block before? "No" gives Practice first.

## Steps (18, in this order)
1. Words to know, and what this guide isn't for.
2. **Call the building department before buying.** Permit, how far ahead to book inspections, outlets, foam type and thickness, termite gap, the foam's top edge, strips, fireblocking, the drywall's floor gap.
3. Measure the wall and plan the boards.
4. Plan the strips: centers 2-1/2 inches out from each corner, and at 24, 48, 72 inches and so on from the starting corner. Mark the floor.
5. Buy everything, with counts and spares, including the drywall and what it takes to hang it.
6. Look at the bare wall again. Stop for damp, cracks, or a drain gap at the floor.
7. Safety gear for two, fresh air, no flames.
8. Breakers off and test.
9. **Cut, mark and number each strip against the bare wall**, with a line where every screw goes.
10. **One test hole in the bare wall**, through scraps. Then fill it and turn the power back on.
11. Cut the foam.
12. Glue the first board, once the helper, drywall and inspections are lined up.
13. Put up the rest. Cut a slot for a pipe or cable that carries on into the room.
14. Seal every joint and edge. No plastic.
15. Let it set. What to do if you're stopped with bare foam up.
16. Breakers off and test again, then put up the strips by number, on 1/2-inch spacers.
17. Check the strips, and shim any that sit too far back.
18. Inspection, then **cover the foam with drywall at least 1/2 inch thick straight away**, using "Hang drywall".

Also: a practice step (drill and drive one screw in a hidden spot), common mistakes, "good enough", and three right/wrong comparisons (sealed or open joint; strip over the joint or beside it; snug or crushed foam).

## Files
Branch `foam-board-guide`.
- **New** `src/jobs/foam-board-wall.json`, title "Put up continuous foam board", in the shape of `src/jobs/basement-wall-prep.json`. No `variants`, `coveredBy` or `next`.
- `src/jobs/basement-wall-prep.json`: add `next` to the new guide and replace the "isn't ready yet" line. This unticks step 1 for current readers.
- `src/jobs/drywall-hang.json`, furring version only: its insulation check, strip check, damp check and shim step must make sense when foam sits behind the strips, and must allow the 1/2-inch floor gap. Wood and metal wording stays exactly as it is.
- `src/jobs/insulate-wall.json`: "furring-fits" step also names the new guide.
- `src/ui/jobList.ts`: use the `wall` icon.
- `src/jobs/jobs.test.ts`: new checks for step order (damp look before glue, seal before strips, test hole before the rest, drywall last), the key numbers, the seven answers, and the link from Prep.
- **New** `docs/foam-board-wall-image-prompts.md`, copying the format and style rules of `docs/basement-wall-prep-image-prompts.md`. Batch 1 is six test pictures.
  - Reuse: breakers-off and test-power step pictures, and the tool pictures for foam board, foam glue, caulk gun, utility knife, masonry screws and drill, filtered vacuum, mask, tape measure, level, shims, work light and tester.
- This design, saved as `docs/superpowers/specs/2026-12-29-foam-board-wall-design.md` with its sources.

## Where the numbers come from
- **Method, 24-inch spacing, 1 inch into the wall, 1/2-inch drywall:** Johns Manville's basement wall instructions, which show this exact method.
- **Hole 1/4 inch deeper, screw length, hammer mode off, block edges:** Tapcon's instructions.
- **Corner strips 2-1/2 inches out, test hole 4 inches to one side:** Tapcon's technical data. In block, a 1/4-inch screw needs at least 2 inches to an edge, and 4 inches between screws for full strength.
- **No air space, sealed joints, no plastic, 1/2-inch floor gap, termite gap:** US Department of Energy.

**Two gaps I couldn't close:** Maryland's current basement insulation number, and a published strength for screws standing off the wall through foam. The guide sends the reader to the building department for both, and gives no number of its own.

## Order of work
1. Create the branch and save this design.
2. Write the tests and see them fail, then the guide, then the edits to the other three guides.
3. One fresh reviewer reads all of it for safety mistakes. I fix what they find.
4. Write the picture prompts. **You run them in Codex**, batch 1 first, then stop so I can check the style.
5. I check every picture by eye.

## Verification
- `npm test` and `npm run build`. Until the pictures exist, "picture is missing" is the only failure allowed, so the guide can't go live early.
- A phone-width walk in the browser: every safety "Yes" and "Not sure" gives Stop; both question 7 answers show all 18 steps; ticks save; the Prep guide's link opens this guide; the three Hang drywall versions still read correctly.
- Merge and push only when you say so.

## Not included
Rim joist insulation, wiring, walls with outlets, a stud wall in front of foam, foam over 2 inches or in two layers, and a tap-through link to Hang drywall.
