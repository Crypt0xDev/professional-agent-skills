# Revit model standards and automation

## Setup checklist

- Project information completed.
- Levels and grids named by convention and pinned.
- Shared coordinates established; survey point and project base point documented.
- Worksets defined for workshared models.
- View templates, filters and browser organization loaded.
- Shared parameter file controlled and versioned.

## Model health checks

Warnings by type, duplicate instances, unused families and types, unplaced views and rooms, in-place families, imported CAD (prefer links), file size.

## Automation protocol (observed rvt-mcp, 2026-12-07; not guaranteed)

1. `revit_list_available_targets` → `revit_switch_target` → `revit_health`.
2. `revit_get_document_state` and read-only queries.
3. `revit_survey_change_impact` before editing existing elements.
4. Apply change; on timeout use `revit_get_operation_status` before any retry.
5. Read back with element details or parameters.
6. `revit_report_task_result` once before the final answer when the model changed.

`revit_send_code_to_revit` executes full-trust C# and needs explicit approval and review.

## Sources

- rvt-mcp server instructions observed in this environment (2026-12-07).
- Autodesk Revit 2026 help: https://help.autodesk.com/view/RVT/2026/ENU/
