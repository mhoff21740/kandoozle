# Picture prompts: Foam board and a 2x3 wall

24 pictures in 4 batches.

> **STOP after batch 1.** Tell Claude "batch 1 is done" and wait. Those 6 pictures set how everything else looks, so they get checked first. After that, batches 2 to 4 can be run one after another without stopping.

With Codex opened in this repo, ask for one batch at a time:

> Read `docs/foam-stud-wall-image-prompts.md`. Follow "Rules for every batch", then generate batch 1 only.

## Rules for every batch

- Look at `public/steps/foam-board-wall/seal-joints.webp`, `public/steps/foam-board-wall/glue-first-board.webp` and `public/steps/hang-drywall/finished-wall.webp` first and match their style: flat instructional illustration, even dark ink outlines (`#2a2622`), flat fills, background `#f3ece0`, tape-measure yellow `#f2b705` for tool handles and gloves. No gradients, no cast shadows.
- No words, letters, numbers, check marks, crosses, logos or watermarks anywhere. Boards, boxes and tubes have blank labels.
- Hands have five fingers. No faces. Where a prompt needs a whole person, show them from behind.
- Fill the frame with the one thing the prompt is about. It must be obvious on a small phone screen.
- Batches 1 to 3: landscape 1200x900 WebP under 150 KB. Batch 4 has its own size.
- Save to the exact path given. Don't change any other file. When done, list the files saved and their sizes.

**Draw these the same way every time:**
- **Wall:** light gray concrete block with thin darker gray joints and a gray concrete floor. Clean, dry and unpainted.
- **Ceiling:** open, with tan wood joists showing. No finished ceiling.
- **Foam board:** a flat, stiff, pale blue sheet, tall and upright, flat against the block with no space behind it. White sealant lines on every joint.
- **Frame:** thin tan wood boards in front of the foam. One board lies flat along the floor (the bottom plate), one along the underside of the joists (the top plate), and upright boards (studs) stand between them, evenly spaced, showing their narrow edge to the viewer. No stud is pressed into the foam.
- **Bottom plate:** always a greenish tan, so it looks like treated wood. Studs and top plate are plain tan.
- **Brackets:** small gray metal L-shapes on the side of a stud, where it meets a plate. Never on the front edge of a stud.
- **Order from the wall to the room, always:** block, then foam, then frame.
- **Never:** a stud leaning (except in the one "bad" picture), untreated plain wood lying on concrete (except in the one "bad" picture), a drill held at a slant to the surface it drills, a screw through the foam, plastic sheeting.
- Cables and electrical boxes appear **only** in `electrician.webp`.

## Batch 1: the test batch (6 pictures). STOP when these are done

Save into `public/steps/foam-stud-wall/`.

1. `words.webp`: A whole basement wall seen from the front, slightly from one side. Blue foam covers the block. In front stands a finished frame: greenish bottom plate, plain top plate under the joists, and evenly spaced studs with small gray brackets.
2. `test-hole-floor.webp`: A person seen from behind, kneeling on the concrete floor in front of bare block, with a mask strap, glasses strap and ear muffs showing, and bare hands. They drill straight down through a short greenish board lying flat on the floor. A band of blue tape is wrapped around the long bit. A second person's two bare hands hold the far end of the board, well away from the bit.
3. `mark-frame.webp`: Blue foam wall. On the floor in front, a straight blue chalk line runs parallel to the wall, a short way out from the foam. Two hands hold a long straight board upright on the line with a yellow level against it, its top reaching a joist.
4. `top-plate.webp`: Blue foam wall with open joists. A white strip of drywall is fixed flat under the joists. Two people seen from behind: one holds a long plain board flat up against that strip with both hands, the other drives a screw straight up through the board with a drill. Both wear safety glasses, shown by the strap.
5. `studs.webp`: Blue foam wall, greenish bottom plate and top plate in place, two studs already standing. Two hands hold a third stud upright with a yellow level flat against its side. A gray bracket joins its foot to the bottom plate on the stud's side.
6. `fireblocking.webp`: Close view from one side of the frame. A tall white strip of drywall is screwed to the wide side of one stud and reaches back to touch the blue foam, closing the space from floor to top plate. One yellow-gloved hand drives a screw into it.

## Batch 2: the other steps (6 pictures)

Save into `public/steps/foam-stud-wall/`.

1. `measure.webp`: A sheet of paper on a table with a simple front drawing of a frame: a top line, a bottom line, evenly spaced upright lines and two small squares for outlets. A yellow tape measure and a pencil lie beside it. No numbers.
2. `buy-everything.webp`: On a dry basement floor in front of bare block: a stack of blue foam boards, a stack of white drywall sheets lying flat on wood scraps, a bundle of thin plain boards, a few greenish boards, blank boxes of screws and a few small gray brackets.
3. `bottom-plate.webp`: A person seen from behind, kneeling with ear muffs, mask strap and glasses strap, bare hands. They drive a blue screw with a drill pointing straight down into a greenish board that lies flat on the floor in front of the blue foam wall. A top plate is already up under the joists. No studs.
4. `check-frame.webp`: Front view of the finished frame over blue foam. Two yellow-gloved hands hold a long straight yellow board sideways across the front of several studs, touching all of them.
5. `electrician.webp`: A person seen from behind in work clothes runs a yellow cable sideways through round holes in the middle of the studs to a blue electrical box fixed on one stud. A small flat steel plate covers the front edge of a stud where the cable passes.
6. `cover-frame.webp`: Two people seen from behind lift a white drywall sheet, long side level, onto the upper part of the frame. Blue foam shows between the studs below it, with nothing in the spaces. A small gap shows between the lower studs' drywall line and the floor.

## Batch 3: good/bad pairs (6 pictures)

Save into `public/compare/`. Within a pair, use the same view, size and position.

1. `foam-stud-wall-stud-good.webp`: Close front view of one upright stud against blue foam with a yellow level held on it. The bubble sits exactly between the two lines of the level's glass.
2. `foam-stud-wall-stud-bad.webp`: The same view, but the stud leans clearly to one side and the bubble sits off to one side of the lines.
3. `foam-stud-wall-plate-good.webp`: Close side view: a clean greenish board lies flat on the gray concrete floor, with a flat screw head level with its top.
4. `foam-stud-wall-plate-bad.webp`: The same view with a plain board instead, dark and stained along its bottom half, with black mold spots and a split.
5. `foam-stud-wall-gap-good.webp`: Seen from the side, cut through: block, blue foam, then the top plate under a joist. A white strip of drywall sits between the joist and the plate and runs back to the block, covering the foam's top edge completely.
6. `foam-stud-wall-gap-bad.webp`: The same view with no white strip. An open gap shows between the top plate and the foam, leading up past the foam's top edge.

## Batch 4: tools (6 pictures)

Save into `public/tools/`. Match `public/tools/wide-knife.webp`: one object, or the group named, centered on a plain `#f3ece0` background with a little empty margin. No hands. Recognizable at 56 px wide. Square 600x600 WebP under 40 KB.

1. `wood-2x3.webp`: a small stack of thick straight plain boards, with one greenish board on top
2. `angle-brackets.webp`: three small gray metal L-shaped brackets with holes, beside a few short screws
3. `floor-concrete-screws.webp`: a yellow hammer drill with a long thin bit, beside three blue concrete screws with flat heads
4. `construction-screws.webp`: a yellow drill driver beside three long tan-gold wood screws
5. `hand-saw.webp`: a hand saw with a yellow handle
6. `chalk-line.webp`: a yellow chalk line reel with a short blue string pulled out, beside a pointed metal plumb weight on a string

## Redo (5 pictures)

Replace only these files. Every other picture is approved: don't change any of them.

> Read `docs/foam-stud-wall-image-prompts.md`. Follow "Rules for every batch", then generate the Redo pictures only.

**How every level looks:** the little glass tube lies **across** the level, side to side, never up and down. It is wider than it is tall, with two short upright lines near its middle and one bubble. A level held upright has one such tube.

1. `public/compare/foam-stud-wall-stud-good.webp`: Keep the current picture, but change the glass tube so it lies side to side across the level, with the bubble exactly between the two upright lines.
2. `public/compare/foam-stud-wall-stud-bad.webp`: The same leaning stud and level as now, with the tube side to side across the level and the bubble clearly off to one end, outside the two lines.
3. `public/steps/foam-stud-wall/mark-frame.webp`: Keep the current picture, but give the level one side-to-side tube with its bubble in the middle, in place of the three up-and-down tubes.
4. `public/steps/foam-stud-wall/studs.webp`: Keep the current picture, with the same one change to the level.
5. `public/steps/foam-stud-wall/fireblocking.webp`: A close view of one stud, seen from slightly to one side so both its narrow front edge and its wide side show clearly. The stud is plain tan wood, standing on the greenish bottom plate and reaching the top plate. A white strip of drywall lies flat against the stud's wide side. It reaches from the blue foam behind to the stud's front edge, and runs from the bottom plate to the top plate, closing that space. The stud's tan front edge stays fully visible beside the strip. One yellow-gloved hand holds a drill driver level, driving a screw sideways through the strip into the wide side of the stud. No screw goes toward or into the foam.

## Optional touch-ups (2 pictures)

1. `public/compare/foam-stud-wall-stud-bad.webp`: Keep everything, but move the bubble to the left end of the tube. The stud's top leans right, so the left end of the tube is the higher one, and a bubble rises to the higher end.
2. `public/steps/foam-stud-wall/studs.webp`: Keep everything, but draw the level as one smooth straight yellow bar. Remove the odd step in its edges around the glass tube.
