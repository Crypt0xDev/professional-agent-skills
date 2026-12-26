# STRIDE worksheet

Apply each question to every element that crosses a trust boundary.

| Threat | Ask | Typical mitigation |
|---|---|---|
| Spoofing | Can someone impersonate a user or service? | Authentication, signature verification, mutual TLS |
| Tampering | Can data be altered in transit or at rest? | Integrity checks, parameterized queries, TLS, signing |
| Repudiation | Can an action be denied later? | Audit logging of security events, tamper-evident logs |
| Information disclosure | Can data leak? | Encryption, field allowlists, generic errors, least privilege |
| Denial of service | Can it be overwhelmed? | Rate limits, input size caps, timeouts, quotas |
| Elevation of privilege | Can a user gain rights they should not have? | Authorization on every request, least privilege |

## Boundaries that are often missed

- Values read from another process's command line or environment.
- File names and paths on shared volumes.
- Job and queue payloads.
- Webhook bodies and callback URLs.
- Large language model output, including tool-call arguments.
- Configuration pulled at runtime from remote stores.

## Abuse case pattern

> As a [malicious actor], I want to [misuse feature] so that [harm]. Mitigation: [control]. Test: [how we prove the control works].

## Attack tree pattern

Root: the attacker's goal (for example, "read another tenant's invoices"). Children: alternative paths (IDOR, SQL injection, stolen session). Leaves: concrete steps, each marked with an existing or missing control.

## Sources

- Shostack, A. *Threat Modeling: Designing for Security*, Wiley, 2014 (STRIDE).
- OWASP Threat Modeling Cheat Sheet, cheatsheetseries.owasp.org.
- OWASP Top 10:2025, A06 Insecure Design, owasp.org/Top10/2025.
- MITRE ATT&CK, attack.mitre.org.
- Adapted in part from `security-and-hardening` by Addy Osmani (MIT), via adaptive-engineering-skills by Crypt0xDev.
