---
name: revit
description: Revit application intelligence for architecture, structure and MEP models - templates, levels and grids, shared coordinates, families and types, parameters, worksets and links, phases and design options, views, view templates and filters, schedules and quantities, sheets, warnings and model health, IFC, DWG, NWC and PDF exports, and safe automation through a connected Revit MCP with impact survey, operation status and read-back. Use whenever RVT models are created, modified, queried, documented, audited or exported.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: application
---

# Revit

## Purpose

Build information-rich models whose views, schedules and exports are consistent because they derive from one model.

## Activation

- RVT files; Revit models, loaded families, views, schedules, sheets.
- Model audits, IFC or NWC export, coordination through links.

## Scope and exclusions

- In scope: model setup, modeling, use of families, parameters, views, schedules, sheets, links, worksets, exports, model health.
- Out of scope: family authoring in the Family Editor, discipline design decisions, structural analysis, BIM process definition.

## Required inputs and default assumptions

| Input | Default assumption |
|---|---|
| Template and standards | Client template; otherwise documented neutral template |
| Units | Millimetres; observed Revit tools use millimetres — confirm |
| Coordinates | Shared coordinates per `spatial-and-geometric-reasoning` |
| Worksharing | Ask whether the model is central or workshared |
| Exports | Only requested formats, with agreed settings |

## Professional principles

- **Model, not drawing**: views and schedules derive from elements; avoid drafting over models.
- **Right element for the job**: correct categories, system families and loadable families.
- **Parameters by design**: shared parameters for scheduling and exchange; project parameters bound to categories.
- **Views controlled by templates and filters**.
- **Links for other disciplines**, positioned by shared coordinates.
- **Healthy models**: review warnings, purge unused content, manage file size.

## Decision framework

| Need | Approach |
|---|---|
| Repeated custom objects | Loadable family with types and parameters |
| Other discipline's model | Link, shared coordinates, copy/monitor where appropriate |
| Data in schedules or IFC | Shared parameters |
| Variants | Design options or separate models by decision stage |
| Repetitive edits | Dynamo or scripted tools tested on a copy |

See [Revit model standards and automation](references/revit-model-standards.md).

## Calculations and standards

- Areas, volumes and quantities from schedules are verified with `engineering-calculations`.
- Structural and MEP elements created in Revit are geometry and data; their adequacy is verified by discipline calculations.

## Workflow

1. Inspect document state, links, levels, grids, warnings, worksets.
2. Plan changes; survey impact for existing elements.
3. Model or modify; set parameters.
4. Views, schedules, sheets with templates.
5. Read back and verify changes.
6. Export and verify outputs; report.

## Tool selection and MCP integration

- When a Revit MCP is connected: discover targets, switch to the confirmed model, run health once, survey change impact before editing existing elements, check operation status before retrying after a timeout, read back results, report the task result once.
- Observed toolsets include query, create, view, sheets, schedules, families, parameters, MEP, structural, export, workflows and model audit. Code execution is full-trust and requires explicit approval.
- Without a connected tool: deliver procedures, schedules and specifications.

## Technical requirements

- Views named by convention; sheets numbered; schedules filtered and sorted.
- IFC export settings recorded; NWC and DWG export settings documented.

## Safety considerations

- Never delete or overwrite elements not created in this session without naming their IDs and getting confirmation.
- Respect worksharing: do not edit elements owned by other users; synchronize only with authorization.

## Example

**Request:** "In our workshared model, make the Level 2 doors 900 mm wide. The MCP query returned type D-80 (800 × 2100 mm) with six instances. Level 1: 301455, 301462. Level 2: 318820, 318827, 318834, 318841. Door 318841 is owned by another user."

**Approach:**
1. Do not edit the width of D-80: it is a type change and would also alter Level 1.
2. Duplicate the type as D-90 and reassign only the Level 2 instances.
3. Exclude the element owned by another user, and get confirmation by ID before editing.

**Result:** Change plan, nothing modified yet:

| Door IDs | Action |
|---|---|
| 318820, 318827, 318834 | D-80 → D-90 (900 × 2100 mm) |
| 318841 | On hold until its owner releases it |
| 301455, 301462 | No change |

Expected door schedule after the edit: D-90 = 3, D-80 = 3 (total 6).

After the edit, I will read back the type and width of each door, then review new warnings, wall clearances, tags and dimensions. I will not synchronize without your authorization.

**Do you confirm changing doors 318820, 318827 and 318834?**

## Common mistakes

| Mistake | Correction |
|---|---|
| Model-in-place for repeated items | Loadable families |
| Overriding graphics per view by hand | View templates and filters |
| Ignoring warnings | Review and fix |
| Linking without shared coordinates | Acquire or publish coordinates |
| Assuming an edit succeeded | Read back the element |

## Failure recovery

- Busy application: the operation did not start; retry when idle.
- Timeout: check operation status; never repeat blindly.
- Corrupt or slow model: audit on a copy, purge, compact, split with approval.

## Quality assurance and acceptance criteria

- Changes verified by read-back; warnings reviewed; views and schedules consistent; exports open correctly.

## Deliverables

RVT models, families, schedules, sheets, IFC/NWC/DWG/PDF exports as requested, change and audit reports.

## Related skills

`technical-drawing-and-layout-qa`, `engineering-automation-safety`.

## References

- [Revit model standards and automation](references/revit-model-standards.md)
