# Dark mode: brief and plan

* **Author:** Marshall Hoffmaster
* **Date:** 2026-12-30

## Context
The app only has a light, cream look, which is glaring in a dim basement or at night. This adds a dark look. The app starts in whichever mode the phone uses, and a button lets the reader switch. The choice is remembered on that device.

## What the reader gets
- A small button at the top of **every screen**, reading "Use dark mode" or "Use light mode". It scrolls away with the page. Tapping it inside a guide keeps their place and ticks.
- Until they tap it, the app matches the phone each time it opens.
- Their choice is remembered. If they switch back to the mode the phone is using, the app goes back to matching the phone.
- If the browser blocks saving, the button still works until the page closes.
- Guides always print in light colors.

## What seven reviewers found, and what I did about it
| Finding | Decision |
|---|---|
| Light text would land on yellow and pale boxes and be unreadable | Those boxes keep their colors and always use dark ink |
| Finished steps would be a wall of pale green in a dark guide | They get a dark green in dark mode |
| Stop's dark red lines would vanish on dark | Lighter red in dark mode. The Stop card itself stays pink with dark ink |
| Dimming could hide a stain, crack or wire color | Safety pictures and right/wrong pictures are **not** dimmed. Step and tool pictures drop to 90% brightness |
| The light page would flash before dark appears | A few lines at the top of the page set the mode first |
| Two copies of the dark colors would drift apart | One dark color list |
| The button only on the job list fails someone mid-guide | On every screen (you chose this) |

Pictures with cream backgrounds will still look like bright cards. Redrawing 320 pictures isn't worth it.

## Files (branch `dark-mode`)
**`index.html`**: a small plain script in the head, before the font links. It reads `nofeardiy-app:theme` inside `try/catch` and accepts only `light` or `dark`. Otherwise it uses `matchMedia('(prefers-color-scheme: dark)')`, outside the `try`. It always sets `data-theme` on `<html>`.

**`src/theme.ts`** (new): `themeButton(): HTMLButtonElement`, built with `element()` from `src/ui/dom.ts`.
- It reads `document.documentElement.dataset.theme` (missing means light), and its label names the action. No `aria-pressed`.
- On tap it flips `data-theme`, changes its label in place, then saves. If the new mode matches the phone, it removes the saved key instead.
- Storage is guarded the same way as in `src/progress.ts`. `matchMedia` is called only on tap, as `window.matchMedia?.()`, because the test browser doesn't have it.

**`src/main.ts`**: puts a `<header>` holding the button before `#app`, once. Screen redraws only replace what's inside `#app`, so they never touch it.

**`src/style.css`**
- New named colors in `:root`: `--ink #2a2622`, `--done #d9f0d4`, `--danger #8f1d17`, `--good #1d7a34`. They replace the matching raw colors in `.steps li.done`, `.verdict-stop`, `.stop-note` and `.label`.
- One rule for bright boxes: `.job-icon, .tick.done, .choice[aria-pressed='true'], .verdict, .steps li::before` set `--text: var(--ink); --danger: #8f1d17; color: var(--text)`. Light mode looks the same as now.
- One dark block, `@media screen { :root[data-theme='dark'] { … } }`, with `color-scheme: dark` so checkboxes match:

| Name | Dark value | Lowest contrast on page, card and done step |
|---|---|---|
| `--page` / `--card` / `--done` | `#1c1916` / `#2a2621` / `#22382a` | (backgrounds) |
| `--text` | `#f1e9dc` | 10.4 |
| `--muted` | `#bdb2a3` | 6.0 |
| `--focus` (links too) | `#8ab8ff` | 6.2 |
| `--danger` | `#f08a80` | 5.2 |
| `--good` | `#6cc084` | 5.7 |
| `--line` | `rgb(241 233 220 / 0.2)` | (decorative) |

  Text needs 4.5. Ink on the yellow and pale boxes is 8.2 or better.
- In the same block: `.steps img, .tools img { filter: brightness(0.9) }`.
- Header: same width and side padding as `#app`, button on the right. It reuses the `.back` button style, which already has a thumb-sized tap area.

**`vite.config.ts`**: `test: { css: true }`, with `defineConfig` imported from `vitest/config`, so a test can read the stylesheet.

**`src/theme.test.ts`** (new), written first and seen to fail:
1. A tap switches dark and light and changes the label.
2. A choice that differs from the phone is saved; switching back to the phone's mode clears it.
3. The switch still works when saving throws an error.
4. The real script from `index.html?raw`: a saved choice wins, a junk value is ignored, and blocked storage still follows the phone.
5. Contrast, read from `style.css?raw` (checked not to be empty): text, muted, focus, danger and good reach 4.5 on page and card in both modes. Text and muted reach 4.5 on done steps. Ink reaches 4.5 on every bright box.

This brief is also saved as `docs/superpowers/specs/2026-12-30-dark-mode-design.md`.

## Order of work
1. Create the branch and save the brief.
2. Write the tests and see them fail. Then the head script, `theme.ts`, `main.ts` and the styles.
3. Run the checks below. One fresh code review, then fix what it finds.
4. Commit. Merge and push only when you say so.

## Verification
- `npx vitest run`, `npx tsc --noEmit` and `npm run build`, run at the same time.
- In a real browser at phone size (390x844), with the phone set to light and then dark:
  - The job list, a question with a safety picture, a pressed answer, all four results, a guide with ticked steps, and a right/wrong comparison. Look at each one.
  - Switch partway down a guide: same place, ticks kept.
  - Reload with a choice opposite to the phone: no flash of the wrong mode.
  - Print preview from dark mode comes out light. No sideways scrolling.
- Light mode compared with the live site: only the new button should differ.

## Not included
A "match my phone" third choice, changing while the page is open when the phone changes, redrawn or dark pictures, and coloring the browser's address bar.
