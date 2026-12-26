---
name: secure-software-development
description: "Secure coding standard and security code review mapped to OWASP Top 10:2025 and ASVS 5.0. Covers input validation, output encoding, parameterized queries, per-resource authorization, sessions, security headers and CORS, SSRF, uploads, destructive path operations, rate limiting, secrets, error handling and LLM output. Use when reviewing existing code for vulnerabilities, for example before a merge, or when a team defines its secure coding rules and the security steps of its development cycle. To implement one secure feature use security-and-hardening."
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: domain
---

# Secure Software Development

## Purpose

Build and review application code so that untrusted input, identities and data are handled safely from the first line.

## Activation

- Code that accepts user input, files, webhooks or callbacks.
- Authentication, authorization, sessions, payments or personal data in code.
- Outbound requests to URLs that users influence.
- Code review before merge or launch.

## Scope and exclusions

- In scope: secure coding rules, code review, OWASP Top 10:2025 prevention, ASVS mapping, framework configuration.
- Out of scope: identity architecture; dependency governance (`software-supply-chain-security`); dynamic testing (`security-testing`).

## Required inputs and default assumptions

| Input | Default assumption |
|---|---|
| Language, framework, version | Ask or detect from the code |
| Data classes handled | Personal data until classified |
| Exposure | Internet-facing |
| Deployment (single instance, multiple, serverless) | Multiple instances |
| Existing security middleware | None assumed; check |

## Professional principles

- **Every external input is hostile**, including model output and values from other processes.
- **Authorization on every request**, per resource, not only "is logged in".
- **Secrets never in code or logs.**
- **Use the framework's protections** and never bypass them for convenience.
- **Fail closed** on errors and exceptional conditions.

## Decision framework

Three-tier boundary:

| Tier | Rules |
|---|---|
| Always | Validate input at boundaries; parameterize queries; encode output; TLS; strong password hashing; security headers; httpOnly, Secure, SameSite cookies; audit dependencies before release |
| Ask first | New auth flows; new sensitive data classes; new integrations; CORS changes; upload handlers; rate-limit changes; elevated roles |
| Never | Commit secrets; log sensitive data; trust client-side validation; disable headers; pass user data to eval or innerHTML; tokens in localStorage; stack traces to users |

## Standards and frameworks

| OWASP Top 10:2025 | Control focus |
|---|---|
| A01 Broken Access Control (includes SSRF) | Per-resource authorization; SSRF allowlists |
| A02 Security Misconfiguration | Hardened defaults, headers, no debug in production |
| A03 Software Supply Chain Failures | See `software-supply-chain-security` |
| A04 Cryptographic Failures | Vetted libraries and current algorithms; no secrets in code, logs or history |
| A05 Injection | Parameterized queries, encoding, no shell strings |
| A06 Insecure Design | See `threat-modeling` |
| A07 Authentication Failures | Established auth library, MFA where risk warrants, rate limits, secure session handling |
| A08 Software or Data Integrity Failures | Signed updates, safe deserialization |
| A09 Security Logging and Alerting Failures | Log security events without secrets or personal data, and alert on them |
| A10 Mishandling of Exceptional Conditions | Fail closed, generic errors, tested error paths |

- Requirements depth: OWASP ASVS 5.0 (level 1 baseline, level 2 for most production systems, level 3 for high-assurance).

## Workflow

1. Map trust boundaries for the change (from `threat-modeling` if available).
2. Apply the Always tier; flag Ask-first items for human approval.
3. Implement controls using the [hardening patterns](references/hardening-patterns.md).
4. Review against the [code review checklist](references/code-review-checklist.md).
5. Add abuse-case tests (IDOR, injection, oversized input, SSRF to internal addresses).
6. Hand findings to `security-quality-assurance`.

## Tool selection and MCP integration

- Static analysis and linters help but do not replace review; run them through `security-testing`.
- Code changes in a repository follow the user's normal review and commit process.

## Technical requirements

- Passwords: argon2id, scrypt or bcrypt with a work factor current for the hardware.
- Rate limiters backed by a shared store when more than one instance serves traffic.
- SSRF: allowlist scheme and host, resolve all DNS records, reject private and reserved addresses, connect to the address that was validated (or go through a filtering egress proxy) so a second DNS lookup cannot change it, forbid redirects.
- Uploads: allowlist types, cap size, check content, store outside the web root.

## Authorization and ethics

- Review only code the user supplies or owns; do not pull private code from third parties.
- Proof-of-concept payloads in reviews target the user's own code and test environment.

## Example

**Request:** "Review this route before merge (Express 5, node-postgres, integer IDs, internet-facing): `app.get('/invoices/:id', requireLogin, async (req, res) => { const r = await db.query('SELECT * FROM invoices WHERE id = ' + req.params.id); res.json(r.rows[0]); });`"

**Approach:** Treat `id` as hostile and check ownership as well as login. Fix both in the query, return only needed fields, and add abuse-case tests. Assumptions: `invoices.user_id` holds the owner, `req.user.id` comes from the server-side session, and the client needs only `id`, `total` and `issued_at` (replace with your real columns).

**Result:**

| Finding | OWASP 2025 | Severity |
|-|-|-|
| `id` concatenated into SQL | A05 Injection | Critical |
| Any logged-in user can read any invoice | A01 Broken Access Control | High |

```js
app.get('/invoices/:id', requireLogin, async (req, res) => {
  if (!/^\d{1,9}$/.test(req.params.id)) return res.sendStatus(400);
  const { rows } = await db.query(
    'SELECT id, total, issued_at FROM invoices WHERE id = $1 AND user_id = $2',
    [req.params.id, req.user.id]);
  if (!rows.length) return res.sendStatus(404);
  res.json(rows[0]);
});
```

**Tests to add (not run):**
- User A requests user B's invoice: 404.
- `id` is `1 OR 1=1` (URL-encoded): 400.
- No session: rejected by `requireLogin`.

## Common mistakes

| Mistake | Correction |
|---|---|
| Authentication checked, ownership not | Check the resource belongs to the user |
| In-memory rate limit behind several instances | Use a shared store |
| Removing a committed secret without rotating it | Rotate first, then purge history |
| Treating LLM output as safe text | Validate against a schema and encode |
| Shape check on a delete path | Allowlisted root, depth and ownership evidence |

## Failure recovery

- Vulnerability found in production code: rate it (`vulnerability-management`), contain if exploitable (`incident-response-and-recovery`), fix with a regression test.
- Committed secret: revoke and reissue it first, then clean history.

## Quality assurance and acceptance criteria

- Checklist complete for every changed boundary.
- Abuse-case tests exist and pass for each fixed vulnerability.

## Deliverables

Secure code changes or review findings, abuse-case tests, checklist record.

## Related skills

`threat-modeling`, `software-supply-chain-security`, `security-testing`, `data-protection-and-privacy`.

## References

- [Hardening patterns](references/hardening-patterns.md)
- [Code review checklist](references/code-review-checklist.md)
