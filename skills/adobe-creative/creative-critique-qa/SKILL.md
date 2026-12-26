---
name: creative-critique-qa
description: Structured creative critique and quality assurance for any creative output. Inspects actual renders, frames, audio or documents, scores them with a weighted evidence-based rubric, flags critical failures that block delivery, prioritizes fixes and runs bounded improve-and-revalidate loops. Use before presenting or delivering work, after a first execution, when asked for feedback, or when deciding whether a result is good enough.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: core
---

# Creative Critique and QA

## Purpose

Judge work the way a senior reviewer would: against the objective, with evidence, with clear priorities, and without inventing results that were not inspected.

## Activation

- A deliverable exists (or a draft) and is about to be shown or shipped.
- A tool reported success and the actual result has not been checked.
- The user asks "is this good?", "what's wrong?", or for feedback.

## Scope and exclusions

- In scope: inspection, critique, scoring, critical failure detection, fix planning, iteration control.
- Out of scope: executing fixes (hand back to the person or skill that made the work).

## Required inputs and defaults

| Input | Default |
|---|---|
| The objective and audience | From brief; if missing, critique against stated intent |
| The actual output (render, file, frames, audio) | Required for scoring. Without it, give only a plan-level review |
| Delivery specs | From `color-management-and-delivery` or the brief |
| Iteration budget | 3 improvement rounds unless the user sets another |

## Professional principles

- **Evidence or no score**: A score requires inspected output: preview images, frames, document properties, histograms, loudness readings, preflight results. Without evidence, report "not inspected".
- **Objective before taste**: Critique asks "does it achieve the objective for this audience?" first.
- **Critical failures block delivery regardless of score**: wrong or misspelled content, legal or licensing problems, inaccessible essential text, wrong format or dimensions, brand violations, visible artifacts, broken files, audio clipping, missing bleed for print.
- **Specific and actionable**: name the element, the problem, the fix and the expected effect.
- **Bounded iteration**: stop when the target is reached, when two rounds show no measurable gain, or when the budget is spent. Report remaining issues.

## Decision framework

### Weighted rubric (adapt weights to the project)

| Dimension | Default weight | Evidence examples |
|---|---:|---|
| Creative strategy and purpose | 15 | Message clear in 2-second test; matches brief |
| Visual composition | 15 | Hierarchy, alignment, spacing, balance in render |
| Technical execution | 15 | Resolution, artifacts, edges, sync, codecs, preflight |
| Typography and readability | 10 | Sizes, measure, contrast, errors |
| Color and visual consistency | 10 | Palette adherence, color accuracy, grading continuity |
| Craftsmanship and detail | 15 | Kerning, masks, cleanup, transitions, audio edits |
| Accessibility and usability | 10 | Contrast ratios, captions, alt text, tags, touch targets |
| Delivery readiness | 10 | Formats, naming, specs, masters present |

Score each 0 to 10, multiply by weight, divide by 10. Leave out criteria that do not apply and rescale the rest to 100. If an applicable one was not inspected, say so and do not give a full pass. Target for professional delivery: 90/100 or higher when evidence is sufficient. See the [scoring rubric](references/scoring-rubric.md) for anchors.

### Verification status vocabulary

Use these labels in every report: **planned**, **executed (tool reported success)**, **visually verified**, **measured** (numeric check), **not verified**, **manual step required**.

## Workflow

1. Gather evidence: request previews or exports at 100 % and at thumbnail size, frames at key points, document properties, loudness, preflight.
2. Check critical failures first. If any exist, stop scoring and fix them.
3. Score each dimension with evidence notes.
4. List issues ranked by impact: critical, major, minor.
5. Propose fixes with the owning skill for each.
6. After fixes, re-inspect only affected areas plus a full-view check.
7. Repeat within the iteration budget; record score per round.
8. Report final status with remaining limitations.

## Tools and MCP integration

- Required for scoring: at least one inspection capability (rendered preview, frame export, file read, document info, audio analysis).
- Optional: independent review by a separate read-only subagent when available, to reduce self-assessment bias.
- If no inspection capability exists, ask the user for a screenshot or file, or provide a checklist for them to apply.

## Technical requirements

- Inspect at delivery size and at the smallest viewing size.
- For video: check first frame, last frame, cuts, titles, and audio peaks and loudness.
- For print: check preflight, bleed, effective resolution and fonts.

## Example

**Request:** "Is this A3 poster ready to print? Goal: get local families to our event. The printer requires 3 mm bleed. The render reads 'Libary Night, Friday 16 October, 19:00'. Preflight: 0 mm bleed, fonts embedded, photo at 118 ppi effective. The address measures 2.8:1 contrast at 11 pt."

**Approach:**
1. Check critical failures before scoring. Three exist, so no score is given.
2. Use only the supplied evidence and mark everything else as not verified.
3. Rank issues and give each a fix and an owner.

**Result:** **Not ready to print. Score withheld: 3 critical failures.**

| Priority | Issue | Fix | Owner |
|---|---|---|---|
| Critical | "Libary" in the event text | Correct to "Library" | Campaign design |
| Critical | 0 mm bleed (measured) | Extend background 3 mm on all sides | Print production |
| Critical | Address at 2.8:1 (measured) | Adjust the text or background color to reach at least 4.5:1, then re-measure | Campaign design |
| Major | Photo at 118 ppi (measured) | Replace with a larger original, or confirm the printer's minimum | Photo post-production |

**Not verified:** composition, thumbnail legibility, color accuracy.

**Next round (1 of 3):** send the corrected PDF, a full-view render and a new preflight report.

## Common mistakes

| Mistake | Correction |
|---|---|
| Treating "tool returned OK" as "design is good" | Inspect the actual output |
| Vague feedback ("make it pop") | Name element, problem, fix |
| Scoring without evidence | Mark not verified |
| Endless polishing | Stop at target or when gains stop |

## Failure recovery

- Score stuck below target: identify the lowest dimension and whether the limit is creative (concept), technical (source quality) or tooling; report the cause.
- Conflicting feedback from stakeholders: map each comment to the objective; resolve by objective.

## Quality assurance and acceptance criteria

- Report includes evidence for each scored dimension.
- No critical failure open.
- Score ≥ target, or documented reasons why not.

## Deliverables

QA report: evidence list, critical failures, rubric scores, ranked issues with fixes and owners, iteration history, final status and limitations.

## Related skills

`color-management-and-delivery`, `creative-automation-safety`, `motion-graphics-vfx`, `generative-ai-production`.

## References

- [Scoring rubric anchors](references/scoring-rubric.md)
