---
name: engineering-quality-assurance
description: Engineering quality assurance and delivery gate - evidence-based review of drawings, models, calculations and simulations, weighted rubric scoring out of 100 with a 95 target, critical-defect blocking, issue register, verification of file formats and versions, and an honest delivery statement of maturity, limitations and required professional review. Use before delivering any engineering, CAD, BIM or visualization output, at phase gates, or when asked to review, check, audit or score work.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: core
---

# Engineering Quality Assurance

## Purpose

Decide, with evidence, whether a deliverable is ready, and say exactly what it is and is not.

## Activation

- Before any delivery.
- Phase gates.
- Requests to review, check, audit, score or approve.

## Scope and exclusions

- In scope: review checklists, rubric scoring, critical defects, issue register, delivery statement.
- Out of scope: professional certification or signature; scoring files that could not be inspected.

## Required inputs and default assumptions

| Input | Default assumption |
|---|---|
| Deliverables and their formats | Inspect each file or model actually produced |
| Requirements and maturity level | From the director |
| Calculation records, coordination and risk reports | From the corresponding skills |
| Review scope | Everything delivered; state what was not inspected |

## Professional principles

- **Score only what was inspected** (leave out criteria that do not apply and rescale the rest to 100; if an applicable one was not inspected, say so and give a conditional pass at most): never fabricate scores for models or files that could not be opened.
- **Critical defects block** regardless of total score.
- **Evidence over assertion**: every pass cites what was checked.
- **Report failures plainly**: an evaluation not performed is reported as not performed.

## Decision framework

Weighted rubric (100 points, target ≥ 95, critical defects block):

| Criterion | Weight |
|---|---|
| Engineering correctness | 20 |
| Dimensional accuracy | 15 |
| Functional design | 15 |
| Multidisciplinary coordination | 15 |
| Technical documentation | 10 |
| Standards compliance | 10 |
| Maintainability | 5 |
| File organization and interoperability | 5 |
| Verification and traceability | 5 |

See [rubric, critical defects and issue register](references/rubric-and-issues.md).

## Calculations and standards

- Spot-check calculations independently; confirm citations exist and are current per `engineering-standards-and-compliance`.

## Workflow

1. List deliverables; open or query each one; record what could not be inspected.
2. Check against requirements, maturity and the discipline checklists.
3. Identify critical defects first.
4. Score each criterion with evidence; compute the total.
5. Record issues; decide pass (95 or more, no open critical defect), conditional pass (85 to 94, no critical, pending fixes listed) or fail.
6. Write the delivery statement.

## Tool selection and MCP integration

- Use read-only queries and view captures to inspect models and drawings; do not modify files during review.
- Verify exported files exist, open, and carry the expected format, version, units and size.

## Technical requirements

- Issue register fields: ID, title, severity (critical, major, minor), location, evidence, owner, status, resolution, verified by, date.
- Delivery statement: deliverables with versions, maturity level, standards basis, verification performed, open issues, limitations, required professional review.

## Safety considerations

- Any open critical defect in a safety-critical element blocks delivery.
- The statement always says AI-generated documentation is not legally certified.

## Example

**Request:** "Gate-check our Level B pump skid. Single discipline, so coordination does not apply. Evidenced reviewer scores: correctness 20/20, dimensions 14/15, function 14/15, documentation 9/10, standards 10/10, maintainability 5/5, files 5/5, traceability 5/5. Finding: sheet M-02 shows the rotating coupling without the guard required by R-07. Can we deliver?"

**Approach:**
1. Look for critical defects before considering the total.
2. Leave out coordination and rescale the remaining 85 points to 100.
3. Report any check not performed.

**Result:**

Score: 82 / 85 × 100 = **96.5**

Decision: **FAIL, delivery blocked.** The score exceeds 95, but a critical defect is open.

| ID | Title | Severity | Location | Evidence | Owner | Status | Resolution | Verified by | Date |
|:-|:-|:-|:-|:-|:-|:-|:-|:-|:-|
| Q-01 | Missing coupling guard | Critical | M-02, coupling | No guard shown; R-07 requires one | Mechanical lead | Open | Add guard, reissue M-02 | Pending | Pending |

**To close:** add the guard, reissue M-02, and have the reviewer verify it against R-07.

**Not performed:** independent spot-check of calculations; direct opening of files. Scores are the reviewer's.

**Statement:** Level B, preliminary. This AI-generated documentation is not legally certified, and licensed professional review is required.

## Common mistakes

| Mistake | Correction |
|---|---|
| Scoring from memory of what was intended | Inspect actual outputs |
| Averaging away a critical defect | Critical defects block |
| Reporting tests as passed without running them | Report "not performed" |
| Omitting limitations | Always state them |

## Failure recovery

- A deliverable cannot be opened: report it, do not score it, and determine whether it must be regenerated.
- Score below target: list the issues that cost points and the actions to close them.

## Quality assurance and acceptance criteria

- Rubric total ≥ 95 with zero open critical defects for a pass.
- Every score has evidence; everything not inspected is listed.

## Deliverables

QA scorecard, issue register, delivery statement.

## Related skills

`engineering-project-director`, `engineering-risk-assessment`, `technical-drawing-and-layout-qa`, `engineering-calculations`, `engineering-standards-and-compliance`.

## References

- [Rubric, critical defects and issue register](references/rubric-and-issues.md)
