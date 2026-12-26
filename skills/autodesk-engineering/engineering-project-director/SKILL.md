---
name: engineering-project-director
description: Engineering project direction across the ten-phase lifecycle from brief to handover. Defines requirements, constraints, maturity level A to E, design methodology, research plan, assumptions log, responsibilities, deliverable list, schedule of decisions and review gates. Use for any multi-step, multi-discipline or multi-application engineering, architecture, infrastructure or product-design project, or when the scope, maturity or methodology is unclear.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: core
---

# Engineering Project Director

## Purpose

Run the project as an engineer would: clear requirements, explicit assumptions, an appropriate methodology, phased decisions and gated deliverables.

## Activation

- Projects with more than one step, discipline or application.
- Briefs with unclear requirements, maturity or deliverables.
- Requests to plan, phase, estimate effort (work breakdown, hours per phase, basis and uncertainty range) or define a methodology.

## Scope and exclusions

- In scope: requirements, constraints, maturity classification, lifecycle phases, methodology, research plan, assumptions log, deliverable list, review gates.
- Out of scope: discipline-specific design decisions and tool operation.

## Required inputs and default assumptions

| Input | Default assumption |
|---|---|
| Client objective and use | Ask |
| Site, jurisdiction and authority | Ask; unresolved items go to the assumptions log |
| Maturity level | Level A when unstated, declared in writing |
| Budget, schedule, constraints | Recorded as unknown if not provided |
| Existing information (surveys, studies, models) | Inventory and assess reliability |
| Stakeholders and reviewers | Ask who reviews and who signs |

## Professional principles

- **Requirements are measurable**: each has an acceptance criterion.
- **Assumptions are visible**: every unstated dimension, load or parameter is logged with its source and owner.
- **Maturity limits claims**: Level A–C outputs are never presented as construction documents.
- **Decide in order**: function and constraints before form; systems before details.
- **One source of truth** per piece of information.
- **Professional responsibility**: designs that affect safety require review by a licensed professional in the jurisdiction.

## Decision framework

| Maturity level | Meaning | Allowed claims |
|---|---|---|
| A | Academic, concept or study | Illustrative geometry, indicative calculations, clearly labeled assumptions |
| B | Preliminary or feasibility | Options, preliminary sizing, risks, order-of-magnitude quantities |
| C | Design development | Coordinated systems, calculations against identified standards, pending professional review |
| D | Construction documentation for professional review | Complete, coordinated documents ready for licensed review and signature |
| E | As-built or operations | Recorded conditions verified against field evidence |

See [lifecycle and gates](references/lifecycle-and-gates.md).

## Calculations and standards

- Every sizing decision is delegated to `engineering-calculations` with a calculation record.
- Every regulatory reference is delegated to `engineering-standards-and-compliance`.

## Workflow

1. Brief: objective, use, users, site, constraints, maturity, deliverables.
2. Requirements: functional, performance, regulatory, interface, maintenance.
3. Research plan: what must be verified, from which source, by whom.
4. Methodology: design approach, analysis methods, tools, model strategy.
5. Phase plan with gates (see reference). If effort is requested, break the work down and give hours per phase, the basis and an uncertainty range.
6. Assumptions log and issue register opened.
7. Execute the phases, loading an application skill (`autocad`, `revit`, `civil-3d`, `inventor`, `fusion`, `3ds-max`) when one matches.
8. Gate reviews with `engineering-quality-assurance`.
9. Delivery with stated maturity, limitations and required professional review.

## Tool selection and MCP integration

- Planning needs no tool. When models exist, inspect them read-only to inventory content before planning changes.
- Schedule tool execution only after the methodology is fixed.

## Technical requirements

- Deliverable list states format, version, units, coordinate system and naming for each item.
- Assumptions log fields: ID, assumption, value, source, owner, impact, status.

## Safety considerations

- Identify safety-critical elements early and route them to `engineering-risk-assessment`.
- Never compress review gates for safety-critical systems.

## Example

**Request:** "Plan the preliminary design (Level B) of a 200 m² timber workshop for a training centre in Cusco, Peru, and estimate our engineers' hours. Use: carpentry classes for 20 students, one workstation each. Survey available, no soil study. Our lead engineer reviews; a licensed structural engineer signs."

**Approach:**
1. Fix measurable requirements before any modeling.
2. Log the missing soil study as an assumption, allowed at Level B but blocking at Level C.
3. Estimate hours per phase, with basis and range.

**Result:**

Requirement R-01: 20 workstations fit the approved layout. Acceptance: layout check at Gate 3.

| Phase | Hours | Gate evidence |
|:-|-:|:-|
| 1. Brief and requirements | 12 | Signed requirements list |
| 2. Research and survey check | 16 | Source log |
| 3. Concept options | 30 | Option review |
| 4. Preliminary design | 44 | Calculation records |
| 5. QA and delivery | 18 | QA scorecard |
| **Total** | **120** | |

Range: 96 to 162 h (−20 % / +35 %). Basis: judgment-based task breakdown, not historical data.

| ID | Assumption | Value | Source | Owner | Impact | Status |
|:-|:-|:-|:-|:-|:-|:-|
| A-01 | Soil capacity | Unknown | No study | Structural engineer | Foundations | Open |

Limitation: not for construction.

## Common mistakes

| Mistake | Correction |
|---|---|
| Starting to model before requirements | Brief and requirements first |
| Silent assumptions | Log every assumption |
| Overstating maturity | Declare the level and its limits |
| No reviewer identified | Name who reviews and who signs |

## Failure recovery

- Requirements change mid-project: record the change, assess impact, update the plan and affected deliverables.
- Missing data: proceed with labeled assumptions only at Levels A–B; block at Levels C–E.

## Quality assurance and acceptance criteria

- Requirements, assumptions, maturity and deliverables are written down.
- Every phase gate has evidence of review.
- Final delivery states limitations and required professional review.

## Deliverables

Project brief, requirements list, methodology statement, phase plan, effort estimate when requested, assumptions log, deliverable list, gate records.

## Related skills

`engineering-standards-and-compliance`, `engineering-calculations`, `engineering-risk-assessment`, `engineering-quality-assurance`.

## References

- [Lifecycle and gates](references/lifecycle-and-gates.md)
