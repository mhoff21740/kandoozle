# Picture prompts: Prep a basement wall

33 pictures in 5 batches, plus 5 redos in batch 6.

> **STOP after batch 1.** Tell Claude "batch 1 is done" and wait. Those 6 pictures set how everything else looks, so they get checked first. After that, batches 2 to 5 can be run one after another without stopping.

With Codex opened in this repo, ask for one batch at a time:

> Read `docs/basement-wall-prep-image-prompts.md`. Follow "Rules for every batch", then generate batch 1 only.

## Rules for every batch

- Look at `public/steps/hang-drywall/finished-wall.webp` and `public/steps/insulate-wall/breakers-off.webp` first and match their style: flat instructional illustration, even dark ink outlines (`#2a2622`), flat fills, background `#f3ece0`, tape-measure yellow `#f2b705` for tool handles and gloves. No gradients, no cast shadows.
- No words, letters, numbers, check marks, crosses, logos or watermarks anywhere. Bags, bottles and tubs have blank labels.
- Hands have five fingers. No faces. Where a prompt needs a whole person, show them from behind.
- Fill the frame with the one thing the prompt is about. It must be obvious on a small phone screen.
- Batches 1 to 4: landscape 1200x900 WebP under 150 KB. Batch 5 has its own size.
- Save to the exact path given. Don't change any other file. When done, list the files saved and their sizes.

**Draw these the same way every time:**
- **Wall:** light gray concrete block with thin darker gray joints, seen from the front, with a gray concrete floor. Clean, dry and unpainted unless a prompt says otherwise.
- **Furring strips:** narrow flat strips of tan wood, thinner than a wall stud, running floor to ceiling and fixed flat against the block. Small dark nail heads.
- **Old plastic:** a thin see-through sheet with a pale blue tint and a few wrinkles, lying between the block and the strips. The block shows through it.
- **Pry bar:** a flat, dark gray steel bar with one curved end.
- **Scrap block:** a short, flat piece of pale wood.
- **Foil square:** a shiny pale silver square about as wide as a block is long, with gray duct tape along all four sides.
- **No plastic or strips** in a picture unless the prompt mentions them.

## Batch 1: the test batch (6 pictures). STOP when these are done

Save into `public/steps/basement-wall-prep/`.

1. `words.webp`: A whole basement wall of block with four upright furring strips on it and old plastic behind the strips. At the very top, a small window with grass outside at window level, so it's clearly below ground.
2. `first-look.webp`: Close view near the top of the plastic, between two strips. A gloved hand lifts one small flap cut in the plastic, about the size of a hand. The other hand shines a yellow work light into the opening, lighting the bare block. The rest of the plastic is whole.
3. `pry-strip.webp`: Close side view of one strip on the wall. A pry bar's flat end is behind the strip, right beside a nail. The bar rests on a scrap block held flat against the wall, and does not touch the block wall itself. The strip has lifted a little. One gloved hand on the bar, one holding the strip.
4. `tape-foil.webp`: The whole bare wall with three foil squares taped on: one low near the floor, one halfway up, one in a corner. A gloved hand presses down the last piece of tape on the low one.
5. `read-foil.webp`: Close view of a foil square on the wall. A gloved hand has peeled it halfway back from the top corner. The block behind it is the same dry light gray as the rest of the wall.
6. `clean-and-patch.webp`: A gloved hand with a putty knife presses darker gray patch into a small nail hole in the bare wall. On the floor behind: a spray bottle and a small shop vacuum with a hose.

## Batch 2: before and during removal (7 pictures)

Save into `public/steps/basement-wall-prep/`.

1. `call-office.webp`: Match the view in `public/steps/insulate-wall/call-office.webp` (two hands, a phone, a notepad with plain wavy lines), but the wall behind is block with furring strips and old plastic.
2. `get-ready.webp`: A person seen from behind facing the wall with strips and plastic on it, wearing long sleeves, yellow gloves, safety glasses and sturdy thick-soled work boots. Two mask straps go around the back of the head, one high and one low. Clear plastic is taped down on the floor along the wall. Two open black trash bags stand to one side.
3. `roll-plastic.webp`: Two gloved hands roll a cut piece of old plastic downward off the wall, between two strips. The side that faced the wall is on the inside of the roll. Bare block shows above.
4. `second-look.webp`: The bottom of the wall between two strips, plastic gone. A hand holds a yellow work light close to where the block meets the floor.
5. `bag-insulation.webp`: Two gloved hands lower a fluffy pink insulation batt into an open black trash bag. Beside it, an empty space between two strips shows bare block.
6. `stack-strips.webp`: A neat pile of old furring strips lying flat on the floor plastic. The nail points face down into the pile, none pointing up. One gloved hand lays the last strip on top.
7. `pull-nails.webp`: Close side view. A claw hammer grips a nail in the bare block wall. The hammer's head rests on a scrap block held flat against the wall. No strip left on the wall.

## Batch 3: after removal (5 pictures)

Save into `public/steps/basement-wall-prep/`.

1. `loose-glue.webp`: Close view of the bare wall with a few thin, dried, tan lines of old glue. A gloved hand with a putty knife lifts one loose flake. No dust in the air.
2. `fourth-look.webp`: Two hands hold up a phone to photograph the whole bare wall. A yellow tape measure hangs open down the wall. The phone screen shows the same wall.
3. `rain-check.webp`: The bare wall with a small window at the top, rain falling outside. A hand shines a yellow work light along the bottom of the wall, which is dry.
4. `last-look.webp`: The clean bare wall with two or three small, flat, slightly darker patched spots. One hand holds a yellow work light close to the wall. The other holds a phone showing a picture of the same wall.
5. `public/signs/damp-basement-wall.webp` (note the different folder): The bottom of a block wall with a large dark damp patch rising from the floor, a band of white chalky crust along its top edge, and a cluster of small black mold spots.

## Batch 4: warning sign and good/bad pairs (7 pictures)

1. `public/signs/cracked-basement-wall.webp`: A block wall seen at a slight angle so it clearly bulges inward at half height. A wide dark crack runs sideways along the bulge, and a second crack climbs the joints like stairs in one corner.

Save the rest into `public/compare/`. Within a pair, use the same view, size and position.

2. `basement-wall-prep-pry-good.webp`: Close side view. A pry bar lifts a furring strip, resting on a scrap block held flat against the wall. The block wall is undamaged.
3. `basement-wall-prep-pry-bad.webp`: The same view with no scrap block. The pry bar digs straight into the block wall, and a chunk has broken out, leaving a rough hole.
4. `basement-wall-prep-nail-good.webp`: Seen from the side, cut through: a block wall on the left with a pale blue foam sheet lying perfectly flat against it. No nail.
5. `basement-wall-prep-nail-bad.webp`: The same view, but a nail sticks out of the block and pushes the foam sheet away, leaving a clear empty gap between foam and wall.
6. `basement-wall-prep-foil-good.webp`: A foil square peeled halfway back from the wall. The block behind it is dry light gray and the back of the foil is clean.
7. `basement-wall-prep-foil-bad.webp`: The same view. The block behind the foil is a dark wet square and the back of the foil has large water drops.

## Batch 5: tools (8 pictures)

Save into `public/tools/`. Match `public/tools/wide-knife.webp`: one object, or the group named, centered on a plain `#f3ece0` background with a little empty margin. No hands. Recognizable at 56 px wide. Square 600x600 WebP under 40 KB.

1. `pry-bar.webp`: one flat dark gray steel pry bar with a curved end
2. `n95-gear.webp`: a white cup-shaped mask with two separate stretchy head straps, clear safety glasses and a pair of heavy yellow work gloves
3. `plastic-and-bags.webp`: a roll of clear plastic sheeting beside a roll of black trash bags
4. `foil-and-tape.webp`: a roll of aluminum foil with a short end pulled out, beside a roll of gray duct tape
5. `spray-bottle.webp`: a clear spray bottle of water with a yellow trigger
6. `hepa-vacuum.webp`: a small round shop vacuum with a hose, and one pleated white cylinder filter standing beside it
7. `masonry-patch.webp`: an open tub of gray paste with a blank label and a putty knife lying across it
8. `dehumidifier.webp`: a white upright portable dehumidifier with a front grille and a pull-out water bucket

## Batch 6: redos (5 pictures)

These replace pictures from the batches above. Overwrite the same files. Where a prompt here differs from the earlier one, follow this one. Follow "Rules for every batch".

1. `public/steps/basement-wall-prep/pry-strip.webp`: Keep the current picture's front view, strip, nail and two gloved hands. Change only the scrap block. It is now a flat, pale wood rectangle lying flat against the block wall like a tile, right next to the strip. The pry bar crosses in front of it, so the scrap block shows both above and below the bar and is clearly sandwiched between the bar and the wall. It must not look like a shelf under the bar.
2. `public/compare/basement-wall-prep-pry-good.webp`: The same fix as number 1. Keep everything else, including the view, size and position, matched to `public/compare/basement-wall-prep-pry-bad.webp`. Don't change the bad picture.
3. `public/steps/basement-wall-prep/tape-foil.webp`: Keep the current layout and hand. Change only the three squares, so they look like crinkled aluminum foil and not like windows or mirrors: a solid silver-gray clearly different from the wall, with many short crease lines like crumpled foil, and no long diagonal shine lines.
4. `public/steps/basement-wall-prep/last-look.webp`: Keep the current picture, with two changes. The work light runs on a battery, so remove the power cord completely. The wall on the phone screen shows no patched spots, because that photo was taken before patching.
5. `public/tools/n95-gear.webp`: Keep the glasses and gloves. Redraw the mask with its two stretchy straps attached to it: each strap is joined to the left and right edges of the mask and loops out behind it, one higher and one lower. No loose bands lying apart from the mask. Square 600x600 WebP under 40 KB.
