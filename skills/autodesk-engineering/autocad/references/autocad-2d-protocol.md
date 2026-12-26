# AutoCAD 2D drafting protocol

## Setup

1. Confirm INSUNITS, LUNITS, LUPREC, AUNITS and MEASUREMENT (metric).
2. Load template or create layers, text styles, dimension styles, multileader styles.
3. Set annotative scales needed by the layouts.

## Layer standard (example structure, adapt to client)

`Discipline-Element-Status`, e.g., `A-WALL`, `A-DOOR`, `A-ANNO-DIMS`, `S-COLS`, `E-LITE`, `P-PIPE`, `C-TOPO`. Spanish names are used when the user requests them (e.g., `A-MURO`, `A-PUERTA`).

## Drafting rules

- Closed polylines for areas and boundaries.
- Object snaps and exact coordinates; no eyeballed geometry.
- Hatches associative and on their own layers.
- Blocks with base point at a logical insertion location; attributes for tags.
- Dimensions on annotation layers; chains for axes and openings; overall dimensions.

## Before delivery

AUDIT (fix errors), PURGE (including regapps when appropriate), check xref paths, set layer states, zoom extents, save.

## Sources

- Autodesk AutoCAD 2026 help: https://help.autodesk.com/view/ACD/2026/ENU/
