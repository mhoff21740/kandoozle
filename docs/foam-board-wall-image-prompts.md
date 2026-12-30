# Picture prompts: Put up continuous foam board

24 pictures in 4 batches.

> **STOP after batch 1.** Tell Claude "batch 1 is done" and wait. Those 6 pictures set how everything else looks, so they get checked first. After that, batches 2 to 4 can be run one after another without stopping.

With Codex opened in this repo, ask for one batch at a time:

> Read `docs/foam-board-wall-image-prompts.md`. Follow "Rules for every batch", then generate batch 1 only.

## Rules for every batch

- Look at `public/steps/basement-wall-prep/fourth-look.webp`, `public/steps/insulate-wall/furring-words.webp` and `public/steps/hang-drywall/finished-wall.webp` first and match their style: flat instructional illustration, even dark ink outlines (`#2a2622`), flat fills, background `#f3ece0`, tape-measure yellow `#f2b705` for tool handles and gloves. No gradients, no cast shadows.
- No words, letters, numbers, check marks, crosses, logos or watermarks anywhere. Boards, boxes, bottles and tubes have blank labels.
- Hands have five fingers. No faces. Where a prompt needs a whole person, show them from behind.
- Fill the frame with the one thing the prompt is about. It must be obvious on a small phone screen.
- Batches 1 to 3: landscape 1200x900 WebP under 150 KB. Batch 4 has its own size.
- Save to the exact path given. Don't change any other file. When done, list the files saved and their sizes.

**Draw these the same way every time:**
- **Wall:** light gray concrete block with thin darker gray joints and a gray concrete floor. Clean, dry and unpainted.
- **Foam board:** a flat, stiff, pale blue sheet, a little thinner than a hand is wide, with straight edges. Each board is tall and upright, running from floor to ceiling, about three blocks wide. It lies flat against the block with no space behind it.
- **Strips:** flat, narrow strips of tan wood, much thinner than a wall stud, running straight up and down on the room side of the foam. Never between the foam and the block. Each strip stops a finger's width above the floor, and blue foam shows in that gap. A strip over a joint is centered on it and hides it completely, unless the prompt says otherwise. The one exception is `cut-and-mark-strips.webp`, where a strip stands against bare block before any foam is up.
- **Sealant:** a thin, smooth white line.
- **Screw:** a blue masonry screw with a flat head that ends level with the wood, never a raised six-sided head.
- **Order from the wall to the room, always:** block, then foam, then strip.
- **No plastic sheeting, outlets or cables** in any picture.

## Batch 1: the test batch (6 pictures). STOP when these are done

Save into `public/steps/foam-board-wall/`.

1. `words.webp`: A whole basement wall seen from the front. The left half is covered by two blue foam boards with white sealant on the joint between them, and three upright tan strips on top of the foam: one close to the corner, one halfway across the first board and one over the joint. The right half is still bare block.
2. `glue-first-board.webp`: Two yellow-gloved hands press the first blue foam board flat against the block wall, tight in the left corner. The rest of the wall is bare block. No strips.
3. `seal-joints.webp`: Close view of the joint between two foam boards. A gloved hand holds a caulk gun with a yellow handle and runs a smooth white line down the joint. The part above is sealed, the part below is still open. No strips.
4. `test-hole.webp`: Seen from the side, cut through so the layers show from left to right: thick gray block, blue foam, thin tan strip. The foam and strip are short scraps, so bare block shows above and below them. A drill at the right holds a long thin bit that passes straight and level through the strip and the foam and a short way into the block. A band of blue tape is wrapped around the bit and just touches the face of the strip.
5. `put-up-strips.webp`: Two people seen from behind at a wall covered in blue foam boards. One holds a long tan strip upright, centered over a sealed joint. The other drives a screw through it with a drill. Two finished strips stand to the left.
6. `check-strips.webp`: Front view of a blue foam wall with four upright tan strips, evenly spaced. Two gloved hands hold a long straight yellow board sideways across the front of all the strips.

## Batch 1 redo (2 pictures)

Replace these two files in `public/steps/foam-board-wall/`. The other four from batch 1 are approved: don't change them, and match their colors and line weight.

1. `words.webp`: Keep the current layout, with three changes. The third strip sits exactly over the joint between the two foam boards, with its middle on the joint, so the strip hides the joint and its white sealant completely. No white line shows beside any strip. The first strip stands a little way out from the left corner, with a narrow band of blue foam showing between it and the corner. Below each strip, the small gap above the floor shows blue foam, not a white block.
2. `put-up-strips.webp`: Two people seen from behind at a wall covered in blue foam boards. The person on the left holds a long tan strip upright, with one hand near its top and one hand low down, both far from the drill. The person on the right stands directly in front of the strip and holds the drill with both hands, pointing straight ahead into the wall, so the drill is seen from behind and its bit is hidden. The drill never points sideways along the wall. Both people have bare hands with no gloves, ear muffs, and the straps of a mask and safety glasses showing around the back of the head. Two finished strips with blue screws stand to the left. Every strip hides the joint behind it, so no white line shows beside a strip. Below each strip, the small gap above the floor shows blue foam.

## Batch 2: the other steps (10 pictures)

Save into `public/steps/foam-board-wall/`.

1. `call-office.webp`: Match the view in `public/steps/basement-wall-prep/call-office.webp` (two hands, a phone, a notepad with plain wavy lines), but the wall behind is bare block with no strips and no plastic.
2. `buy-everything.webp`: On a dry basement floor in front of bare block: a stack of blue foam boards, a stack of white drywall sheets lying flat on wood scraps, a bundle of tan strips, two blank tubes and an open blank box of blue screws.
3. `get-ready.webp`: A person seen from behind in long sleeves, yellow gloves and safety glasses (the strap shows around the back of the head), facing a bare block wall. The floor is clear. High on the wall is a small open basement window. No fan.
4. `plan-boards.webp`: A sheet of paper on a table with a pencil sketch of a wide wall divided by upright lines into four equal tall boards. A yellow tape measure and a pencil lie beside it. No numbers.
5. `plan-strips.webp`: A bare block wall. Short pieces of blue tape mark evenly spaced spots on the floor, each reaching from the wall out into the room. The first piece is close to the left corner. A yellow tape measure stands open from the floor up the wall. No ceiling, no hands, no strips.
6. `rest-of-boards.webp`: Two yellow-gloved hands slide a second blue foam board sideways, tight against the first board already on the block wall. A thin gap between them is just closing. No strips.
7. `let-set.webp`: One flat yellow-gloved hand presses on a wall fully covered in blue foam boards, with white sealant on every joint and along the floor. No strips.
8. `cover-foam.webp`: Two people seen from behind lift a white drywall sheet, long side level, onto the upper part of a wall of upright tan strips over blue foam.
9. `cut-and-mark-strips.webp`: A bare block wall with no foam. One tan strip stands upright against the block, on a small white spacer on the floor. A yellow-gloved hand holds a pencil and draws a short line across the strip, level with the middle of a block. Two more pencil lines are already on the strip higher up, and a plain arrow pointing up is drawn near its top. Another cut strip lies flat on the floor.
10. `cut-foam.webp`: A blue foam board lies flat on a table. One yellow-gloved hand holds a long straightedge on it, and the other runs a utility knife with a yellow handle along the edge, leaving a cut line. Behind the table is bare block wall: no strips and no foam on it.

## Batch 2 redo (3 pictures)

Replace these three files in `public/steps/foam-board-wall/`. Every other picture is approved: don't change any of them.

1. `cut-and-mark-strips.webp`: Keep the current picture, with these changes. Every pencil line on the strip is level with the exact middle of a block's height, halfway between the joint above that row and the joint below it. No line is ever level with a joint. The lines are on every other row: count the rows from the top, and put one line on row 2, one on row 4 and one on row 6. The hand and pencil are drawing the line on row 6. The top of the strip is level with the top of the wall and doesn't stick up past it.
2. `cut-foam.webp`: Keep the current view, with these changes. There is one cut line only, and it runs tight along the far edge of the straightedge for its whole length, in the same direction. The knife blade touches that edge. The hand holding the straightedge lies completely on the near side: its fingertips stop in the middle of the straightedge and never reach over the edge where the knife runs.
3. `cover-foam.webp`: Keep the current picture, with one change. The white drywall sheet is wider, so each end stops exactly on the middle of the outer strip: half of that strip's width is behind the sheet, and the other half shows beside it. The sheet lies on the front of the strips, never between them.

## Batch 3: good/bad pairs (6 pictures)

Save into `public/compare/`. Within a pair, use the same view, size and position.

1. `foam-board-wall-joint-good.webp`: Close front view. Two blue foam boards meet tightly, with a smooth white line of sealant covering the whole joint.
2. `foam-board-wall-joint-bad.webp`: The same view with no sealant. A clear open gap between the boards, about a finger wide, shows gray block behind.
3. `foam-board-wall-strip-good.webp`: Front view of two foam boards. A tan strip runs straight down over the joint, hiding it except for a short piece of joint showing above the strip's top end, in line with its middle.
4. `foam-board-wall-strip-bad.webp`: The same view, but the strip is a hand's width to the right of the joint. The whole joint shows, with nothing over it.
5. `foam-board-wall-screw-good.webp`: Seen from the side, cut through, left to right: block, blue foam, tan strip. The strip is straight and flat on the foam. A blue screw passes through the strip and the foam and ends a short way inside the block.
6. `foam-board-wall-screw-bad.webp`: The same view, but the screw is driven too far. The strip is bent inward at the screw and has sunk into the foam, which is clearly crushed around it.

## Batch 4: tools (2 pictures)

Save into `public/tools/`. Match `public/tools/wide-knife.webp`: one object, or the group named, centered on a plain `#f3ece0` background with a little empty margin. No hands. Recognizable at 56 px wide. Square 600x600 WebP under 40 KB.

1. `wood-strips.webp`: a small bundle of four long, flat, narrow tan wood strips lying at an angle, tied with a yellow band, with a hand saw with a yellow handle in front
2. `flat-head-masonry-screws.webp`: a yellow hammer drill with a long thin bit, beside three large blue masonry screws. Each screw has a flat, cone-shaped head with a star-shaped socket in its top, never a raised six-sided head
