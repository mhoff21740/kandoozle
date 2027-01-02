# Adding or editing a job

A job is one file of plain text in `src/jobs/`. The app finds every file there by itself, so you never touch program code.

## Change some wording

1. Open a file such as `src/jobs/drywall-patch-hole.json`.
2. Change the words **inside** the quotes. Leave the quotes, commas and brackets alone.
3. Save, then run `npm test`.
4. When it passes, commit and push to `main`. The live site updates a minute or two later. If a test fails, nothing is published.

## Add a new job

Copy an existing job file, rename it (for example `toilet-flapper.json`), and change these fields.

| Field | What it is |
|---|---|
| `id` | Short name used in the web address. Lowercase with dashes, different from every other job. The file name must match it |
| `title`, `summary` | The job list shows the title. The first screen after a tap shows both |
| `sources` | Real pages or manuals the advice comes from. At least one |
| `questions` | 3 to 7 questions, including at least one safety question |
| `notApplicable` | Dangers this job doesn't involve, each with a reason |
| `rules` | What a readiness answer does to the verdict |
| `defaultVerdict`, `defaultReason` | The result when no rule applies: `try-it`, `practice-first` or `call-a-pro` |
| `steps` | Numbered how-to. Each has `text`, `image`, `alt`, and an optional `caption`, `parts` and `stop` (see Long steps) |
| `tools` | Each has `name`, `cost`, `image`, and an optional `note` |
| `practiceStep`, `commonMistakes`, `goodEnough` | The practice advice, the mistakes to avoid, and how to tell the result is fine |
| `comparisons` | Optional. A good picture next to a bad one: `caption`, `good`, `goodAlt`, `bad`, `badAlt`, and `only` to limit it to some variants |
| `variants` | Optional. Versions of the job, picked before the check-in: `id`, `label`, and optional extra `commonMistakes` |
| `only` | Optional, on a step or tool. The variant ids it's for, like `["wood"]`. Leave it out to show it for every version |
| `next` | Optional. The job that follows this one: `job` (its `id`) and `label` (the link text). If the next job has variants, they need the same ids as this job's; if it has none, the link goes straight to it. A job without variants can lead to one version of the next job by naming it, like `hang-drywall/wood`; safety answers never carry over a link like that |
| `orNext` | Optional. A second choice of next job, in the same shape as `next`. Only for a job without variants |
| `coveredBy` | Optional, on a safety question. The `id` of the safety question in the guide before (the one whose `next` is this job). A reader who passed it on the same wall confirms these on one screen. Only use it if the earlier question asks everything this one does, or nearly so: the reader answers this wording again, on today's wall |

### Questions

- A **safety** question has `"kind": "safety"`, a `hazard` and `stopGuidance`. Answering yes or "not sure" means **Stop**, so word it so that "yes" means danger.
- A **readiness** question has `"kind": "readiness"` and is answered yes or no.
- The six hazards are `electrical`, `plumbing`, `gas`, `structural`, `asbestos-lead` and `moisture-mold`. Every job must cover all six, with either a safety question or a `notApplicable` entry.

### Long steps

Every sentence is shown on its own line, and the first one is bold, so start a step with a short sentence that says what to do.

- `parts` puts titles inside a long step. Each has a `title` and `from`: the exact sentence it goes above. Don't let a title promise more than the text, such as "Turn the power on" when the text says "unless".
- `stop` lists the exact sentences that say when to stop, leave or call a pro. They get a red edge. Use it only for those: if everything is red, nothing stands out.

If you reword one of those sentences in `text`, change it here too. The tests tell you if you forget.

### Pictures

Every step and every tool needs a picture, or the tests fail. Save them as `.webp` files under `public/` (`steps/<job id>/`, `tools/`, `signs/`, `compare/`) and write the path without `public/`, like `tools/dust-mask.webp`. The prompts used so far are in the files in `docs/` whose names end in `image-prompts.md`: one for most guides, and [step-image-prompts.md](step-image-prompts.md) for the first ones. Check each generated picture by eye: a backwards one teaches the mistake.

## Reading errors

Run `npm test`. Problems with a job are written in plain English and name the job, for example:

> toilet-flapper: the hazard 'gas' isn't covered. Add a safety question about it, or add a 'notApplicable' entry with a reason.

An error mentioning `JSON` or `Unexpected token` usually means a missing comma or quote near the line it points to.

On Windows, if every test file fails at once with `reading 'config'`, the terminal opened the folder as `c:` instead of `C:`. Run `cd "C:\path\to\the\project"` with a capital C and try again.

## Step wording and saved ticks

A reader's ticks are saved by each step's wording. Rewording a step unticks just that step. Two steps in the same version of a guide must not read the same.

## Where it shows on the front page

A new job is listed under "Small jobs" by itself. If it belongs to finishing a wall, add its `id` to the right step in `WALL_STAGES` in `src/ui/jobList.ts`.
