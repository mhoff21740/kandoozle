# Design: check off guide steps and keep your place

Status: waiting for approval. Nothing is built.

## Why
Guides run 7 to 38 steps and some take days. People need to find their place again, often with dirty hands.

## What the reader sees
- Every step in every guide has a large check box labelled "Done".
- A ticked step looks finished but stays readable.
- Above the steps: "4 of 31 done".
- Below the steps: "Start again", which asks once, then clears this guide's ticks.
- Coming back after closing the app, on a guide with at least one tick:

> **Welcome back. Is any of this true today?**
> You last worked on this on December 28, 2026. You have done 4 of 31 steps.
> (this guide's safety questions)
> [ No, none of these ]  [ Yes or not sure ]

- "No, none of these" shows the guide, scrolled to the first unticked step.
- "Yes or not sure" runs the full check-in. Ticks are kept, but steps only show if the result allows them.
- A guide with no ticks behaves as it does today.

## Rules
- Saved on this phone and browser only. No account, nothing sent anywhere.
- Saved for each guide and wall type: the ticked steps, the check-in answers and the date.
- Steps only appear for "Try it" and "Practice first", so only those can be ticked.
- A "Yes or not sure" also erases the saved "Same wall?" records, as any danger answer does today.
- If a guide's safety questions have changed since the save, ask the full check-in.
- Blocked or damaged storage: the guide still works, it just doesn't remember.
- The tape guide step that says "This app does not save your check-in" is reworded.

## Approaches: how a tick finds its step
| Way | Trade-off |
|---|---|
| **By the step's wording (chosen)** | No changes to guide files. Rewording a step unticks that one step. No guide repeats a step. |
| A permanent ID on every step | Survives rewording, but about 150 IDs to add and maintain. A step whose meaning changed would stay ticked. |
| By step number | Simplest, but adding a step moves ticks onto the wrong steps. |

## Not included
Progress on the home screen, syncing between devices, telling two walls of the same type apart.

## Left to the builder
Exact styling, file layout and wording of the "Start again" confirmation.
