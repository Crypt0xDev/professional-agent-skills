# AutoCAD verification protocol

Apply to every automated or scripted change.

## Before

1. Discover available targets; confirm the intended drawing (path, name, process) with the user if more than one is open.
2. Run the health check once.
3. Read the drawing profile: units, layers, entity counts, extents.
4. For changes to existing entities, survey the change impact and name the affected handles.
5. Save a copy or confirm an undo point.

## During

- One logical change per operation; prefer dry runs when offered.
- Busy or queue-full responses mean the operation did not start: wait and retry.
- A timeout means the state is unknown: query before any retry.

## After (read-back)

| Change | Read-back evidence |
|---|---|
| Entity created | Query by handle or layer; check type, layer, coordinates, dimensions |
| Entity modified | Compare properties before and after |
| Layer created | Layer list includes it with intended properties |
| Text updated | Read text contents and style |
| File saved or exported | File exists, size and hash or timestamp changed, reopens |
| Output artifact | Verify checksum when the tool provides one before reading |

Report the task result once when the tool provides a reporting call.

## Observed tool names (dwg-mcp, 2026-12-07; not guaranteed)

`dwg_list_available_targets`, `dwg_switch_target`, `dwg_health`, `dwg_get_drawing_profile`, `dwg_get_drawing_info`, `dwg_list_layers`, `dwg_query_entities`, `dwg_get_entity_properties`, `dwg_survey_change_impact`, `dwg_capture_view_image`, `dwg_export_dxf`, `dwg_save_drawing`, `dwg_report_task_result`. Code execution (`dwg_send_code`) is full-trust; LISP execution was observed as blocked.

## Sources

- dwg-mcp server instructions observed in this environment (2026-12-07).
- Autodesk AutoCAD 2026 help: https://help.autodesk.com/view/ACD/2026/ENU/
