# Easier-to-read steps Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make long guide steps easy to follow: one sentence per line, titled parts, boxed stop rules, and light trimming.

**Architecture:** A step's `text` stays one string and is split into sentences when drawn. Optional `parts` (title, plus the exact sentence it goes above) and `stop` (exact sentences) mark it up. `validateJob` rejects any that don't match the text.

**Spec:** docs/superpowers/specs/2026-12-31-easier-steps-design.md

## Global Constraints
- Follow the spec's "Rules for trimming". Reviewed suggestions are in `consolidated_review_report.md` (not committed).
- No new dependencies. Work on `easier-steps`; merge and push only when the owner says.
- After each guide: `npx vitest run`, `npx tsc --noEmit`, `npx vite build`, and a phone-size look (390 x 844) in light and dark.

### Task 1: Layout
- [x] `splitSentences`, `parts`, `stop`, validation, styles, `docs/adding-a-job.md`, tests first

### Task 2: Foam board guide, and the four fixes
- [x] Trim, title the parts, box the stop rules in `src/jobs/foam-board-wall.json`
- [x] Move the three building department questions into the phone call; send readers on only after the last warnings; point the test hole at "Cut the foam"
- [x] `src/jobs/foam-stud-wall.json`: 3-1/2 inch screws in the tools list
- [x] **STOP:** the owner reads the foam board guide on a phone and the list of wording changes

### Task 3: The other guides, one commit each
- [x] `foam-stud-wall.json` (mirror the foam board wording where a sentence is shared), `basement-wall-prep.json`, `paint-drywall.json`: trim, parts, stop rules
- [x] `insulate-wall.json`, `drywall-hang.json`, `drywall-tape.json`: parts and stop rules only
- [x] `light-switch-replace.json`: stop rules only. `drywall-cut-fit.json` and `drywall-patch-hole.json` have no stop rules, so they stay as they were
- [x] Give the owner the before and after of every changed sentence
