---
name: technical-drawing-and-layout-qa
description: Technical drawing conventions and sheet layout quality assurance - sheet sizes, title blocks, viewports and standard scales, annotation scaling, line types and weights, text heights, dimensions, hatches, symbols, legends, north arrows, sheet indexes, plot styles and output verification, including the rule that the real model is never scaled to fill a sheet. Use when producing, checking or correcting drawing sheets, layouts, viewports, plots or printed and exported documentation from AutoCAD, Revit, Civil 3D or Inventor.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: discipline
---

# Technical Drawing and Layout QA

## Purpose

Produce sheets that are legible, correctly scaled and consistent, and prove it by inspecting the actual output.

## Activation

- Creating or reviewing layouts, sheets, viewports, title blocks.
- Plotting, PDF or DWF export, sheet sets.
- Annotation scale, text, dimension and line-weight problems.

## Scope and exclusions

- In scope: drawing conventions, sheet composition, scales, annotation, plot configuration, layout QA protocol.
- Out of scope: the design content.

## Required inputs and default assumptions

| Input | Default assumption |
|---|---|
| Sheet size and orientation | Ask; ISO A-series common in Peru |
| Title block and project data | Client template; otherwise a neutral template |
| Scales per view | Chosen from standard scales to fit content without altering the model |
| Language of annotations | User's requested language |
| Output format | Only the requested formats |

## Professional principles

- **Model at 1:1; scale only the viewport**: never scale the real model to fill a sheet.
- **Standard scales** (ISO 5455 series such as 1:20, 1:50, 1:100, 1:200, 1:500; 1:25 and 1:75 are common practice but outside that series) unless the client specifies otherwise.
- **Annotation scales with the view**: text and dimensions print at the intended height.
- **Line weight hierarchy** communicates cut, projection and hidden elements.
- **Every sheet is self-explanatory**: title, scale, north, legend, references.
- **Verify the output**, not just the layout.

## Decision framework

| Situation | Action |
|---|---|
| Content does not fit at a standard scale | Change sheet size, split views or use a different standard scale |
| Mixed scales on one sheet | Scale label under each view |
| Text too small when plotted | Adjust annotation scale or text style, not the model |
| Dense drawings | Split into partial plans with key plan |

See [layout QA protocol](references/layout-qa-protocol.md).

## Calculations and standards

- Viewport scale, printed text height and sheet fit are computed: printed size = model size × scale.
- Drawing conventions per ISO 128 series and ISO 5455 scales (cited by number) or client standards.

## Workflow

1. Define sheet list, sizes, title block, scales.
2. Create viewports at standard scales; lock them.
3. Annotate with annotative styles; check line weights.
4. Fill title block fields.
5. Plot or export; inspect output files.
6. Run the layout QA protocol; record issues.

## Tool selection and MCP integration

- AutoCAD layouts and plot settings (`autocad`); Revit sheets and viewports (`revit`); Inventor drawings (`inventor`).
- Observed tools can capture views and analyze sheet layouts; use them to inspect before reporting.

## Technical requirements

- Title block: project, client, location, sheet title, number, scale, date, revision, author, checker, units.
- Plot: correct device, paper size, plot style, scale 1:1 for layouts, line weights on.

## Safety considerations

- Wrong scales or ambiguous dimensions can cause construction errors; dimensions govern over scaling.

## Example

**Request:** "Set up an A1 landscape sheet in AutoCAD with a 62 × 34 m floor plan and a 4.0 × 2.6 m stair detail. Our title block leaves 780 × 520 mm free. The model is in metres and text must print at 2.5 mm. Scale the plan up so it fills the sheet."

**Approach:**
1. Keep the model at 1:1 and scale only the viewports.
2. Choose the largest ISO 5455 scale that fits, even if some paper stays empty.
3. Lock and label each viewport, and use annotative text.

**Result:**

| View | Scale | Printed size (mm) | Fits 780 × 520? |
|---|---|---|---|
| Plan | 1:50 | 1240 × 680 | No |
| Plan | **1:100** | 620 × 340 | Yes |
| Stair | **1:20** | 200 × 130 | Yes, below the plan |

Stacked height: 340 + 130 = 470 mm, leaving 50 mm for gaps and view titles.

| Viewport | Zoom factor | 2.5 mm text in model |
|---|---|---|
| 1:100 | 10xp | 0.25 m |
| 1:20 | 50xp | 0.05 m |

**QA status: open.** Plot the layout at 1:1, then measure one known dimension and the text height on the PDF before issue.

## Common mistakes

| Mistake | Correction |
|---|---|
| Scaling the model to fit the sheet | Scale the viewport |
| Non-standard scale like 1:87.3 | Use a standard scale |
| Text unreadable when printed | Annotative styles and correct heights |
| Unlocked viewports | Lock after setting scale |
| Reporting a layout without plotting | Inspect the output |

## Failure recovery

- Output differs from layout: check plot style, scale, paper size and device.
- Viewport scale changed accidentally: restore and lock.

## Quality assurance and acceptance criteria

- Every viewport at a standard, labeled scale; model untouched; output inspected; title blocks complete.

## Deliverables

Sheet set, sheet index, plot configuration notes, layout QA record.

## Related skills

`autocad`, `revit`, `inventor`, `civil-3d`, `engineering-quality-assurance`.

## References

- [Layout QA protocol](references/layout-qa-protocol.md)
