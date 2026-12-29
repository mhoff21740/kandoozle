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
- **New outlets or wires: electrician first**, before any foam goes up.
- **No foam goes up until the drywall is bought and the building department has answered.**
- **Hang drywall is named in words, not linked.** The app only lets one guide lead into Hang drywall, and Insulate a wall already does. Changing that is new app work, and the reader only has to pick "Furring strips" from the list.

## Check-in questions
For 1 to 6, "yes" or "not sure" means Stop. Question 7 never stops anyone.
1. **Electrical:** any wire, outlet or switch on this wall that an electrician hasn't cleared, or do you want new ones here?
2. **Plumbing:** any water or drain pipe on or in this wall that a plumber hasn't cleared, or that drips or sweats?
3. **Gas and heat:** any gas pipe that a gas fitter hasn't cleared, or a chimney, flue or heater against this wall?
4. **Damp:** any water, stains, white crust, musty smell or mold; or has the wall not yet passed the damp test and the rain check in the Prep guide?
5. **Asbestos and lead:** any paint, coating or old glue not tested and found free of both?
6. **Structure:** is the wall bowed, leaning or crumbling, or does it have a crack the Prep guide says to stop for?
7. **Readiness:** have you drilled into concrete or block before? "No" gives Practice first.

## Steps (17, in this order)
1. Words to know, and what this guide isn't for: wood-framed, above-ground, shower and garage walls; foam over 2 inches; the wood at the top edge of the wall (rim joist).
2. **Call the building department before buying.** Ask about a permit, inspections, foam type and thickness, termites (they may want a 3-inch gap to inspect at the top), the rim joist, how the strips are fastened, and the drywall's gap at the floor.
3. Buy everything, including the drywall, and check it matches: foam, foam-safe glue, sealant, strips, screws, drill bit. The foam maker's own instructions win over this guide.
4. Look at the bare wall again with a work light. Anything on the stop list means stop.
5. Safety gear and a clear floor. No flames or pilot lights near glue or spray foam. Fresh air.
6. Measure the wall and plan the sheets: upright, starting in a corner, joints tight.
7. Mark where the strips will go **on paper and on the floor and ceiling**: up and down, no more than 24 inches apart, one over every foam joint, one in each corner, and one wherever a drywall sheet will end.
8. Cut the foam: score, then snap.
9. Dry fit the first sheet, then glue it. Glue goes where the foam maker says. Press it flat, with no air space behind.
10. Put up the rest, tight together. Cut around pipes.
11. Seal every joint, all edges and every gap. Don't add plastic: the foam does that job.
12. Let the glue and sealant dry for the time on the label.
13. Breakers off and test. Check again for hidden wires and pipes. Power the drill from a circuit that's still on, in a dry spot.
14. **One test hole and one screw, low on the wall.** Mark the bit so the hole goes at least 1-1/4 inches into the wall, 1/4 inch deeper than the screw. Clear the dust with the vacuum, then drive the screw with hammer mode off. If it spins or the wall crumbles, stop and ask.
15. Put up the strips: a screw at least every 24 inches, 1 inch into the wall, kept away from the edges of blocks. Snug, not crushing the foam.
16. Check the strips: a drywall sheet's edges all land on wood, the faces are in line, nothing moves. Shim behind a low strip.
17. Wait for any inspection, power back on, then **cover the foam with drywall at least 1/2 inch thick straight away**. Open "Hang drywall" and pick "Furring strips". Bare foam burns fast and can't be left showing.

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
- A phone-width walk in the browser: every safety "Yes" and "Not sure" gives Stop; both question 7 answers show all 17 steps; ticks save; the Prep guide's link opens this guide; the three Hang drywall versions still read correctly.
- Merge and push only when you say so.

## Not included
Rim joist insulation, wiring, a stud wall in front of foam, foam over 2 inches or in two layers, and a tap-through link to Hang drywall.
