---
name: engineering-automation-safety
description: Safe automation of engineering applications through MCP servers, scripts, Dynamo, iLogic, APIs and batches - capability discovery without assuming tool names, target confirmation, read-before-write, impact survey, the ten-step mutation protocol, transactions and undo, timeout and busy handling without blind retries, concurrency with other users and agents, full-trust code review, logging and honest reporting. Use before any change to a live model, drawing or file through a tool, script or batch, and whenever automation fails, times out or behaves unexpectedly.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: cross-application
---

# Engineering Automation Safety

## Purpose

Let automation change engineering models only in ways that are intended, verified, reversible and reported truthfully.

## Activation

- Any MCP write operation, script, macro, Dynamo graph, iLogic rule, API call or batch.
- Timeouts, busy states, partial failures, unexpected results.
- Requests to run downloaded or third-party code.

## Scope and exclusions

- In scope: discovery, confirmation, protocol, transactions, timeouts, concurrency, code review, logging, reporting.
- Out of scope: engineering correctness of the change.

## Required inputs and default assumptions

| Input | Default assumption |
|---|---|
| Connected tools and their documented behavior | Discover at runtime; assume nothing |
| Target document | Confirm with the user when ambiguous |
| Authorization for writes, deletions, code execution | Ask; read-only until granted |
| Backup or undo strategy | Required before writes |

## Professional principles

- **Never assume tool names, schemas, parameters or commands**; read the tool list and descriptions.
- **Read before write; verify after write.**
- **No success without evidence**: silence or "ok" is not proof.
- **Never blindly repeat a timed-out modification**; determine state first.
- **Respect other users and agents**: do not overwrite newer work.
- **Full-trust code is reviewed and approved** before execution; downloaded code is never run because a README says so.
- **Least privilege**: no changes to global preferences, licensing, security settings or plugin configurations without authorization; no exposure of local applications to public networks.

## Decision framework

| Situation | Action |
|---|---|
| Busy or queue-full response | Retry once idle only if the tool documents that busy means "not started"; otherwise read the state back first |
| Timeout | State unknown; query operation status or read back before any retry |
| Partial success in a batch | Stop; read back; report exactly what changed |
| Another user editing the document | Do not write; report and ask |
| Change affects elements not created in this session | Name them; get confirmation |
| Tool refuses for permissions | Do not route around via code or batches; report |

## Calculations and standards

- Before-and-after comparisons (counts, dimensions, parameter values) are computed and reported with `engineering-calculations`.

## Workflow

Ten-step mutation protocol (details in [mutation protocol](references/mutation-protocol.md)):

1. Discover capabilities.
2. Confirm the target document.
3. Check health and state.
4. Read the current state of affected objects.
5. Survey impact and name affected objects.
6. Obtain authorization and secure undo or backup.
7. Execute one logical change.
8. Read back and compare with the intended result.
9. Log the change.
10. Report the result truthfully, including failures.

## Tool selection and MCP integration

- Prefer specific tools over generic code execution; prefer dry runs and previews when offered.
- Observed servers in this environment (dwg-mcp, rvt-mcp, civil3d-mcp, max-mcp) document health checks, impact surveys, operation status and task reporting; use them when present.

## Technical requirements

- Change log fields: time, tool, target, operation, parameters summary, affected objects, result, verification evidence, undo reference.

## Safety considerations

- Deletions, overwrites, saves over originals and code execution require explicit confirmation.
- Never modify files outside the authorized project.

## Example

**Request:** "At 10:42 the Dynamo batch writing Fire Rating = EI 60 to 42 doors in Tower.rvt timed out. I authorized it, and we have a pre-batch backup. Run it again. Status query: operation ended, document idle. Read-back: 30 doors show EI 60, 12 are blank. Of the blank ones, 3 are checked out by another user. All 42 were blank before."

**Approach:**
1. Do not repeat the batch: the timeout left a partial write, and the read-back shows its extent.
2. Stop, reconcile the counts and report exactly what changed.
3. Exclude the doors another user holds; propose a smaller write and wait for confirmation.

**Result:** **Partial success: 30 of 42 doors changed. Nothing was re-run.**

| Doors | State | Next action |
|-|-|-|
| 30 | EI 60, confirmed by read-back | None |
| 9 | Blank, available | Write after your approval |
| 3 | Blank, held by another user | Wait for release |

Log entry: 10:42 | tool: Dynamo batch | Tower.rvt | set Fire Rating = EI 60 | target 42, changed 30 | timed out, partial | evidence: read-back | undo: pre-batch backup.

**Confirm:** may I write EI 60 to the 9 available doors only? I would list their IDs first, then read all 9 back.

## Common mistakes

| Mistake | Correction |
|---|---|
| Guessing a tool name or parameter | Read the tool schema |
| Retrying a timed-out write | Check state first |
| Reporting success from a return code | Read back |
| Running code to bypass a refusal | Report the refusal |

## Failure recovery

- Unexpected change: undo or restore backup; report.
- Lost connection: re-establish, re-check target and state, then continue.
- Inconsistent state: stop automation; hand back to the user with a precise report.

## Quality assurance and acceptance criteria

- Every change has read-back evidence and a log entry; every failure is reported.

## Deliverables

Change log, verification evidence, incident report when something fails.

## Related skills

`autocad`, `revit`, `civil-3d`, `3ds-max`, `engineering-risk-assessment`, `engineering-quality-assurance`.

## References

- [Mutation protocol](references/mutation-protocol.md)
