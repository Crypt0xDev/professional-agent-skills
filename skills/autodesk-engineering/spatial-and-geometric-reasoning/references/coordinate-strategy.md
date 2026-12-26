# Coordinate strategy checklist

## Document per project

- CRS name and EPSG code (if georeferenced).
- Vertical datum and benchmark description.
- Units for plan and elevation.
- Project origin and its survey coordinates.
- Rotation between project north and true or grid north.
- Combined scale factor, if survey distances must be reconciled with grid distances.
- Control points with coordinates and accuracy.

## Per-application notes

| Application | Concept |
|---|---|
| AutoCAD | World Coordinate System; geographic location; insertion units; xref insertion point |
| Revit | Internal origin, project base point, survey point, shared coordinates (acquire or publish) |
| Civil 3D | Drawing coordinate system and zone; point coordinates as easting and northing |
| Navisworks | Units and transform per appended model |
| ReCap | Registration, scan coordinate system, export units |
| 3ds Max | System unit scale; display units; import units |

## Validation test

1. Pick at least two known points (three for rotation and scale checks).
2. Read their coordinates in every file.
3. Compute differences; compare with tolerance.
4. Record results in the control-point table.

## Sources

- EPSG geodetic parameter dataset: https://epsg.org
- Autodesk Revit help, coordinates topics: https://help.autodesk.com/view/RVT/2026/ENU/
- Autodesk Civil 3D help, coordinate systems: https://help.autodesk.com/view/CIV3D/2026/ENU/
