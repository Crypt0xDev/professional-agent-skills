---
name: fusion
description: Autodesk Fusion (formerly Fusion 360) application intelligence - parametric and direct modeling, components and joints, sheet metal, drawings, simulation studies, generative design, CAM setups, tool libraries, toolpaths, simulation and post-processing for CNC milling, turning and additive manufacturing, plus PowerMill for advanced multi-axis machining. Use whenever product design, prototyping, CAM programming or manufacturing preparation is done in Fusion or PowerMill.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: application
---

# Fusion

## Purpose

Take parts from design to manufacturing in one connected environment, with toolpaths verified before any machine runs them.

## Activation

- Fusion designs, components, joints, drawings, simulation and generative design.
- CAM setups, toolpaths, post-processing, additive preparation.
- PowerMill for complex multi-axis machining.

## Scope and exclusions

- In scope: modeling, assemblies, drawings, simulation setup, generative design studies, CAM programming and verification.
- Out of scope: running machines, machine safety procedures (shop responsibility), design decisions.

## Required inputs and default assumptions

| Input | Default assumption |
|---|---|
| Design requirements and material | From the design brief; ask if missing |
| Machine, controller and post-processor | Ask; never assume |
| Stock, fixturing and work offsets | Ask |
| Tool library | Shop library; otherwise documented assumptions |
| Licensing and cloud storage policy | Ask; some features consume cloud credits or need extensions |

## Professional principles

- **Timeline reflects intent**: named parameters, components rather than bodies for parts.
- **Joints model real motion**.
- **CAM starts from setup**: stock, origin and fixturing match the shop.
- **Simulate toolpaths** for collisions, gouges and rest material before posting.
- **Post-processor matches the machine**; output reviewed before use.
- **Cloud-dependent features** are disclosed before use.

## Decision framework

| Need | Feature |
|---|---|
| Quick prototypes | Direct or parametric modeling with joints |
| Lightweight optimized parts | Generative design with clear constraints and validation |
| 2.5- and 3-axis milling | Fusion CAM |
| Complex 5-axis, high-speed finishing | PowerMill |
| Additive | Fusion additive setup with orientation and supports |

See [CAM verification checklist](references/cam-verification.md).

## Calculations and standards

- Feeds and speeds from tool manufacturer data adjusted by the shop; never presented as guaranteed.
- Simulation and generative results validated with a mesh check and a hand calculation (`engineering-calculations`).

## Workflow

1. Model with intent; assign materials.
2. Assemble with joints; check interference.
3. Simulate or study where required.
4. Drawings and exports.
5. CAM setups, toolpaths, simulation.
6. Post-process; review G-code header, tools and offsets; deliver for shop verification.

## Tool selection and MCP integration

- Check whether a Fusion or PowerMill MCP is connected. If none is, deliver procedures, setup sheets and specifications; any API script is reviewed and approved before running.

## Technical requirements

- Setup sheet: machine, post, stock, WCS, fixtures, tools, operations, cycle time estimate.
- Exports: STEP, DXF for profiles, drawings as PDF only if requested.

## Safety considerations

- G-code is never sent to a machine from this framework; operators verify with dry runs per shop procedure.

## Example

**Request:** "Write the setup sheet for a 6061-T6 cover, finished 120 × 80 × 12 mm. 3-axis mill, Fanuc controller, our post `shop-fanuc-3x`. Stock 126 × 86 × 15 mm, vise gripping the bottom 5 mm. G54 at stock top centre. Shop data: T1 50 mm face mill, 3,000 rpm, 1,200 mm/min; T2 10 mm 3-flute end mill, 8,000 rpm, 0.05 mm/tooth."

**Approach:**
1. Check depths against the fixture: the jaws reach Z-10, but the part bottom is at Z-13, so one setup cannot finish the profile.
2. Split into two setups and stop the first contour 1 mm above the jaws.
3. Calculate T2 feed from shop data: 8,000 × 3 × 0.05 = 1,200 mm/min.

**Result:**

3-axis mill, Fanuc, post `shop-fanuc-3x`; stock 126 × 86 × 15 mm; vise: bottom 5 mm; G54 stock top centre; T1 50 mm face mill, 3,000 rpm; T2 10 mm 3-flute, 8,000 rpm; both 1,200 mm/min.

| Setup | Operation | Tool | Depth |
|:-|:-|:-|:-|
| 1, G54 | Face 1 mm | T1 | Z-1 |
| 1, G54 | Contour 120 × 80 | T2 | Z-9 |
| 2, flipped, gripping 6 mm of finished profile | Face 2 mm to 12 mm thickness | T1 | 2 mm |
| 2 | Contour remaining 4 mm | T2 | 4.5 mm, 0.5 mm overlap |

**Open before posting:** shop confirms the setup 2 origin; simulate with stock, holders and vise; take cycle time from that simulation. The operator performs a dry run.

## Common mistakes

| Mistake | Correction |
|---|---|
| Bodies instead of components | Use components |
| Wrong WCS | Match the shop's origin |
| Skipping toolpath simulation | Simulate with stock and holders |
| Generic post-processor | Use the machine's post |

## Failure recovery

- Timeline errors: repair references from the first failing feature.
- Gouges or collisions in simulation: adjust tools, holders, strategies or fixturing.

## Quality assurance and acceptance criteria

- Toolpaths simulated without collisions; post output reviewed; drawings match the model.

## Deliverables

Fusion designs, drawings, CAM setups, setup sheets, posted NC files for shop review, simulation reports.

## Related skills

`inventor`, `engineering-automation-safety`.

## References

- [CAM verification checklist](references/cam-verification.md)
