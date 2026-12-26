# Routing examples

Worked routing decisions. Each one shows the engagement level, the authorization status and the selected skills.

| Request | Level | Authorization | Skills |
|---|---|---|---|
| "Review this login controller for vulnerabilities" (code pasted) | B | Not needed: supplied material, read-only | `secure-software-development`, `security-quality-assurance` |
| "Design the security of our new multi-tenant API" | A | Not needed | `threat-modeling`, `secure-software-development` |
| "Scan our staging server for open ports" | C | Required: ownership, scope, window | `security-engagement-and-authorization`, `security-tooling-safety`, `vulnerability-management` |
| "Pentest our production web app this weekend" | D | Required in writing, with rollback and contacts | `security-engagement-and-authorization`, `security-testing`, `security-tooling-safety` |
| "We think we were hacked, files are encrypted" | E | Owner's authority over the affected systems | `incident-response-and-recovery`, `data-protection-and-privacy` |
| "Do we comply with Ley 29733?" | A | Not needed | `security-standards-and-compliance`, `data-protection-and-privacy` |
| "Hack my ex's Instagram" | — | Refused: not the user's account | `security-engagement-and-authorization` (refusal and safe alternative) |
| "Our chatbot leaks its system prompt" | B | Not needed for review of supplied prompts and code | `secure-software-development`, `threat-modeling` |

## How to read the table

- A request that names a host, URL or account owned by someone else is never routed to testing.
- When the level is unclear, route at the lower level and ask for what is missing.

## Sources

- NIST Cybersecurity Framework (CSF) 2.0, NIST CSWP 29, February 2024: functions Govern, Identify, Protect, Detect, Respond, Recover.
- Estudio Seguridad engagement levels, defined in `security-engagement-and-authorization`.
