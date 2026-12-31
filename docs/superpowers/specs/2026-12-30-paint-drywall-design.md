# Design and plan: "Prime and paint new drywall" guide

## Context
The guides take a wall from bare block to taped drywall, then stop. "Tape and mud drywall" ends with "Priming and painting are a separate job", and there is no such job. This guide is that last piece. The goal is that a beginner ends with an evenly painted wall, with no joints showing through.

You chose **new, taped drywall only**. Repainting old walls, ceilings, trim and baseboards are not in it.

## Approach
One guide with no versions, linked from the end of "Tape and mud drywall". Primer and paint stay together: they use the same tools and room setup, and bare primer isn't a finished wall. Splitting them would repeat half the steps.

## My calls (tell me if any are wrong)
- **Water-based (latex) primer and paint only.** Fewer fumes and soap-and-water cleanup. It also avoids oily rags, which can catch fire by themselves.
- **In a basement: plain latex paint and nothing that seals the wall.** No vinyl wallpaper and no waterproofing paint on the drywall, because they can trap damp inside.
- **One coat of primer, two coats of paint.** The can's own directions win over this guide.
- **Drying times come from the can.** Makers range from 45 minutes to 4 hours, so one number would be wrong for someone.
- **The taping guide's safety answers carry over.** Someone coming straight from it gets one "is any of this true today?" screen.

## Check-in questions
For 1 to 4, "yes" or "not sure" means Stop. Each one carries over from the matching taping question.
1. **Damp:** any water stains, soft spots, musty smell or mold on or around the drywall?
2. **Structure:** any sheet sagging or loose, or a joint that has cracked since it was taped?
3. **Electrical:** any outlet, switch or wire here that is damaged or scorched, or whose power you can't turn off?
4. **Asbestos and lead:** will you sand, scrape or paint over anything old here, in a home built before 1980 or of unknown age?
5. **Readiness:** have you painted a wall with a roller before? "No" gives Practice first.

Plumbing and gas are listed as not involved, with reasons.

## Steps (18, in this order)
1. Words to know (primer, cut in, nap, wet edge, coat), and what this guide isn't for.
2. Plan the time: about two days. If you're painting the ceiling too, do it first.
3. Choose paint: indoor latex. Flat hides bumps best; a wipeable finish suits busy rooms but shows more. The basement rule goes here.
4. Work out how much: width times height of each wall. A gallon of primer covers roughly 350 to 450 square feet. Buy all the paint at once.
5. Check the wall: compound dry and one even color, no ridges under a low light. Seal any torn paper first.
6. Fresh air: windows open, a box fan blowing out if it can't fall. Keep children, anyone pregnant and anyone with breathing problems out. Leave if you feel dizzy or your eyes water.
7. Room at 50°F or warmer (or what the can says) while you work and while it dries. Cover the floor. Sturdy step stool.
8. Breakers off, test, take off the cover plates, tape over the openings. Battery work light.
9. Wipe off all sanding dust and let the wall dry.
10. Tape edges you don't want painted. Rinse and dry the roller sleeve so it doesn't shed.
11. Prime: cut in a band about 3 inches wide with a 2-1/2 inch angled brush.
12. Prime: roll the wall with a 3/8-inch nap sleeve, top to bottom, overlapping each row. Bare drywall and compound soak up paint differently; primer evens that out.
13. Let it dry for the time on the can. Look along the wall with a light. Fix bumps with a little compound, let it dry, sand it lightly with a mask on, wipe it and prime that spot again.
14. First coat: stir the paint, then cut in **one wall only**.
15. Roll that wall while the cut-in edge is still wet. Light pressure. Don't go back over paint that has started to dry. Then do the next wall.
16. Let it dry for the time on the can, then do the second coat the same way.
17. Pull the tape off before the last coat is fully dry. Wash the tools with soap and water. Close the can tightly. Dry out leftover latex the way your county says before it goes in the trash.
18. When it's dry, put the cover plates on, then turn the breakers on. Keep fresh air going for 2 to 3 days, and keep children and anyone with breathing problems out of the room as long as you can.

Also: a practice step (cut in and roll a scrap of drywall), common mistakes, "good enough", and three right/wrong comparisons: primed or blotchy, wet edge or lap marks, even coat or drips.

## Files (branch `paint-guide`)
- **New** `src/jobs/paint-drywall.json`, title "Prime and paint new drywall", in the shape of `src/jobs/drywall-tape.json`. The four safety questions use `coveredBy`.
- `src/jobs/drywall-tape.json`: add `next`, and change the last step to point here. This unticks that one step for current readers.
- `src/ui/jobList.ts`: use the existing `wall` icon.
- `src/jobs/jobs.test.ts`: tests first, for step order (dust before primer, primer before paint, plates on before breakers), the key numbers, the basement rule, the answers that stop, and the link from taping.
- **New** `docs/paint-drywall-image-prompts.md`, copying the rules and style of `docs/foam-stud-wall-image-prompts.md`. Batch 1 is six test pictures.
  - Reuse where they fit: `steps/tape-drywall/` power-off, room, light-check and wipe-dust; tool pictures for primer and paint, painter's tape, tester, work light and step stool.
  - New: about 24, made up of 14 steps, 4 tools and 6 comparisons.
- This design, saved as `docs/superpowers/specs/2026-12-30-paint-drywall-design.md` with its sources.

No program code changes apart from the icon line.

## Where the facts come from
- **Fumes, who stays out, 2 to 3 days of fresh air, box fan:** EPA and CPSC, Healthy Indoor Painting Practices (I read the full text).
- **Cut in first, 2-1/2 inch brush, 3 to 5 inch band, 3/8-inch nap, two coats, tape off before fully dry:** Benjamin Moore's how-to pages.
- **350 to 450 square feet, 50 to 90°F, one or two coats:** Benjamin Moore's drywall primer page. It's one maker, so the guide says "the can wins".
- **Latex only, no vinyl wallpaper in basements:** US Department of Energy, Building America. I've only seen search summaries, so I'll read the page before writing that step.
- **Leftover paint:** several Maryland counties say to dry it out first, and the details differ.

**Still to confirm while writing:** the flat versus wipeable advice needs a maker's page. If I can't find one, the line comes out. I couldn't open the Gypsum Association's painting guide.

## Order of work
1. Create the branch, save the design, and confirm the two open facts.
2. Write the tests and see them fail, then the guide, then the taping guide edits.
3. One fresh reviewer reads it all for safety mistakes. I fix what they find.
4. Write the picture prompts. **You run them in Codex**, batch 1 first, then stop so I can check the style.
5. I check every picture by eye.

## Verification
- Tests, type check and build, run at the same time. Until the pictures exist, "picture is missing" is the only failure allowed, so the guide can't go live early.
- A phone-size walk in the browser, in light and dark mode: every safety "Yes" and "Not sure" gives Stop; both readiness answers show all 18 steps; ticks save and show on the job list; the taping guide's link opens this guide with the one-screen safety check.
- Merge and push only when you say so.

## Not included
Old painted walls, ceilings, trim, baseboards, oil-based paint, sprayers and wallpaper.

## Changes after the safety review
The built guide wins where it differs from the text above. A fresh reviewer read the finished text, and these changed:
- **Order:** fresh air, the warm room and the breakers now come before checking and repairing the wall.
- **Electricity:** prove the tester on something live, test inside each open box, and stop for an electrician if the circuit also runs a sump pump, freezer or medical equipment. Never turn on a breaker for a box with loose wires. The taping guide's last step says this too.
- **Air and heat:** at least two openings to the outside, or don't paint. No heater that burns fuel.
- **Old surfaces:** no tape on old paint in homes built before 1978 or of unknown age.
- **Basements:** also no primer labeled "vapor barrier".
- **Torn paper:** a water-based sealer, to avoid flammable fumes.

## Changes after the four-round review
- **Fan:** only in homes where nothing burns fuel, to match the foam guides. Elsewhere, open windows and doors alone, with a carbon monoxide alarm. The EPA and CPSC booklet allows this: "If fans cannot be used, make sure that rooms being painted have adequate cross-ventilation."
- **Tester:** silence on the live item means don't trust it. Test again each day.
- **20 steps:** fresh air and power are each split in two. Both new steps reuse a picture.
- **Before buying:** step 2 gives the real time and sends readers to the air and power steps first.
- **Repairs:** seal torn paper, fill hollows, sand bumps, in that order.
- **Tape:** comes off as each wall is finished. Wait for the can's "recoat" time.
- **Old-surface question:** new drywall and new joint compound don't count.
