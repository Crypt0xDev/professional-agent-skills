---
name: incident-response-and-recovery
description: Security incident response and recovery - preparation, detection and triage, severity classification, containment, evidence preservation and basic forensics, eradication, recovery from clean backups, ransomware response, communication, legal and regulatory notification checks (including Peru), and lessons learned, aligned with NIST SP 800-61 Rev. 3 and CSF 2.0. Use when a compromise, breach, ransomware, account takeover or data leak is suspected or confirmed, or when preparing an incident response plan or backup strategy.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: domain
---

# Incident Response and Recovery

## Purpose

Limit damage, preserve evidence, restore safely and learn, while meeting legal duties.

## Activation

- Suspected or confirmed compromise, breach, ransomware, account takeover, leaked data or secrets.
- Preparing an incident response plan, playbooks or a backup and recovery strategy.

## Scope and exclusions

- In scope: triage, severity, containment, evidence preservation, eradication, recovery, backups, communication, notification checks, post-incident review.
- Out of scope: retaliation or "hacking back"; paying or negotiating ransoms on the user's behalf; legal advice (refer to counsel and authorities).

## Required inputs and default assumptions

| Input | Default assumption |
|---|---|
| What was observed, when, by whom | Ask; record times in UTC and local time |
| Affected systems and data | Unknown until scoped |
| Authority of the user over the systems | Required for containment actions |
| Backups available and tested | Ask; assume untested |
| Jurisdiction and sector | Ask; drives notification checks |

## Professional principles

- **Safety and containment first, then evidence, then recovery**, without destroying evidence needlessly.
- **Assume the attacker may still be present** and may watch normal channels.
- **Recover from known-clean sources.**
- **Write everything down** with times.
- **Never hack back.**

## Decision framework

| Severity | Examples | Response |
|---|---|---|
| Critical | Ransomware spreading, active data exfiltration, domain admin compromise | Immediate containment, executive and legal involvement |
| High | Confirmed account takeover, malware on a server, exposed personal data | Contain within hours, evaluate notification duties |
| Medium | Malware on one endpoint, contained phishing click | Contain, investigate, monitor |
| Low | Blocked attempt, policy violation without impact | Record and tune |

## Standards and frameworks

- NIST SP 800-61 Rev. 3 (April 2025), organized by CSF 2.0 functions; it replaced Rev. 2.
- NIST CSF 2.0 Respond and Recover functions.
- Peru: personal-data incidents are assessed under Ley 29733 and DS 016-2024-JUS; SBS-supervised entities have sector duties; the Centro Nacional de Seguridad Digital coordinates national incidents. Read current duties and deadlines from the official text (`security-standards-and-compliance`).

## Workflow

1. Triage: confirm it is an incident, classify severity, open an incident log.
2. Assemble the team and out-of-band communication.
3. Contain: isolate hosts, disable compromised accounts, revoke tokens and keys, block indicators.
4. Preserve evidence: logs, memory and disk images where feasible, chain of custody.
5. Scope: affected systems, accounts, data and time window.
6. Eradicate: remove persistence, patch the entry point, rotate credentials.
7. Recover from clean backups; monitor closely.
8. Close the notification duties with legal counsel. Start this check at triage, noting the detection time, and run it alongside containment: legal deadlines can start at detection.
9. Post-incident review: root cause, what worked, actions with owners. Use the [incident playbook](references/incident-playbook.md).

## Tool selection and MCP integration

- Containment actions on systems require the user's authority and go through `security-tooling-safety`; record each action.
- Forensic collection uses read-only methods first.

## Technical requirements

- Incident log: time, actor, action, system, result.
- Backups: offline or immutable copy, tested restores, credentials separate from production.

## Authorization and ethics

- Act only on systems the user controls; third-party systems are reported to their owners or authorities.
- Do not access attacker infrastructure.
- Do not advise on paying ransoms; refer to authorities, counsel and insurers.

## Example

**Request:** "At 08:40 Lima time today, 14 March 2026, our IT lead saw files being encrypted on file server FS01, and it's now spreading to FS02. We own both servers. FS01 holds employee records. Backups run nightly to a NAS on the same network; restores were never tested. What do we do?"

**Approach:**
1. Classify as Critical: ransomware is spreading.
2. Contain first, without wiping or powering off, so memory evidence survives.
3. Start the notification check now, since deadlines can run from detection.
4. Treat the backups as suspect until verified.

**Result:** Severity: **Critical**. Detected 08:40 Lima (13:40 UTC).

| Order | Action | Owner |
|---|---|---|
| 1 | Disconnect FS01, FS02 and the NAS from the network; leave them powered on | IT lead |
| 2 | Move coordination to phones, not company email | Incident lead |
| 3 | Disable accounts active on both servers; revoke their sessions | IT lead |
| 4 | Capture memory, disk images and logs; record custody | Forensics |
| Now, in parallel | Assess duties under Ley 29733 and DS 016-2024-JUS from the official text | Legal counsel |

Do not restore yet: first find the entry point, rotate exposed credentials and confirm a clean backup. Refer any ransom question to authorities, counsel and the insurer.

Unknown: entry point, data exfiltration, NAS condition.

## Common mistakes

| Mistake | Correction |
|---|---|
| Wiping machines before collecting evidence | Preserve first when safe |
| Coordinating over a compromised email system | Use out-of-band channels |
| Restoring from infected backups | Verify backups are clean |
| Rotating some credentials only | Rotate everything the attacker could have read |

## Failure recovery

- Containment fails or the attacker returns: widen scope, reset trust (credentials, keys, tokens), consider rebuilding.
- Evidence lost: record what was lost and why; continue with available sources.

## Quality assurance and acceptance criteria

- Incident log complete with times and actions.
- Root cause identified or stated as unknown with reasons; actions assigned.

## Deliverables

Incident log, containment record, evidence inventory, recovery plan, notification assessment, post-incident report.

## Related skills

`data-protection-and-privacy`, `security-standards-and-compliance`.

## References

- [Incident playbook](references/incident-playbook.md)
