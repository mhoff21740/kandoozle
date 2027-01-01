# Picture prompts: Check a basement bedroom

16 pictures in 2 batches.

> **STOP after batch 1.** Tell Claude "batch 1 is done" and wait. Those 6 pictures set how the rest look, so they get checked first.

With Codex opened in this repo, ask for one batch at a time:

> Read `docs/bedroom-check-image-prompts.md`. Follow "Rules for every batch", then generate batch 1 only.

## Rules for every batch

- Look at `public/steps/foam-board-wall/seal-joints.webp`, `public/steps/foam-stud-wall/studs.webp` and `public/steps/hang-drywall/finished-wall.webp` first and match their style: flat instructional illustration, even dark ink outlines (`#2a2622`), flat fills, background `#f3ece0`, tape-measure yellow `#f2b705` for tool handles and gloves. No gradients, no cast shadows.
- No words, letters, numbers, check marks, crosses, logos or watermarks anywhere. Labels and papers are blank or show plain lines.
- Hands have five fingers. No faces. Where a prompt needs a whole person, show them from behind.
- Fill the frame with the one thing the prompt is about. It must be obvious on a small phone screen.
- Step pictures: landscape 1200x900 WebP under 150 KB. The compare and tool pictures have their own sizes.
- Save to the exact path given. Don't change any other file. When done, list the files saved and their sizes.

**Draw these the same way every time:**
- **The room:** a small basement room. Walls are plain medium-brown wood paneling with thin upright grooves. Light gray-brown plank floor. White flat ceiling.
- **The window:** white frame, about twice as tall as a hand-held level is long, its bottom edge about waist high. The lower half slides **up** to open. Green grass shows outside, level with the bottom of the window. When it is open, the lower half is clearly an empty hole with no glass.
- **Alarms:** small, round, white, with one button in the middle.
- **Never:** an air conditioner in the window, anything standing in front of the window (except in `clear-window.webp`), a stove inside the room, flames, mold or water.

## Batch 1: the test batch (6 pictures). STOP when these are done

Save into `public/steps/bedroom-check/`.

1. `words.webp`: The whole empty room seen from one corner. One wall has the closed window, the next has a plain door. One outlet low on each wall. A round alarm on the ceiling.
2. `clear-window.webp`: A person seen from behind slides a small dresser sideways, away from under the window. The window is wide open and the space in front of it is almost clear.
3. `measure-window.webp`: Close view of the window with its lower half raised. Two bare hands stretch a yellow tape measure side to side across the empty hole, touching the inside edges of the opening, not the outside of the frame.
4. `heat.webp`: Seen from inside the paneled room through its open doorway: in the main basement beyond stands a small black stove on a stone pad, with a black pipe going up. No flames. The stove is clearly outside the room.
5. `draw-room.webp`: A hand with a pencil draws a room seen from above on paper: a rectangle, a gap with a curved line for the door, a double line for the window, and small circles for outlets. A yellow tape measure lies beside it. No numbers.

Save into `public/steps/foam-stud-wall/`. First look at `studs.webp` in that folder and draw the same wall.

6. `batts.webp`: Front view of a 2x3 stud frame with blue foam board behind it. Two yellow-gloved hands press a fluffy pale pink batt with no paper on it into the space between two studs. The space to its left is already filled. The space to its right still shows blue foam.

## Redo (4 pictures)

Every other picture is approved: do not change any of them. Replace these 4 files at the same paths and sizes.

**How the tape measures the open hole:** the hole is the empty space where there is no glass and no white frame, only sky and grass. Draw the tape level, across the middle of the hole's height, not resting on the sill. The metal hook presses against the **inside** left edge of the hole. The yellow case is **completely inside the hole**, its back touching the inside right edge, with sky or grass showing above and below it. The hook, the tape and the case never cover any white frame, side track or sill.

**The window in all three window pictures:** the top half is one plain pane with no upright bar, like the window in `public/steps/bedroom-check/words.webp`.

1. `public/steps/bedroom-check/measure-window.webp`: Keep the current picture, but draw the tape as described above and the top half as one plain pane. Two bare hands hold the tape. Hands may overlap the frame.
2. `public/compare/bedroom-check-window-good.webp`: Keep the current picture, but draw the tape as described above and the top half as one plain pane. No hands.
3. `public/compare/bedroom-check-window-bad.webp`: Keep the current picture and its tape across the outside of the closed frame. Only remove the upright bar, so the top half is one plain pane. Same view, size and position as the good one.
4. `public/steps/bedroom-check/ceiling-height.webp`: Keep the same room and duct, but show the whole tape. The yellow tape case **sits on the floor**, clearly touching the planks. The tape runs straight up from it and its end touches the underside of the duct. One hand steadies the case on the floor.

Before saving, look at each picture and check it against its description. If the tape touches the white frame in picture 1 or 2, or doesn't reach the floor in picture 4, draw it again.

## Batch 2: everything else (10 pictures)

Save into `public/steps/bedroom-check/`.

1. `test-alarms.webp`: Close view of a round white alarm on a white ceiling. One finger presses its middle button. Small curved lines on both sides show that it is sounding.
2. `ceiling-height.webp`: A yellow tape measure runs straight up from the floor to the underside of a boxy metal duct that hangs below the ceiling. A hand holds the tape at the bottom.
3. `radon-test.webp`: A small round open tin sits on a small table in the middle of the room, away from the walls. The window behind it is shut.
4. `wall-loads.webp`: A hand holds a work light that shines up at the line where a paneled wall meets the ceiling. A wooden shelf with two boxes is fixed to the wall below.
5. `old-materials.webp`: A person seen from behind in a white protective suit with the hood up, mask straps showing and gloves on. They hold a small clear bag and tweezers with a tiny sample beside a paneled wall. Plastic sheeting covers the floor.
6. `ready-to-sleep.webp`: The same room finished: smooth painted pale walls, a made bed against the wall away from the window, the window open with nothing in front of it, and a round alarm on the ceiling.

Save into `public/compare/`, landscape 1200x900 WebP under 150 KB. Same view, size and position in both.

7. `bedroom-check-window-good.webp`: The window with its lower half raised. A yellow tape measure stretches side to side across the empty hole, exactly as described under Redo. The top half is one plain pane.
8. `bedroom-check-window-bad.webp`: The same window fully closed. The tape measure stretches across the outside of the whole white frame, over the glass.

Save into `public/tools/`. Match `public/tools/wide-knife.webp`: one object, or the group named, centered on a plain `#f3ece0` background with a little empty margin. No hands. Recognizable at 56 px wide. Square 600x600 WebP under 40 KB.

9. `alarms.webp`: two small white alarms side by side, one round and one a rounded rectangle, each with one button
10. `radon-kit.webp`: a small round open tin beside its lid and a blank envelope
