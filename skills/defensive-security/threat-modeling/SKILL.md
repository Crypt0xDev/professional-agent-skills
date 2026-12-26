---
name: threat-modeling
description: Threat modeling for systems, features and architectures - assets, actors, data flows, trust boundaries, STRIDE per boundary, abuse cases, attack trees and mitigations mapped to controls. Use when designing a new system or feature, before a security review, when a design changes trust boundaries (new API, upload, webhook, integration, LLM or agent), or when someone asks "how could this be attacked?".
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: core
---

# Threat Modeling

## Purpose

Find design-level threats before they become code, and turn each one into a testable mitigation.

## Activation

- New system, feature, integration or architecture change.
- New trust boundary: public endpoint, file upload, webhook, third-party API, message queue, LLM or agent.
- Before a penetration test, to focus it.

## Scope and exclusions

- In scope: data flow diagrams, trust boundaries, STRIDE, abuse cases, attack trees, mitigations, residual threats.
- Out of scope: detailed risk rating; implementation.

## Required inputs and default assumptions

| Input | Default assumption |
|---|---|
| System description or diagram | Ask; build a data flow diagram from it |
| Assets | Credentials, personal data, money movement, admin actions, availability |
| Actors | Anonymous user, authenticated user, admin, insider, third party, automated attacker |
| Deployment | Internet-facing unless stated |
| Existing controls | None assumed |

## Professional principles

- **Trust follows who wrote a value**, not which channel delivered it.
- **Every boundary is attack surface**: HTTP, files, queues, environment, other processes, model output.
- **Abuse cases next to use cases**: each feature gets "how would I misuse this?".
- **A mitigation is testable** or it is a hope.

## Decision framework

| Situation | Method |
|---|---|
| Single feature | STRIDE on its boundaries, 15 minutes |
| New system | Data flow diagram, STRIDE per element, attack trees for top assets |
| LLM or agent | STRIDE plus OWASP LLM and agentic risks |
| Privacy-heavy system | Add LINDDUN-style privacy threats (`data-protection-and-privacy`) |

## Standards and frameworks

- STRIDE (Microsoft); OWASP Threat Modeling Cheat Sheet; MITRE ATT&CK for adversary techniques.
- OWASP Top 10:2025 A06 Insecure Design: a design flaw cannot be fixed by good implementation alone.

## Workflow

1. Draw the data flow diagram: processes, data stores, external entities, flows.
2. Mark trust boundaries.
3. Name assets and actors.
4. Apply STRIDE to each element crossing a boundary (see [STRIDE worksheet](references/stride-worksheet.md)).
5. Write abuse cases and, for top assets, attack trees.
6. Map each threat to a mitigation and a verification test.
7. Rate each threat by likelihood and impact, or mark it unrated.

## Tool selection and MCP integration

- Diagrams can be text (Mermaid) or tool-drawn; the threat list is the deliverable, not the drawing.
- No system access is needed; this is level A or B work.

## Technical requirements

- Threat record: ID, element, boundary, STRIDE category, threat, abuse case, mitigation, verification, owner, status.

## Authorization and ethics

- Threat models describe attacks to defend against; they never include working exploit code for third-party systems.

## Example

**Request:** "Threat model one new feature: logged-in customers upload CSV invoices to our public API. Customers can read their own files by ID. The API stores the file and queues a job; a worker parses it and writes to the database. Support admins can open any file. No controls decided yet."

**Approach:** Single feature, so STRIDE on its boundaries. The CSV stays untrusted after it passes through the queue, because the customer wrote it. Admins are modeled as actors too.

**Result:** `Customer →|boundary| API → Storage + Queue →|boundary| Worker → Database`; `Admin →|boundary| Storage`

| ID | Boundary | STRIDE | Abuse case | Mitigation | Verification |
|---|---|---|---|---|---|
| T1 | Customer/API | Information disclosure | Customer changes a file ID to read another's invoice | Ownership check on every read | User B requests A's file: denied |
| T2 | Queue/Worker | Denial of service | Huge CSV exhausts the worker | Size, row and time limits | Oversized file rejected; next job runs |
| T3 | Queue/Worker | Tampering | Forged job targets another account | Only the API may publish; worker rechecks ownership | Forged job rejected |
| T4 | Admin/Storage | Repudiation | Admin browses invoices unnoticed | Append-only access log | Each open creates an entry |

Excerpt; all threats open, owners unassigned. Threats are not rated yet.

## Common mistakes

| Mistake | Correction |
|---|---|
| Modeling only the HTTP layer | Include files, queues, environment, model output |
| Mitigations with no test | Add a verification for each |
| One-time model | Update it when boundaries change |
| Ignoring insiders and admins | Include privileged actors |

## Failure recovery

- Missing architecture information: model what is known, list assumptions, mark unknown boundaries as open threats.

## Quality assurance and acceptance criteria

- Every trust boundary has at least one analyzed threat per relevant STRIDE category.
- Every high threat has a mitigation and a verification.

## Deliverables

Data flow diagram, threat register, abuse cases, mitigation list.

## Related skills

`secure-software-development`, `data-protection-and-privacy`, `security-testing`.

## References

- [STRIDE worksheet](references/stride-worksheet.md)
