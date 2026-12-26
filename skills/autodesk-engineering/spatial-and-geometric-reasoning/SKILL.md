---
name: spatial-and-geometric-reasoning
description: Spatial and geometric reasoning for engineering models - coordinate reference systems, UTM and local grids, project base point and survey point, shared coordinates, transformations, rotations, scale factors, elevations and datums, insertion units, tolerances, orientation, topology and geometric validity across CAD, BIM, GIS and point clouds. Use whenever coordinates, georeferencing, alignment between files, units, orientation, elevations or geometric correctness matter.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: core
---

# Spatial and Geometric Reasoning

## Purpose

Keep every model, drawing and dataset in the right place, at the right scale and orientation, with geometry that is valid and measurable.

## Activation

- Georeferencing, coordinate systems, survey data, point clouds, GIS layers.
- Linking or exchanging files between applications.
- Elevation, datum, rotation, unit or scale questions.
- Geometric validity checks (closed boundaries, duplicates, gaps, overlaps).

## Scope and exclusions

- In scope: CRS selection and documentation, transformations, origins, units, elevations, tolerances, geometric validity.
- Out of scope: geodetic surveying procedures in the field (licensed surveyor) and application-specific commands.

## Required inputs and default assumptions

| Input | Default assumption |
|---|---|
| Coordinate reference system | Ask; for Peru, the project usually states a UTM zone on WGS 84 — confirm, never assume |
| Vertical datum and benchmark | Ask; never mix datums |
| Survey data source and accuracy | Ask; record accuracy |
| Units of each file | Inspect; do not trust file names |
| True north vs project north | Ask; document the angle |

## Professional principles

- **Model at true size and in real units**: 1 drawing unit = 1 declared unit.
- **One coordinate strategy per project**, documented and shared.
- **Keep geometry near the origin internally** where large coordinates cause precision problems, with a documented transformation to survey coordinates.
- **Elevations have a datum**; relative levels state their reference.
- **Tolerances are explicit**: modeling, survey and construction tolerances differ.
- **Topology matters**: closed, non-overlapping, non-duplicated geometry for areas, surfaces and solids.

## Decision framework

| Situation | Decision |
|---|---|
| Site with survey control | Survey coordinates in a documented CRS; local model origin with transformation |
| Building only, no survey | Local coordinates; record the intended georeference as pending |
| Linking files from different sources | Verify units, origin, rotation and elevation before linking |
| Large coordinates (UTM) in modeling apps | Use shared or acquired coordinates; avoid moving geometry far from the internal origin |
| Point cloud registration | Check registration report and control residuals |

See [coordinate strategy checklist](references/coordinate-strategy.md).

## Calculations and standards

- Transformations (translation, rotation, scale) are written as equations and checked on known points.
- Distances, bearings and areas are computed with stated precision via `engineering-calculations`.

## Workflow

1. Inventory files with units, origins, CRS and datums.
2. Define the project coordinate strategy and document it.
3. Verify two or more known points in each file against the reference.
4. Apply and record transformations; never silently move geometry.
5. Check geometric validity before quantities or exchange.

## Tool selection and MCP integration

- Read drawing and model information (units, base points, coordinate systems) through connected tools before linking or editing.
- Civil 3D tools observed in this environment use [east, north] order; AutoCAD and 3ds Max use [x, y, z]; confirm the convention of each tool before passing coordinates.

## Technical requirements

- Coordinate strategy document: CRS code, zone, datum, units, origin, rotation, scale factor, control points.
- Insertion units set explicitly for blocks and xrefs.

## Safety considerations

- Wrong coordinates or datums can place infrastructure, excavations or utilities incorrectly; treat georeferencing errors as critical defects.

## Example

**Request:** "Georeference our building grid, drawn in metres. The survey report states WGS 84 / UTM zone 18S. Local A (0, 0) = E 278500.000, N 8664200.000. Local B (100, 0) = E 278580.000, N 8664260.000. Check point C, local (50, 40), was surveyed at E 278516.012, N 8664261.991. Tolerance is 20 mm."

**Approach:**
1. Derive rotation and scale from A and B, and keep C as an independent check.
2. Keep the model near its local origin and record the transformation instead of moving geometry.
3. Leave elevation pending, since no vertical datum was given.

**Result:**

- Scale = √(80² + 60²) / 100 = 1.000
- Rotation = atan(60/80) = 36.870° counterclockwise from grid east
- E = 278500.000 + 0.8x − 0.6y
- N = 8664200.000 + 0.6x + 0.8y

| Point C | E (m) | N (m) |
|---|---|---|
| Computed | 278516.000 | 8664262.000 |
| Surveyed | 278516.012 | 8664261.991 |
| Difference | +0.012 | −0.009 |

Horizontal error = 0.015 m ≤ 0.020 m: **pass**.

**Pending:** vertical datum and benchmark. The angle refers to grid north, not true north.

## Common mistakes

| Mistake | Correction |
|---|---|
| Moving a model to "fix" alignment | Use shared coordinates or documented transformations |
| Mixing metres and millimetres | Inspect units per file |
| Ignoring rotation to true north | Document and apply the angle |
| Assuming a UTM zone | Confirm with survey data |

## Failure recovery

- Misaligned link: unlink, inspect units and base points, re-link with the documented strategy.
- Unknown CRS in legacy data: compare with known features; mark as unverified.

## Quality assurance and acceptance criteria

- Known points match within the stated tolerance in every file.
- The coordinate strategy is documented and applied consistently.
- Geometry used for quantities is closed and valid.

## Deliverables

Coordinate strategy document, transformation records, control-point check table.

## Related skills

`engineering-calculations`.

## References

- [Coordinate strategy checklist](references/coordinate-strategy.md)
