# Picture prompts: Take off old paneling

8 pictures in 2 batches.

> **STOP after batch 1.** Tell Claude "paneling batch 1 is done" and wait. Those 4 pictures get checked before the rest are drawn.

With Codex opened in this repo, ask for one batch at a time:

> Read `docs/paneling-removal-image-prompts.md`. Follow "Rules for every batch", then generate batch 1 only.

## Rules for every batch

- Look at `public/steps/bedroom-check/clear-window.webp`, `public/steps/bedroom-check/wall-loads.webp`, `public/steps/basement-wall-prep/stack-strips.webp` and `public/steps/foam-stud-wall/studs.webp` first and match their style: flat instructional illustration, even dark ink outlines (`#2a2622`), flat fills, background `#f3ece0`, yellow `#f2b705` for gloves and tool handles. No gradients, no cast shadows.
- No words, letters, numbers, check marks, crosses, arrows, logos or watermarks anywhere.
- Hands have five fingers and wear yellow gloves, unless the prompt says otherwise. No faces. Show whole people from behind.
- Fill the frame with the one thing the prompt is about. It must be obvious on a small phone screen.
- Landscape 1200x900 WebP under 150 KB, saved into `public/steps/paneling-removal/`.
- Don't change any other file. When done, list the files saved and their sizes.

**Draw these the same way every time:**
- **Paneling:** thin medium-brown wood with thin upright grooves. Seen from the edge, it is thinner than a finger.
- **Trim:** a narrow white strip of wood along the edge of the paneling.
- **Furring strips:** flat, pale wood strips, much thinner than studs.
- **Studs:** upright pale wood boards, deep from front to back, with an empty space between each pair.
- **Block wall:** big gray concrete blocks with lighter joints.
- **Scrap block:** a small, plain, flat piece of pale wood, always between the metal tool and the wall.
- **The room:** light gray-brown plank floor, flat white ceiling.
- **Never:** a window in the wall being worked on, outlets, cables, pipes, insulation, mold, water or old drywall.

## Batch 1: the test batch (4 pictures). STOP when these are done

1. `words.webp`: The corner of a room where two walls meet, cut away to show what is behind the paneling. Left wall, from front to back: white trim, paneling, flat furring strips, gray block wall. Right wall, from front to back: white trim, paneling, upright studs with empty spaces between them. Each layer stops short of the one behind it, like steps, so every layer can be seen. No people.
2. `trim.webp`: Close view of the top of a paneled wall, where it meets the white ceiling. Two gloved hands use a flat pry bar to lift the white trim along the top, which has come about an inch away from the wall. The pry bar rests on the scrap block, and the scrap block lies flat on the paneling.
3. `first-look.webp`: Close view of the edge of one paneling sheet in the middle of a wall. One gloved hand holds that edge about an inch away from the wall. The other hand holds a small work light that shines into the narrow gap. All fingers stay on the front and the very edge of the sheet: none reach into the gap. The rest of the paneling is still on the wall.
4. `strips-on-studs.webp`: Front view of an open wall of three upright studs. A flat furring strip runs sideways across the **front** of the studs, and a gloved hand with a flat pry bar lifts one end of it away from the front of a stud, with the scrap block behind the bar. Lower down, a short, thick piece of wood sits **between** two studs, filling the space from one to the other. Nothing touches that piece. The two must look clearly different: the strip lies on top of the studs, and the short piece is set in between them.

## Batch 2: everything else (4 pictures)

1. `take-off.webp`: Two people seen from behind, in gloves, long sleeves and sturdy boots, with mask straps showing. They ease one large loose sheet of paneling away from a wall, one person at each side edge. Bare upright studs show where the sheet came from. The paneling next to it is still on the wall.
2. `stud-nails.webp`: Close view of one upright stud. A gloved hand holds a hammer whose claw hooks a nail sticking out of the front of the stud. The hammer head rests on the scrap block, which lies flat against the stud.
3. `what-found.webp`: Two open walls side by side, split down the middle of the picture. Left: a gray block wall with flat furring strips on it. Right: bare upright studs with empty spaces between them. No people and no tools.
4. `leave-safe.webp`: A tidy room with one wall open to bare, upright studs. The floor is clear and clean. A yellow tape measure is stretched across the studs. In front, two bare hands hold a phone that shows a small picture of that same wall. No numbers on the tape.
