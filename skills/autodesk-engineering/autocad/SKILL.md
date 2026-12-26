---
name: autocad
description: AutoCAD application intelligence for DWG and DXF production in 2D and 3D - templates and units, layer standards, blocks with attributes, annotative text and dimensions, xrefs with relative paths, layouts and plotting, 3D solids and surfaces, sections and views from 3D, AUDIT, PURGE and eTransmit, plus a read-back verification protocol for every automated change through a connected AutoCAD MCP. Use whenever drawings are created, edited, checked, exported or delivered in AutoCAD or as DWG or DXF.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: application
---

# AutoCAD

## Purpose

Produce clean, standard-conforming DWG and DXF drawings and verify every change against the drawing database, not against assumptions.

## Activation

- DWG or DXF creation, editing, review or export.
- 2D plans, sections, details, site drawings; 3D solids and surfaces.
- Requests that mention AutoCAD or connected AutoCAD tools.

## Scope and exclusions

- In scope: drawing setup, organization, drafting, annotation, layouts, 3D modeling, file hygiene, verification.
- Out of scope: specialized toolset workflows, civil objects (`civil-3d`), design decisions.

## Required inputs and default assumptions

| Input | Default assumption |
|---|---|
| Units and precision | Millimetres for buildings and parts, metres for sites; confirm with INSUNITS and the user |
| Template and layer standard | Client standard; otherwise a documented neutral standard |
| Coordinate strategy | From `spatial-and-geometric-reasoning` |
| Output formats | Only those requested (DWG version, DXF, PDF) |
| Language for layers and text | User's requested language |

## Professional principles

- **Draw at 1:1 in real units**; scale only viewports and annotation.
- **Layers carry meaning**: discipline, element, status; color and line type by layer.
- **Blocks for repetition** with attributes for data; insertion units set.
- **Annotative objects** for text, dimensions and hatches across scales.
- **Associative dimensions**; never override measured values to hide errors.
- **Xrefs with relative paths** and documented insertion points.
- **Clean files**: AUDIT and PURGE before delivery; eTransmit for packages.

## Decision framework

| Need | Approach |
|---|---|
| 2D documentation | Model space geometry at 1:1, layouts for sheets ([2D drafting protocol](references/autocad-2d-protocol.md)) |
| 3D massing or parts | Solids with clean booleans; views and sections generated ([3D modeling protocol](references/autocad-3d-protocol.md)) |
| Shared base drawings | Xrefs, not copies |
| Repeated elements | Blocks; dynamic blocks for variants |
| Exchange with other software | DXF or DWG of an agreed version; check on reimport |

## Calculations and standards

- Areas, lengths and coordinates read from the drawing are verified with `engineering-calculations`.
- Layer naming may follow a client standard or a national CAD standard; cite it.

## Workflow

1. Inspect: units, limits, layers, blocks, xrefs, layouts, drawing profile.
2. Plan changes and the verification for each.
3. Set up template, layers, styles.
4. Draft or model; annotate.
5. Verify with the [verification protocol](references/autocad-verification-protocol.md).
6. Layouts and output via `technical-drawing-and-layout-qa`.
7. AUDIT, PURGE, save in the agreed version; package.

## Tool selection and MCP integration

- When an AutoCAD MCP is connected: discover targets, confirm the drawing, run a health check, survey change impact before modifying existing entities, then read back results. Observed tool names are listed in the verification protocol; treat them as observed, not guaranteed.
- LISP execution was observed to be blocked; code execution tools are full-trust and require explicit approval.
- Without a connected tool: deliver step-by-step command instructions, scripts for review or a specification.

## Technical requirements

- Layer table documented; no geometry on layer 0 except inside blocks; no unused layers at delivery.
- Text styles and dimension styles defined; annotative scales set.
- Saved in the agreed DWG version; DXF only if requested.

## Safety considerations

- Never assume a command succeeded because no error was returned; read the result back.
- Never retry a timed-out write blindly; check the state first.
- Never erase or overwrite entities not created in this session without naming them and getting confirmation.

## Example

**Request:** "No AutoCAD connection here. Give me commands for a rectangular storage building, 12,400 x 8,200 mm outside, 200 mm walls, on an A3 landscape sheet at 1:50. Millimetres, DWG only, English layers, no client standard."

**Approach:**
1. Draw at 1:1 in millimetres; only the viewport is scaled.
2. With no client standard, propose neutral layers (assumption), with color and line type by layer.
3. Pair each step with a value to read back, because no error message does not prove success.

**Result:** (for review, not executed)

| Step | Command and input | Read back |
|:-|:-|:-|
| Units | `INSUNITS` 4 | Value is 4 |
| Layers | `-LAYER` Make `A-DIMS`, then Make `A-WALL` (left current) | Both listed; `CLAYER` is `A-WALL` |
| Outer face, on `A-WALL` | `RECTANG` 0,0 to 12400,8200 | `AREA`: 101,680,000 mm² (101.68 m²) |
| Inner face | `OFFSET` 200 inward | `AREA`: 93,600,000 mm² (93.60 m²) |
| Sheet | Layout tab: `PAGESETUP` A3 landscape, 1:1; `MVIEW`; `MSPACE` | Layout shows 420 x 297 mm; viewport active |
| Viewport | `ZOOM` 1/50XP, then lock | Plan measures 248 x 164 mm on paper |

Cross-check: wall area is 101.68 − 93.60 = 8.08 m², which equals the 40.4 m centreline x 0.2 m. Before delivery: associative dimensions on `A-DIMS`, then `AUDIT` and `PURGE`.

## Common mistakes

| Mistake | Correction |
|---|---|
| Drawing at plot scale | Draw at 1:1 |
| Everything on one layer | Use the layer standard |
| Exploded dimensions or overridden text | Associative, measured dimensions |
| Absolute xref paths | Relative paths |
| Renaming .dxf to .dwg | Export the native format or report that it cannot be produced |

## Failure recovery

- Corrupt drawing: RECOVER on a copy; AUDIT; report what changed.
- Busy application: wait and retry only operations that did not start.
- Unexpected results: undo or restore from the saved copy; re-plan.

## Quality assurance and acceptance criteria

- Verification protocol passed for every change; layers, blocks and dimensions conform; file audited and purged; outputs inspected.

## Deliverables

DWG or DXF files in the agreed version, layer standard note, verification record, transmittal package when requested.

## Related skills

`technical-drawing-and-layout-qa`, `spatial-and-geometric-reasoning`, `engineering-automation-safety`.

## References

- [AutoCAD 2D drafting protocol](references/autocad-2d-protocol.md)
- [AutoCAD 3D modeling protocol](references/autocad-3d-protocol.md)
- [AutoCAD verification protocol](references/autocad-verification-protocol.md)
