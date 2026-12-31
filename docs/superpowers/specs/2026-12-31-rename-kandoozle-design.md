# Design and plan: rename the app to Kandoozle

## Context
"nofeardiy" was only ever a working name: the first design (December 15) says "app name still to be decided". "No fear" can also sound like "ignore the danger", while the app's most important answer is Stop. You wanted a creative, memorable, made-up name that feels like "I can do this", and chose **Kandoozle** ("can do" plus "doozy"). You also chose to change the web address now, while few people have the link.

Today the name shows only in the browser tab and the web address, so the new name also needs a place on the screen.

## Step 1: merge the picture first (you asked for this)
Merge `fill-gap-picture` into `main`, push it, and check that the new picture is live. This finishes before any name work starts.

## Step 2: the name change
**What the reader will see**
- **Kandoozle** at the top left of every screen, in the row that already holds "Use dark mode". Tapping it goes to the home screen. The page gets no longer.
- "Kandoozle" in the browser tab.
- The home screen keeps "Should you try it yourself?" as its heading.

**My calls (tell me if any are wrong)**
- **I left out the "You probably can" line from the preview.** It answers before the safety questions have been asked.
- **Name in plain text, no logo yet.** A logo or mascot can be its own small job.
- **The hidden storage labels keep the old name** (`nofeardiy-app:progress`, `:passed`, `:theme`). Readers never see them, and changing them would erase everyone's saved ticks.
- **Old design notes keep the old name**, because they're a record of what was decided then.
- **The folder on your computer keeps its name**, so Codex, VS Code and my notes keep working.

**Files** (branch `rename-kandoozle`, tests first)
- `src/main.ts`: add the name link to the header, before `themeButton()`, using the existing `element` helper.
- `src/style.css`: the header becomes a row with the name on the left and the button on the right. The name uses the existing `--display` font and is at least `--tap` tall. The header stays hidden when printing.
- `index.html`: the tab title. The storage label in its script stays.
- `vite.config.ts`: `base` becomes `/kandoozle/`, and its outdated comment is corrected.
- `package.json` and `package-lock.json`: the name.
- `README.md`: the name and the live link. `docs/learning-log.md`: the base path example.
- `src/carry.ts`, `src/progress.ts`, `src/theme.ts`: a one-line comment on why the old label stays.
- This design, saved as `docs/superpowers/specs/2026-12-31-rename-kandoozle-design.md`.

**Tests**
- The tab title is Kandoozle.
- The header has a Kandoozle link to the home screen, and the dark mode button still works.
- The three storage labels are unchanged. The existing tests already check this.

## Step 3: switch the web address
These happen back to back, because the site is broken for the minute or two in between:
1. Rename the GitHub project from `nofeardiy-app` to `kandoozle` (that name is free on your account).
2. Merge `rename-kandoozle` into `main` and push, which publishes the site at **https://mhoff21740.github.io/kandoozle/**.

After that, https://mhoff21740.github.io/nofeardiy-app/ shows "not found". GitHub forwards code links but not site addresses. Don't create another project called `nofeardiy-app`, because that would break the code forwarding.

**If it goes wrong:** rename the project back and undo the merge. No reader data is touched.

**Approving this plan covers all three steps**, including both pushes and the GitHub rename. I'll stop before step 3 if any check fails.

## Verification
- Tests, type check and build, run at the same time.
- Phone-size walk in light and dark mode: the name on the home, question, wall type and result screens, the name link going home, and no sideways scroll.
- After publishing: the new address loads, pictures and guides load, and the tab says Kandoozle.
- Saved ticks: the browser keeps them for `mhoff21740.github.io` as a whole, so they carry over to the new address. I'll check that on the local copy by saving ticks under the old path and opening the new one.

## For you to do afterwards
- Save the new bookmark, and resend the link to anyone who has the old one.
- Check that your ticks still show on your own phone or laptop.

## Good to know
I found no app or company called Kandoozle, and kandoozle.com wasn't registered when I looked. That was a quick web search, not a trademark check, so get a proper one before selling anything under the name. There's a kids' activity app called Kandoo.

## Not included
A logo or mascot, buying kandoozle.com, a forwarding page at the old address, renaming the folder on your computer, and updating the README's old "three jobs" status line.
