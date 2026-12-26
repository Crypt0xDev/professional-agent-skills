# Civil 3D workflow notes

## Point validation

Duplicates, zero or extreme elevations, wrong descriptions, points outside the site, missing breakline codes.

## Surface definition record

| Item | Content |
|---|---|
| Point groups used | |
| Breaklines | |
| Boundaries | |
| Edits (with reason) | |
| Triangulation settings | |

## Observed Civil 3D MCP (2026-12-07; not guaranteed)

Health check, drawing info, list surfaces, alignments, point groups, pipe networks and styles, create COGO points, TIN surfaces, alignments and surface profiles, sample surfaces and profiles, station and point conversions, Python fallback. Coordinates are [east, north].

## InfraWorks and Map 3D

- InfraWorks 2026 is active; use for conceptual context models and early alternatives; transfer to Civil 3D for detailed design.
- Map 3D toolset handles GIS data and coordinate transformations.

## Sources

- Autodesk Civil 3D 2026 help: https://help.autodesk.com/view/CIV3D/2026/ENU/
- Autodesk InfraWorks 2026 release notes: https://help.autodesk.com/cloudhelp/ENU/IWWhatsNew/
- civil3d-mcp server instructions observed in this environment (2026-12-07).
