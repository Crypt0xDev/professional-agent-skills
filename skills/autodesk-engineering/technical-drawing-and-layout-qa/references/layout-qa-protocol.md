# Layout QA protocol

Run on every sheet before delivery and record results.

| # | Check | Evidence |
|---|---|---|
| 1 | Sheet size and orientation as specified | Layout or sheet properties |
| 2 | Title block complete and correct | Field values |
| 3 | Every viewport at a standard scale, labeled | Viewport properties, scale labels |
| 4 | Viewports locked | Viewport properties |
| 5 | Model geometry unchanged in size (spot-check a known dimension) | Measured value vs design |
| 6 | Annotation legible at print size | Computed printed text height |
| 7 | Line weights and types display correctly in output | Output inspection |
| 8 | North arrow, legend, key plan where needed | Visual check |
| 9 | Section, elevation and detail references resolve | Reference check |
| 10 | No content outside printable area or overlapping title block | Output inspection |
| 11 | Output file exists, opens, and has expected page count and size | File check |
| 12 | Only requested formats produced | Delivery list |

## Printed size relation

Printed height = model height × scale factor (e.g., 2.5 mm printed text at 1:50 requires 125 mm model-space height for non-annotative text).

## Sources

- ISO 5455, technical drawings scales (cited by number only; restricted text): https://www.iso.org
- ISO 128 series (cited by number only; restricted text): https://www.iso.org
- Specification "Estudio Ingeniería", section 8 (maintainer's brief, 2026-12-07).
