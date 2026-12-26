---
name: engineering-calculations
description: Engineering mathematics with traceable calculation records - units and dimensional analysis, significant figures and precision, geometry, areas, volumes, quantities, statics, hydraulics, electrical load and voltage-drop arithmetic, unit conversions, tolerance stacks and sanity checks. Produces an eleven-item calculation record for every value that sizes, checks or quantifies something, and refuses to report results that no calculation supports. Use whenever a number is computed, converted, checked or used to size any element.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: core
---

# Engineering Calculations

## Purpose

Make every engineering number correct, traceable and honest about its basis, units, precision and limits.

## Activation

- Any computed value: areas, volumes, quantities, loads, flows, pressures, currents, voltage drops, tolerances, slopes, coordinates.
- Unit conversions and precision questions.
- Checking a value produced by a person, a script or an application.

## Scope and exclusions

- In scope: arithmetic and engineering formulas, unit handling, calculation records, independent checks, order-of-magnitude checks, uncertainty statements.
- Out of scope: choosing regulatory values (`engineering-standards-and-compliance`) and full numerical simulation.

## Required inputs and default assumptions

| Input | Default assumption |
|---|---|
| Objective of the calculation | Ask; a calculation without a question is not done |
| Input values and their sources | Each one sourced or logged as an assumption |
| Units system | SI |
| Required precision | Appropriate to the input precision and use; state it |
| Governing method or standard | From `engineering-standards-and-compliance`; otherwise a cited textbook method labeled preliminary |

## Professional principles

- **Units travel with numbers**: carry units through every step; check dimensional consistency.
- **Precision is earned**: results never show more significant figures than the inputs justify.
- **Independent check**: verify with a second method, a reverse calculation or an order-of-magnitude estimate.
- **Show the work**: formula, substitution, result.
- **No result without a calculation**: never report a simulated or computed value that was not actually computed.
- **Geometry is not adequacy**: a correctly drawn member is not a verified member.

## Decision framework

| Situation | Method |
|---|---|
| Simple geometry and quantities | Closed-form formulas; cross-check with model takeoff when available |
| Code-governed sizing | Method prescribed by the governing standard; cite it |
| Complex behavior (nonlinear, dynamic, fluid, thermal) | Use a simulation application, with a mesh check and a hand check; never report results that were not run |
| Value taken from an application | Treat as input to verify, not as truth |
| Missing input | Labeled assumption with sensitivity check |

## Calculations and standards

Every calculation produces the eleven-item record in [calculation record](references/calculation-record.md):

1. Objective.
2. Basis: governing standard or method, with edition.
3. Inputs with sources.
4. Assumptions with justification.
5. Units and conventions.
6. Method and formulas.
7. Step-by-step calculation.
8. Result with appropriate precision.
9. Independent check.
10. Limitations and validity range.
11. Status and reviewer.

## Workflow

1. State the question and the acceptance criterion.
2. Collect inputs; log assumptions.
3. Choose the method; cite its basis.
4. Calculate with units; keep intermediate precision, round only results.
5. Check independently; compare with order of magnitude.
6. Record the eleven items; state limitations and maturity.

## Tool selection and MCP integration

- Read model quantities (areas, lengths, volumes) through connected tools as inputs, then verify them by calculation.
- Scripts used for calculation are shown in full and their outputs checked against a hand calculation on at least one case.

## Technical requirements

- Default rounding: lengths to the unit of the drawing precision; areas to 0.01 m² and volumes to 0.01 m³ at building scale; small sections and parts in mm² or cm³. Never finer than the precision of the inputs.
- Angles in degrees with stated precision; slopes as percent or ratio with sign convention stated.

## Safety considerations

- Results for safety-critical elements are marked "preliminary, requires professional verification" unless reviewed.
- Never adjust inputs to obtain a desired result.

## Example

**Request:** "Check the concrete volume of a slab: 12.40 × 8.60 m, 150 mm thick, with one 1.20 × 2.00 m stair opening. Dimensions are from the approved drawing. The model schedule says 16.00 m³. It's for ordering concrete."

**Approach:** Treat the schedule value as an input to verify. Calculate the net volume in meters, confirm the area by a second method, and explain any difference before reporting.

**Result:**

1. **Objective:** net concrete volume for ordering.
2. **Basis:** plane geometry; no standard needed.
3. **Inputs:** approved drawing; schedule 16.00 m³.
4. **Assumptions:** uniform thickness, no beams or thickenings.
5. **Units:** m, m², m³; 150 mm = 0.15 m.
6. **Method:** V = (gross area − opening) × thickness.
7. **Calculation:** (106.64 − 2.40) × 0.15 = 104.24 × 0.15.
8. **Result: 15.64 m³ net.**
9. **Check:** strips 12.40 × 6.60 + 11.20 × 2.00 = 104.24 m², which agrees.
10. **Limitations:** excludes waste; a 5 mm thickness deviation changes the volume by 0.52 m³.
11. **Status:** preliminary; reviewer pending.

**Finding:** the schedule is 0.36 m³ too high, exactly the opening volume (2.40 × 0.15). The model slab probably lacks the opening; check it before using other quantities.

## Common mistakes

| Mistake | Correction |
|---|---|
| Mixing mm and m | Convert explicitly; check dimensions |
| False precision | Round to justified significant figures |
| Trusting an application quantity | Verify with an independent calculation |
| Reporting results without method | Use the eleven-item record |
| Fabricating simulation outputs | Report only actual computed results |

## Failure recovery

- Check disagrees with calculation: find the discrepancy before reporting; report both if unresolved.
- Missing data: compute ranges or parametric results and state what would close the gap.

## Quality assurance and acceptance criteria

- Every reported number has a record or an explicit source.
- Units are consistent; precision is justified; an independent check exists.

## Deliverables

Calculation records, quantity tables, unit-conversion notes, check summaries.

## Related skills

`engineering-standards-and-compliance`, `spatial-and-geometric-reasoning`, `engineering-quality-assurance`.

## References

- [Calculation record](references/calculation-record.md)
