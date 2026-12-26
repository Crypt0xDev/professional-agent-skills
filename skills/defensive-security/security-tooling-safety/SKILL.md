---
name: security-tooling-safety
description: Safe execution protocol for security tools and MCP servers - tool discovery, target allowlist from the scope record, dry runs, rate limits, read-before-write, change records, timeouts without blind retries, secret-safe output, evidence capture and rollback. Use before running any scanner, cloud CLI, SIEM query, configuration change, containment action or MCP tool against a system, and before installing or trusting a new security tool or third-party script.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: cross-domain
---

# Security Tooling Safety

## Purpose

Run security tools so that they touch only authorized targets, cause no unintended impact, and leave a verifiable record.

## Activation

- Running scanners, fuzzers, cloud CLIs, SIEM queries, EDR or firewall actions, or MCP tools against systems.
- Changing configuration as part of hardening or containment.
- Installing a new security tool or running a third-party script.

## Scope and exclusions

- In scope: tool discovery, target enforcement, execution protocol, output handling, change records, rollback.
- Out of scope: deciding what to test (`security-testing`) or what is authorized (`security-engagement-and-authorization`).

## Required inputs and default assumptions

| Input | Default assumption |
|---|---|
| Scope record and engagement level | Required above level B |
| Tools actually available | Discover; never assume names, flags or schemas |
| Change window and rollback | Required for production changes |
| Output destination | Local, redacted, in the user's project folder |

## Professional principles

- **Discover, do not assume**: tool names, versions, flags and MCP schemas are checked before use.
- **The scope record is the allowlist**: every target is checked against it.
- **Read before write; verify after write.**
- **No blind retries**: a timeout is an unknown state, not a failure.
- **Secrets never appear in output.**

## Decision framework

| Action type | Requirement |
|---|---|
| Read-only query on supplied material | Level B; no scope record needed |
| Passive or read-only query on a live system | Scope record |
| Active scan or test | Scope record, rate limits, window |
| Configuration change or containment | Scope record or incident authority, impact survey, rollback plan |
| Installing a tool or running a downloaded script | Source and license review, user approval |

## Standards and frameworks

- NIST SP 800-115 for safe technical testing practice.
- Change management practices from ISO/IEC 27002:2022 control 8.32.

## Workflow

Follow the [execution protocol](references/execution-protocol.md):

1. Discover the tool and its version.
2. Confirm each live target against the scope record or the documented incident authority. Read-only analysis of files the user supplied skips this step.
3. Check health and current state (read).
4. Survey the impact of the planned action; dry run where supported.
5. Execute with rate limits and timeouts.
6. Read back and verify the result.
7. Record the action, redacted output and evidence.
8. Report, including anything that could not be verified.

## Tool selection and MCP integration

- Prefer read-only tools and dry runs.
- If an MCP server or CLI refuses an action, do not route around it through another tool or raw code; tell the user.

## Technical requirements

- Action record: time, tool and version, exact command or call (secrets redacted), target, result, verification, rollback status.

## Authorization and ethics

- Never run a tool against a live system that is not in the scope record or covered by documented incident authority. Read-only analysis of files the user supplied needs neither.
- Never execute third-party code without review because documentation recommends it.
- Never disable logging or monitoring to hide tool activity.

## Example

**Request:** "In our approved change window (22:00 to 23:00, scope record CR-18, target `fw-staging-01`), I ran the CLI command to remove the rule allowing SSH from any address. It timed out at 22:10. Should I run it again? At 22:14 the rule list showed: `10 allow tcp/443 any`, `20 allow tcp/22 10.0.5.0/24`. Before the change there was also `30 allow tcp/22 any`. Rollback is re-adding rule 30."

**Approach:**
1. Treat the timeout as an unknown state, not a failure, so no blind retry.
2. Confirm the target matches CR-18, then compare the before and after rule lists.
3. Record what is verified and what is not.

**Result:** Do not rerun it. Rule 30 is gone, so the change took effect.

| Field | Record |
|---|---|
| Time | 22:10 change, 22:14 read-back |
| Tool, version, command | To be added by the operator; redact secrets |
| Target | `fw-staging-01`, in scope (CR-18) |
| Result | Timed out; rule 30 absent on read-back |
| Verification | Rules 10 and 20 unchanged |
| Rollback | Not used; re-add rule 30 if needed |

**Not yet verified:** SSH works from `10.0.5.0/24`, is refused from elsewhere, and the change persists in the saved configuration. Check all three before 23:00.

## Common mistakes

| Mistake | Correction |
|---|---|
| Assuming a tool's flags from memory | Check its help and version |
| Retrying a timed-out change | Check the state first |
| Saving raw output with tokens | Redact before storing |
| Scanning a host found during testing | Add to scope first |

## Failure recovery

- Timeout or partial result: read the state, reconcile, then decide.
- Unintended impact: stop, notify the contact, roll back, record.

## Quality assurance and acceptance criteria

- Every action has a record with target, result and verification.
- No action outside the scope record.

## Deliverables

Action log, evidence files (redacted), rollback record.

## Related skills

`security-engagement-and-authorization`, `security-testing`, `incident-response-and-recovery`, `security-quality-assurance`.

## References

- [Execution protocol](references/execution-protocol.md)
