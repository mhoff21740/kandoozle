# Picture prompts: Prime and paint new drywall

27 pictures in 4 batches.

> **STOP after batch 1.** Tell Claude "batch 1 is done" and wait. Those 6 pictures set how everything else looks, so they get checked first. After that, batches 2 to 4 can be run one after another without stopping.

With Codex opened in this repo, ask for one batch at a time:

> Read `docs/paint-drywall-image-prompts.md`. Follow "Rules for every batch", then generate batch 1 only.

## Rules for every batch

- Look at `public/steps/tape-drywall/ready-for-primer.webp`, `public/steps/tape-drywall/light-check.webp` and `public/steps/tape-drywall/room.webp` first and match their style: flat instructional illustration, even dark ink outlines (`#2a2622`), flat fills, background `#f3ece0`, tape-measure yellow `#f2b705` for tool handles. No gradients, no cast shadows.
- No words, letters, numbers, check marks, crosses, logos or watermarks anywhere. Cans, buckets and boxes have blank labels.
- Hands have five fingers. No faces. Where a prompt needs a whole person, show them from behind.
- Fill the frame with the one thing the prompt is about. It must be obvious on a small phone screen.
- Batches 1 to 3: landscape 1200x900 WebP under 150 KB. Batch 4 has its own size.
- Save to the exact path given. Don't change any other file. When done, list the files saved and their sizes.

**Draw these the same way every time:**
- **Bare wall:** warm light gray drywall with wide, pale, off-white bands over the seams and small pale spots over the screws.
- **Primer:** clean bright white. Primed parts hide the pale bands completely.
- **Paint:** soft sage green (`#a9bfa0`). Never use green for primer or for the bare wall.
- **Brush:** a flat brush with its bristles cut at a slant, and a yellow handle.
- **Roller:** a wide, short-fluff roller cover on a metal frame with a yellow handle.
- **Painter's tape:** blue.
- **Outlet openings:** covered with blue tape in every picture, except `finish.webp`.
- **Never:** paint on the ceiling, a person on a chair, bucket or the top of a stool, bare wires, or a person painting without a covered floor when the floor shows.

## Batch 1: the test batch (6 pictures). STOP when these are done

Save into `public/steps/paint-drywall/`.

1. `words.webp`: A bare wall seen from the front. On a cloth on the floor in front of it: the slanted brush, the roller, a paint tray and two blank cans, one open showing white and one open showing sage green.
2. `cut-in-primer.webp`: Close view of the top of a bare wall where it meets a plain ceiling. A hand draws the slanted brush sideways, leaving a neat white band about as wide as a hand is across, just below the ceiling line. The rest of the wall is bare.
3. `roll-primer.webp`: A bare wall, half covered. A roller moves downward and leaves white primer that slightly overlaps the white row beside it. The pale seam bands show only on the part not yet primed. A white band already runs along the top edge.
4. `cut-in-paint.webp`: An all-white primed wall at an inside corner. A hand draws the slanted brush downward, leaving a sage green band along the corner. Only this one wall has any green on it.
5. `roll-paint.webp`: The same white wall with a fresh, shiny sage green band along the corner and the top. A roller rolls sage green right into the wet band, so the two join with no line between them.
6. `fresh-air.webp`: A room with a bare wall and two open windows. A square box fan is fixed firmly in one window opening, blowing outdoors. A few curved lines show air coming in through the empty window, crossing the room and going out through the fan.

## Redo (8 pictures)

Keep everything not mentioned the same as in the picture already there, and save over it.

In `public/steps/paint-drywall/`:

1. `cut-in-primer.webp`: The dots down the wall are small, pale, off-white filled spots, never gray or dark. The fresh white band is solid white, with no dots showing through it.
2. `roll-primer.webp`: Take out the black line under the white band at the top. The band and the rolled white primer run together as one solid white area.
3. `choose-paint.webp`: Every can is closed with a flat lid, including the one in the hand. No paint shows.
4. `check-primer.webp`: Make the bump on the white wall much bigger: a smooth raised lump about as wide as two fingertips, with a clear soft gray shadow on the side away from the light. It must be easy to see on a phone.

In `public/compare/`:

5. `paint-drywall-primer-bad.webp`: Not an even grid. Show only drywall seams: one level band all the way across the middle, one upright band above it left of center, and one upright band below it right of center. The bands are slightly darker and duller than the wall, with soft edges.
6. `paint-drywall-edge-bad.webp`: No black outlines around the dark band. The band along the corner and the ceiling is the same green, only a little darker, with a slightly uneven edge, so it looks like paint and not like wood trim.

In `public/tools/` (600x600 WebP under 40 KB):

7. `angled-brush.webp`: The bristles must look like bristles, not a solid blade: tan, with many thin dark lines running down to the slanted tips. No green.
8. `bucket-and-sponge.webp`: Two buckets side by side, not one. Keep the sponge and the roll of clear wrap in front.

## Batch 2: the other steps (9 pictures)

Save into `public/steps/paint-drywall/`.

1. `plan.webp`: Three equal panels side by side showing the same wall. Left: bare with pale seam bands. Middle: all white. Right: evenly sage green.
2. `choose-paint.webp`: A hand lifts one plain paint can by its handle from a shelf of plain cans. A small fan of blank color cards lies on the shelf.
3. `measure.webp`: Two hands stretch a yellow tape measure level along the bottom of a bare wall, from corner to corner. No numbers on the tape.
4. `room-ready.webp`: A canvas drop cloth lies flat over the floor right up to a bare wall. A sturdy two-step stool stands level on it. The room is otherwise empty.
5. `tape-edges.webp`: Close view: a thumb presses a strip of blue tape down flat along the edge of a white door frame, beside a bare wall. The tape is on the frame, not on the wall.
6. `check-primer.webp`: An all-white wall. A hand holds a battery work light close to the wall, shining along it. One small bump throws a small shadow, and a finger of the other hand points to it.
7. `second-coat.webp`: A wall already sage green but uneven, with thin, paler patches. A roller moves down it and leaves a solid, even sage green row.
8. `clean-up.webp`: Close view: a hand slowly pulls blue tape back from the edge of a door frame, folding it back on itself at an angle. The sage green edge left behind on the wall is straight and clean.
9. `finish.webp`: An even sage green wall. One hand holds a white outlet cover plate flat over an outlet while the other turns the center screw with a yellow-handled screwdriver.

## Batch 3: good/bad pairs (6 pictures)

Save into `public/compare/`. Within a pair, use the same view, size and position.

1. `paint-drywall-primer-good.webp`: Front view of a sage green wall in one even color.
2. `paint-drywall-primer-bad.webp`: The same view, but wide, duller and darker green bands show where the seams are, both upright and level.
3. `paint-drywall-edge-good.webp`: A sage green wall where it meets a corner and a plain ceiling. The color is even right to the edges.
4. `paint-drywall-edge-bad.webp`: The same view, but a clearly darker green band about as wide as a hand is across runs along the corner and the top, like a picture frame.
5. `paint-drywall-coat-good.webp`: Close view of smooth, even sage green paint on a wall.
6. `paint-drywall-coat-bad.webp`: The same view with thick paint and several long drips running down, each ending in a round blob.

## Batch 4: tools (6 pictures)

Save into `public/tools/`. Match `public/tools/wide-knife.webp`: one object, or the group named, centered on a plain `#f3ece0` background with a little empty margin. No hands. Recognizable at 56 px wide. Square 600x600 WebP under 40 KB.

1. `angled-brush.webp`: a flat paint brush with bristles cut at a slant and a yellow handle
2. `paint-roller.webp`: a paint roller with a fluffy white cover and a yellow handle, beside a long pole
3. `paint-tray.webp`: a sloped paint tray with a little white paint in its deep end, and a wooden stir stick
4. `drop-cloth.webp`: a neatly folded tan canvas cloth with one corner turned back
5. `box-fan.webp`: a square box fan seen from the front, slightly from one side
6. `bucket-and-sponge.webp`: two small plain buckets, a yellow sponge and a roll of clear plastic wrap
