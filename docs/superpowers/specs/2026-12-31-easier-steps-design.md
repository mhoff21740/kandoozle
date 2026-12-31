# Design: steps a beginner can follow without skimming

## Why
Many steps are one solid paragraph (typical step 62 words, one in ten over 160, longest 366). Readers glaze over and may skip the one sentence that matters. Every guide must stay complete and keep working as it does now.

## What the reader sees
- Each sentence of a step is its own line.
- Warnings ("stop if...", "never...") stand out with a red bar.
- Explanations are folded under **Why, and more detail**, in the same place they sit now. A tap opens them.
- Picture, caption, step number and Done box stay as they are.
- Printing shows everything.

## Approaches
- **A. Break up only, nothing folded.** Nothing can be missed, but pages stay long.
- **B. Break up, and fold explanations (chosen).** Lighter to read. Some readers will never open the folds, so nothing needed to do the job or stay safe goes in them.

Within B, how the content is stored:
- **Mark existing sentences (chosen).** Each step keeps its `text` exactly and may list which of its sentences are `warn` or `more`. No rewording, and ticks (saved by wording) survive.
- **Rewrite steps into new fields.** Shorter prose, but 100+ safety-bearing steps would be rewritten and everyone's ticks lost.

## Rules
- No step's `text` changes. No step is added, removed or reordered.
- `warn` and `more` entries are whole sentences copied exactly from that step's `text`.
- Only reasons, background and definitions go in `more`. A sentence stays visible if it tells the reader to do, buy, check or avoid something, or names a condition or a limit.
- An automatic test rejects a folded sentence containing: if, stop, don't, do not, never, call, must, before, until, keep, breaker, power, wire, electrician, asbestos, mold, mask, respirator, goggles, glasses, gloves, fire, inspector, permit, shock. This is a safety net, not the whole rule.
- No new dependencies.

## Not included
Splitting long steps into more steps, rewriting long sentences (47 are over 30 words), moving pictures, and changes to questions, tools or other sections. The longest steps will be easier to scan but still long; splitting them is the next job if this is not enough.

## Done when
Every step over 60 words has been gone through for `warn` and `more`, the tests pass, and the owner has read the foam board guide on a phone and is happy with it.
