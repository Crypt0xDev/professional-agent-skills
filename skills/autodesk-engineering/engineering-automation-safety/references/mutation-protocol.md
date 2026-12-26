# Mutation protocol

| Step | Action | Evidence |
|---|---|---|
| 1. Discover | List tools; read descriptions and schemas | Tool list |
| 2. Confirm target | List targets or open documents; confirm with the user if ambiguous | Target identifier |
| 3. Health | Run the health or status check once | Health result |
| 4. Read state | Query affected objects and document state | Before snapshot |
| 5. Survey impact | Use impact survey when available; name affected objects | Impact list |
| 6. Authorize and secure | User approval for writes; undo point, checkpoint or copy | Approval, backup reference |
| 7. Execute | One logical change; dry run first if offered | Tool response |
| 8. Read back | Query the changed objects; compare with intent | After snapshot, comparison |
| 9. Log | Record the change | Log entry |
| 10. Report | State what changed, what was verified, what failed | Report; task-result call when the tool provides one |

## Timeout handling

1. Do not retry.
2. Query operation status if available; otherwise read the affected objects.
3. If the change applied, continue at step 8; if not, retry once when idle; if unknown, stop and ask.

## Transactions

Group related writes so they can be undone together when the application supports transactions or undo marks; never leave a half-applied change unreported.

## Concurrency

- Check worksharing ownership or file locks before writing.
- Do not save over a file modified by someone else since it was read.

## Code execution

- Show the full code; explain effects; get approval; run on a copy first when possible.
- Third-party scripts need security and licensing review.

## Sources

- dwg-mcp and rvt-mcp server instructions observed in this environment (2026-12-07).
- Specification "Estudio Ingeniería", sections 19 and 20 (maintainer's brief, 2026-12-07).
