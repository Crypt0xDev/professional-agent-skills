# AutoCAD 3D modeling protocol

## Setup

- Confirm units and the UCS strategy; model relative to WCS with documented UCSs.
- Separate layers for solids by element or material.

## Modeling rules

- Prefer solids (EXTRUDE, PRESSPULL, REVOLVE, SWEEP, LOFT) for objects with volume; surfaces for terrain-like or freeform shapes; meshes only when required.
- Boolean operations on clean, closed profiles; check with MASSPROP that solids are valid and volumes plausible.
- Keep solids watertight for export to analysis or printing.

## Views and sections

- Generate 2D from 3D with section planes, FLATSHOT or model documentation views (VIEWBASE, VIEWSECTION) where available.
- Do not redraw sections independently of the model when they can be generated.

## Verification

- Compare MASSPROP volume with a hand calculation for at least one solid.
- Check bounding box dimensions against design dimensions.

## Sources

- Autodesk AutoCAD 2026 help (3D modeling): https://help.autodesk.com/view/ACD/2026/ENU/
