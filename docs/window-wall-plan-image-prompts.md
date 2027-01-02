# Picture prompts: Plan a wall around a basement window

3 pictures in 1 batch.

> **Don't draw these yet.** A contractor or carpenter reads the guide's wording first. Their answers may change what the pictures show.

When that's done, with Codex opened in this repo:

> Read `docs/window-wall-plan-image-prompts.md`. Follow "Rules for every batch", then generate batch 1.

## Rules for every batch

- Look at `public/steps/bedroom-check/clear-window.webp`, `public/steps/foam-board-wall/rest-of-boards.webp` and `public/steps/foam-stud-wall/studs.webp` first and match their style: flat instructional illustration, even dark ink outlines (`#2a2622`), flat fills, background `#f3ece0`, yellow `#f2b705` for gloves and tool handles. No gradients, no cast shadows.
- No words, letters, numbers, check marks, crosses, arrows, logos or watermarks anywhere.
- No faces. Show whole people from behind. Hands have five fingers.
- Fill the frame with the one thing the prompt is about. It must be obvious on a small phone screen.
- Landscape 1200x900 WebP under 150 KB, saved into `public/steps/window-wall-plan/`.
- Don't change any other file. When done, list the files saved and their sizes.

**Draw these the same way every time:**
- **Wall:** big gray concrete blocks with lighter joints, seen from the front.
- **Window:** one white double-hung window, high on the wall, set a little back into the block.
- **Window part:** the strip of wall from floor to ceiling that holds the window, a little wider than the window on each side.
- **Foam:** stiff blue boards. **Strips:** flat, pale wood.
- **The room:** light gray-brown plank floor, flat white ceiling.
- **Never:** studs, strips, boards or foam crossing the window, outlets, cables, pipes, mold or water.

## Batch 1 (3 pictures)

1. `window-part.webp`: Front view of a whole basement block wall with one window. The window part is shaded a soft yellow from floor to ceiling, including above and below the window. The wall on each side is plain gray block. No people.
2. `leave-alone.webp`: The same wall, now bare block on both sides. Only the white trim around the window and a few short pale strips touching the trim are left. Old strips lie in a neat flat pile on the floor, well away from the window. No people.
3. `short-walls.webp`: The same wall with the window part finished in plain white drywall and new white window trim. A person seen from behind, in gloves and long sleeves, presses a blue foam board against the bare block on one side. The other side already has blue foam. The window is completely clear.

## After they're drawn

Tell Claude. The guide still uses stand-in pictures for steps 1, 7 and 9, and those three need switching to the new files with new descriptions.
