---
name: civil-3d
description: Civil 3D application intelligence for infrastructure models - COGO points and point groups, TIN surfaces from survey data, surface analysis, alignments, profiles, assemblies and corridors, sample lines and cross sections, grading, pipe and pressure networks, earthwork volumes, data shortcuts, labels and plan production, with InfraWorks for context models and Map 3D for GIS, and safe automation through a connected Civil 3D MCP. Use whenever terrain, roads, grading, drainage networks or earthworks are modeled or documented in Civil 3D.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: application
---

# Civil 3D

## Purpose

Turn survey data and design criteria into dynamic infrastructure models whose profiles, sections, volumes and sheets stay consistent.

## Activation

- Points, surfaces, alignments, profiles, corridors, pipe networks, grading, volumes.
- DWG files with Civil 3D objects; data shortcuts; plan production.
- InfraWorks or Map 3D context tasks.

## Scope and exclusions

- In scope: Civil 3D object workflows, styles and labels, data shortcuts, quantities, outputs.
- Out of scope: design criteria, hydraulic sizing, generic AutoCAD drafting (`autocad`).

## Required inputs and default assumptions

| Input | Default assumption |
|---|---|
| Survey data with CRS and datum | Required |
| Drawing coordinate system and units | Inspect; confirm with the user |
| Design criteria | From the project or the applicable standard (`engineering-standards-and-compliance`); never universal values |
| Template and styles | Client template; otherwise documented defaults |
| Data shortcut structure | Ask for multi-drawing projects |

## Professional principles

- **Validate survey points** before building surfaces: outliers, duplicates, codes, breaklines.
- **Surfaces reflect reality**: boundaries, breaklines, no false triangles.
- **Dynamic relationships**: alignments drive profiles and corridors; keep them linked.
- **Criteria-driven design**: design checks and criteria files from project standards.
- **Volumes are checked** against order-of-magnitude estimates.

## Decision framework

| Need | Object |
|---|---|
| Existing ground | TIN surface from points and breaklines |
| Linear infrastructure | Alignment, profile, assembly, corridor |
| Platforms and pads | Feature lines and grading |
| Gravity drainage | Pipe network with rules from criteria |
| Pressure water | Pressure network |
| Multi-drawing projects | Data shortcuts |

See [Civil 3D workflow notes](references/civil-3d-workflow.md).

## Calculations and standards

- Volumes (surface comparison or average end area), slopes and stations verified with `engineering-calculations`.
- Criteria values sourced through `engineering-standards-and-compliance`.

## Workflow

1. Inspect drawing settings, coordinate system, existing objects.
2. Import and validate points; build and check surfaces.
3. Create alignments and profiles with criteria.
4. Assemblies and corridors; sample lines and sections.
5. Networks and grading.
6. Volumes and reports; plan production; QA.

## Tool selection and MCP integration

- When a Civil 3D MCP is connected: start with its health check; objects are identified by name; coordinates are [east, north] in drawing units; read surfaces, alignments and profiles before modifying; use the Python fallback only with review. Use the AutoCAD MCP for generic geometry.
- InfraWorks for conceptual context; Map 3D for GIS queries and coordinate transformations.

## Technical requirements

- Surface definitions documented (data sources, boundaries, breaklines, edits).
- Labels and styles per template; stations and elevations at stated precision.

## Safety considerations

- Never delete COGO points or surfaces without naming them and getting confirmation.
- Earthworks and slopes require geotechnical and professional review.

## Example

**Request:** "Civil 3D reports 905 m³ of fill for a flat 40 x 25 m pad at elevation 102.00, vertical edges, no stripping. Ground is almost a plane, with corners at 101.20, 101.40, 101.30 and 101.10. Point 118, inside the pad, is at 98.15; its neighbours average 101.25. EPSG:25830, metres, elevations from site benchmark. Is the volume right?"

**Approach:**
1. Check the order of magnitude by hand before accepting the volume.
2. Trace the difference to the survey points, not the volume tool.
3. Propose the edit, but delete nothing without confirmation.

**Result:**

| Check | Value |
|:-|:-|
| Mean ground elevation | 101.25 |
| Mean fill depth | 102.00 − 101.25 = 0.75 m |
| Expected fill | 1,000 m² x 0.75 m = **750 m³** |
| Reported fill | 905 m³ (+155 m³, +20.7%) |

**Finding: do not issue 905 m³.** Point 118 sits 3.10 m below its neighbours. As an inverted cone, it would explain the excess if its triangles cover about 150 m² (150 x 3.10 / 3 = 155 m³).

**Next step:** check point 118 in the field record. If it is an error, may I exclude it from the surface, keeping the COGO point, and document the edit? If it is a real pit, keep it and survey its edges.

## Common mistakes

| Mistake | Correction |
|---|---|
| Building surfaces from unvalidated points | Validate first |
| Breaking dynamic links | Keep object relationships |
| Universal radii or slopes | Criteria from project standards |
| Volumes reported unchecked | Order-of-magnitude check |

## Failure recovery

- Bad triangles: add boundaries and breaklines; edit with documented reasons.
- Corridor errors: check assembly targets, regions and frequencies.
- Tool failure: fall back to read-only inspection and documented manual steps.

## Quality assurance and acceptance criteria

- Survey validated; surfaces documented; criteria checks pass or deviations justified; volumes checked; sheets verified.

## Deliverables

Civil 3D drawings, data shortcuts, surfaces, alignments, profiles, sections, networks, volume reports, plan and profile sheets.

## Related skills

`spatial-and-geometric-reasoning`, `autocad`, `engineering-automation-safety`.

## References

- [Civil 3D workflow notes](references/civil-3d-workflow.md)
