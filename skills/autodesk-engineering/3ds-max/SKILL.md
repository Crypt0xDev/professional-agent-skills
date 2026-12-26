---
name: 3ds-max
description: "3ds Max application intelligence for engineering and architectural visualization - system units and scale, importing and linking DWG, RVT, FBX and Civil 3D data, clean geometry, modifiers, physical materials, Arnold or other renderers, sun and sky and HDRI lighting, physical cameras, render settings, render elements, EXR and 16-bit outputs, animation and safe automation through a connected 3ds Max MCP with undo history. Use when still renders of a CAD or BIM model are needed, or scenes are prepared, rendered, animated or exported in 3ds Max."
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: application
---

# 3ds Max

## Purpose

Prepare truthful, well-lit scenes from engineering models and render them to specification.

## Activation

- MAX files; renders and animations; imports from AutoCAD, Revit, Civil 3D or Inventor.
- Materials, lighting, cameras, render settings, exports.

## Scope and exclusions

- In scope: scene setup, import and linking, geometry cleanup, materials, lighting, cameras, rendering, exports, automation.
- Out of scope: design changes (owning discipline), visual strategy.

## Required inputs and default assumptions

| Input | Default assumption |
|---|---|
| Source models and units | Inspect; system unit matches the source |
| Views and outputs | From the visualization brief |
| Renderer | Arnold or the user's renderer; ask |
| Material intent | From specifications; assumptions labeled |

## Professional principles

- **Scale check first**: system units and imported dimensions verified.
- **Link when the source will change**; import when it is final.
- **Clean geometry**: normals, duplicates, smoothing, instancing.
- **Physical materials and lights** with real-world values.
- **Camera like a photographer**: realistic focal lengths, vertical correction for architecture.
- **Never alter design dimensions** to compose an image.

## Decision framework

| Need | Approach |
|---|---|
| Revit or AutoCAD source in progress | File link with presets |
| Final static model | Import and optimize |
| Exterior daylight | Sun positioner with location and time |
| Interior | Physical lights with photometric data where available |
| Post-production flexibility | Render elements or AOVs, EXR |

See [scene setup and render checklist](references/scene-render-checklist.md).

## Calculations and standards

- Sun position from location and date; camera field of view from focal length and sensor; image resolution from print size and resolution via `engineering-calculations`.

## Workflow

1. Set units; link or import; verify three dimensions.
2. Clean and organize (layers, naming, instancing).
3. Materials; lighting; cameras.
4. Test renders at low resolution.
5. Final renders and exports; truthfulness check.

## Tool selection and MCP integration

- When a 3ds Max MCP is connected: start with its health check; objects are identified by name; positions [x, y, z] in scene units; rotations in Euler degrees; changes enter the undo history. Read scene information before modifying; Python and MAXScript execution are full-trust and require approval.
- Never reset or close scenes, or overwrite files, without explicit confirmation.

## Technical requirements

- Output: resolution, format (EXR, PNG 16-bit or as requested), color management, frame range for animation.
- Scene saved with relative asset paths; missing assets resolved.

## Safety considerations

- Rendering long sequences can occupy the user's machine; confirm before starting long renders.

## Example

**Request:** "Set up an exterior daylight render of our warehouse. The Revit model is in millimetres and still changing. After linking, 3ds Max measures 1181.1 for the 30,000 mm length, 244.09 for the 6,200 mm ridge and 118.11 for the 3,000 mm door. Arnold, 35 mm lens, 36 mm sensor width, A2 landscape print at 200 ppi. Site: Murcia, 21 June, 10:00 local time."

**Approach:** Check scale before materials or lighting. Keep a file link because the source is changing. Compute the camera and output values, and fix the units instead of scaling geometry.

**Result:**

- **Scale finding:** all three ratios equal 25.4, so the scene is in inches. Set the system unit to millimetres in a new scene, relink, and remeasure all three. Keep the current file untouched.

| Setting | Value |
|---|---|
| Horizontal field of view | 2 × atan(36 / 70) = 54.4° |
| Resolution | 4678 × 3308 px |
| Sun | Sun positioner: Murcia, 21 June, 10:00, daylight saving on |
| Camera | Vertical correction on |
| Output | EXR with AOVs |

- **Assumption to confirm:** façade material, light grey metal panel.
- **Approval needed:** the final render starts only after you accept a low-resolution test.

## Common mistakes

| Mistake | Correction |
|---|---|
| Wrong system units | Match source units |
| Scaling geometry to fit the view | Move the camera |
| Overexposed lighting | Physical exposure control |
| Missing textures on delivery | Resolve asset paths |

## Failure recovery

- Import failures: re-export from source with correct settings; try FBX.
- Render crashes: reduce memory use, proxies, render regions to isolate.

## Quality assurance and acceptance criteria

- Dimensions verified; outputs match the specification; no unintended geometry changes.

## Deliverables

MAX scene files, renders, animations, export files, render settings note.

## Related skills

`engineering-automation-safety`, `revit`, `autocad`.

## References

- [Scene setup and render checklist](references/scene-render-checklist.md)
