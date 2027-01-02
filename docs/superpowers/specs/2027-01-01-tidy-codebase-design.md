# Tidy the codebase: design

**Status:** approved 2027-01-01.

## Why

Many guides and features were added quickly. The code is sound (1,208 lines of app code, no import cycles, no unused pictures), but a few spots grow or tangle with each new guide. Tidy them so the project stays easy to change.

## Goals

1. **`src/app.ts`:** split `renderApp` (about 80 lines) and `startCheckIn` (7 parameters) into smaller named functions.
2. **`src/jobs/jobs.test.ts`** (775 lines): one test file per guide. Checks that run on every guide, or compare several, stay in shared files. Share the repeated "find this guide" and "calm answers" helpers.
3. **Repeated code:** one copy of the guarded storage reading and local-day code used by `carry.ts` and `progress.ts`, and one "Back to jobs" link used by the check-in, confirm and version screens.
4. **Leftovers:** delete `src/smoke.test.ts`. Rename `drywall-hang.json` to `hang-drywall.json` and `drywall-tape.json` to `tape-drywall.json`, to match their ids.
5. **`docs/adding-a-job.md`:** point to all the picture-prompt files, and note that tests crash on Windows when the folder is opened as `c:` instead of `C:`.
6. **Finished work:** delete the seven plans in `docs/superpowers/plans/` dated 2026-12-15 to 2026-12-31, and the 36 local branches already merged into `main`.

## Non-goals

- No change to what readers see, to guide wording, or to the safety rules.
- No new features or packages, and no restructure beyond the list above.
- Designs, picture prompts and the remote `ui-polish` branch stay.

## What would make this a failure

- A reader loses saved ticks, a saved pass or their light/dark choice. The storage names `nofeardiy-app:passed`, `nofeardiy-app:progress` and `nofeardiy-app:theme`, and the saved shapes, must not change.
- A test is lost in the split. Apart from the one placeholder, every existing test must still run: 406 today, so 405 from the same tests, plus any new ones.
- A danger answer stops clearing what was saved.

## Approaches

- **Light tidy (picked):** fixes the spots that grow, with little risk.
- **Leave it alone:** safe today, but the screen code and the big test file get harder to change with each guide.
- **Bigger rebuild:** more risk, for little gain in an app this small.

## Left to the builder

Names of the new functions and files, and the order of work. Delete branches with `git branch -d`, which refuses to delete unmerged work.
