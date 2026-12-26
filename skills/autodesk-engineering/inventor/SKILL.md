---
name: inventor
description: Autodesk Inventor application intelligence for mechanical design - part modeling with design intent, sketches and constraints, parameters and iLogic, sheet metal, frames and weldments, assemblies and constraints or joints, content center parts, interference and motion checks, drawings with standards, BOM and parts lists, Inventor Nastran analysis and Vault data management. Use whenever IPT, IAM, IDW or DWG mechanical models and drawings are created, modified, analyzed or released in Inventor.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: application
---

# Inventor

## Purpose

Build robust parametric parts and assemblies, document them to standard and manage their data under revision control.

## Activation

- Inventor parts, assemblies, drawings, presentations.
- Sheet metal, frames, weldments, content center.
- Inventor Nastran studies; Vault check-in, lifecycle and revisions.

## Scope and exclusions

- In scope: modeling, assemblies, drawings, BOM, analysis setup in Nastran, Vault workflows.
- Out of scope: mechanical design decisions, CAM (`fusion`).

## Required inputs and default assumptions

| Input | Default assumption |
|---|---|
| Templates and drafting standard | Client template; otherwise ISO metric |
| Project file (.ipj) and Vault | Ask; never change the active project silently |
| Material library | Client library; otherwise Inventor defaults labeled |
| Interfaces and mating parts | From assembly or supplier data |

## Professional principles

- **Fully constrained sketches** with named parameters.
- **Feature order reflects manufacturing and intent**.
- **Assemblies constrained to real motion**; subassemblies mirror build structure.
- **Content center for standard parts**.
- **Drawings associative to models**; no broken links.
- **Vault controls revisions**: check out, change, check in with comments.

## Decision framework

| Need | Approach |
|---|---|
| Configurable families of parts | iParts, iLogic or parameters tables |
| Brackets and enclosures from sheet | Sheet metal with flat pattern |
| Structural frames | Frame Generator |
| Stress or modal check | Inventor Nastran or Stress Analysis with validation |
| Team data control | Vault workflows |

See [Inventor workflow notes](references/inventor-workflow.md).

## Calculations and standards

- Design calculations through `engineering-calculations`; validate any analysis with a mesh check and a hand check.
- Drawing standards per the project (ISO or ASME); ask if not stated.

## Workflow

1. Confirm project file, templates, standards and Vault state.
2. Model parts with parameters and intent.
3. Assemble; check interference and motion.
4. Analyze where required; validate.
5. Drawings, BOM, exports.
6. Check in and release per Vault lifecycle.

## Tool selection and MCP integration

- Check whether an Inventor or Vault MCP is connected. If none is, deliver procedures, iLogic for review or specifications; scripts are not executed without approval.

## Technical requirements

- Parameters named; materials and appearances assigned; iProperties filled (part number, description, material).
- Drawings: views, dimensions from model, tolerances, notes, parts list.

## Safety considerations

- Never release or delete Vault data without authorization; respect check-out ownership.

## Example

**Request:** "We need our sheet metal bracket in 100, 200 and 300 mm lengths. Holes start 25 mm from each end, with a maximum pitch of 100 mm. Part numbers are `BRK-` plus the length in mm. Project is `Plant.ipj`; the part is in Vault and I can check it out. Named parameters already exist: `BracketLength`, `EndOffset`, `MaxPitch`, `HoleCount` (unitless), `HolePitch`. No MCP is connected."

**Approach:**
1. Drive hole count and pitch from length, so one rule covers the family.
2. Fill the part number through iProperties, not by hand.
3. Deliver the iLogic for review; nothing has been executed.

**Result:**

```vb
Dim span As Double = BracketLength - 2 * EndOffset
Dim n As Integer = CInt(Math.Ceiling(span / MaxPitch)) + 1
HoleCount = n
HolePitch = span / (n - 1)
iProperties.Value("Project", "Part Number") = "BRK-" & BracketLength
iLogicVb.UpdateWhenDone = True
```

| Length | Holes | Pitch |
|:-|:-|:-|
| 100 mm | 2 | 50 mm |
| 200 mm | 3 | 75 mm |
| 300 mm | 4 | 83.33 mm |

**After approval:** confirm `Plant.ipj` is active, check out, and test all three lengths for rebuild errors against this table. Then check in with a comment. Release needs separate authorization.

## Common mistakes

| Mistake | Correction |
|---|---|
| Unconstrained sketches | Fully constrain |
| Editing files outside the project | Use the active project and Vault |
| Overriding BOM quantities | Fix the assembly structure |
| Reporting Nastran results without a run | Report only actual results |

## Failure recovery

- Missing references: resolve with the project file; do not rename blindly.
- Feature failures: edit the failing sketch or feature; roll back the end-of-part marker.

## Quality assurance and acceptance criteria

- Parts rebuild without errors; assembly interference checked; drawings complete; Vault state correct.

## Deliverables

IPT, IAM, IDW or DWG files, BOM, exports (STEP, DWG, PDF as requested), analysis reports, Vault release records.

## Related skills

`fusion`, `technical-drawing-and-layout-qa`.

## References

- [Inventor workflow notes](references/inventor-workflow.md)
