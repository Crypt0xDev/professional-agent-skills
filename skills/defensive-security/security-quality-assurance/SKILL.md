---
name: security-quality-assurance
description: Quality gate for security deliverables - evidence checks, weighted rubric, critical defects that block delivery, false-positive control, reproducibility, scope compliance and honest limitation statements. Use before delivering any security review, test report, threat model, hardening guide, incident report or compliance mapping, and when reviewing someone else's security work.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: core
---

# Security Quality Assurance

## Purpose

Make sure every security deliverable is accurate, evidenced, in scope and honest about its limits before anyone relies on it.

## Activation

- Before delivering any Estudio Seguridad output.
- Reviewing a third-party report, scan output or audit.

## Scope and exclusions

- In scope: rubric scoring, critical defect checks, evidence and reproducibility, scope compliance, limitation statements.
- Out of scope: producing the deliverable; certification.

## Required inputs and default assumptions

| Input                                                   | Default assumption                           |
| ------------------------------------------------------- | -------------------------------------------- |
| Deliverable and its purpose                             | From the plan                                |
| Engagement level and scope record                       | From `security-engagement-and-authorization` |
| Evidence (code references, requests, logs, screenshots) | Ask for anything referenced but not supplied |
| Audience                                                | Technical unless stated                      |

## Professional principles

- **Score only what was inspected**; list what was not.
- **Critical defects block** regardless of the score.
- **A finding without evidence is a hypothesis** and is labeled as such.
- **"Secure" is never a conclusion**; coverage and residual risk are.

## Decision framework

Critical defects (any one blocks delivery):

- A finding from an out-of-scope or unauthorized target.
- A claim of "secure", "no vulnerabilities" or "compliant" without stated coverage and evidence.
- Secrets, credentials or unredacted personal data in the deliverable.
- A severity or CVE that cannot be traced to evidence or a source.
- Working exploit code for a third-party system delivered outside an authorized engagement.

Weighted rubric (target 95 of 100): see [rubric and checks](references/rubric.md).

## Standards and frameworks

- Reporting quality follows NIST SP 800-115 reporting guidance and OWASP WSTG reporting practice.
- Severity uses CVSS v4.0 where a vector is computed; otherwise a qualitative rating with justification.

## Workflow

1. Check critical defects first.
2. Verify each finding: evidence present, reproducible steps, correct asset, in scope.
3. Remove or relabel unverified findings (possible false positives).
4. Score the rubric for the parts inspected.
5. Write the limitations: what was not tested, tools not run, time limits.
6. Return pass (95 or more, no critical defect), conditional pass (85 to 94, no critical defect, pending fixes listed) or fail, with the reasons.

## Tool selection and MCP integration

- Re-running a tool to confirm a finding is allowed only inside the current scope record, through `security-tooling-safety`.

## Technical requirements

- QA record: deliverable, critical defects (yes or no, which), rubric scores, unverified items, limitations, decision, reviewer.

## Authorization and ethics

- Never inflate or deflate severity to please a client.
- Never report a test as performed when it was not.

## Example

**Request:** "QA this pentest draft. Scope: level C, app.staging.example only. F1: users can read others' orders, High with justification, steps and responses attached, but a screenshot shows a session token. F2: outdated library, Critical, scanner output only, no version or CVE. F3: open admin panel on legacy.example. Conclusion: 'The rest of the application is secure.'"

**Approach:** Check critical defects first, because any one blocks delivery regardless of score. Then test each finding for evidence, scope and traceable severity.

**Result:** **Decision: FAIL**

| Item | Critical defect | Required fix |
|-|-|-|
| F1 | Token exposed | Redact it and invalidate the session; keep the finding |
| F2 | Severity not traceable | Relabel "unverified observation" and drop "Critical" until validated |
| F3 | Out-of-scope target | Remove, notify the owner, record the violation |
| Conclusion | "Secure" without stated coverage | Replace with areas tested, areas not tested and residual risk |

**Rubric:** not scored; critical defects already block delivery.

**Limitations of this QA:** based on the draft as described. F1 was not reproduced and no tools were run.

**Next step:** resubmit with the four fixes and a coverage list for full scoring.

## Common mistakes

| Mistake                                     | Correction                              |
| ------------------------------------------- | --------------------------------------- |
| Pasting scanner output as findings          | Validate each one; mark false positives |
| "No critical issues found" without coverage | State what was covered                  |
| Screenshots with tokens or personal data    | Redact before delivery                  |
| Severity copied from a blog                 | Compute or justify it                   |

## Failure recovery

- Evidence missing for a finding: downgrade to "unverified observation" or remove it.
- Scope violation discovered: remove the finding, notify the owner, record it.

## Quality assurance and acceptance criteria

- No critical defect present.
- Rubric score of at least 95 for a pass. Below it, a stated reason gives a conditional pass at most.

## Deliverables

QA record and a pass, conditional pass or fail decision.

## Related skills

`security-engagement-and-authorization`, `vulnerability-management`, `security-testing`.

## References

- [Rubric and checks](references/rubric.md)
