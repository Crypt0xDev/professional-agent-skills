# Code review checklist

Walk this list for every change that touches a trust boundary.

## Mandatory minimums

- [ ] Secrets come from the environment or a secret manager, not code.
- [ ] TLS on every public environment.
- [ ] Passwords hashed with argon2id, scrypt or bcrypt.
- [ ] Parameterized queries on all data access.
- [ ] Input validated at the boundary with a schema.
- [ ] Output encoded for its context (HTML, attribute, URL, JavaScript, SQL).

## Authentication and authorization

- [ ] Every protected route checks authentication and per-resource authorization.
- [ ] No predictable identifiers that expose other users' data.
- [ ] Session regenerated on login and invalidated server-side on logout.
- [ ] Cookies: HttpOnly, Secure, SameSite Lax or Strict, bounded lifetime.

## Data

- [ ] Sensitive fields removed from responses.
- [ ] No sensitive data in logs, URLs or analytics.
- [ ] Data classes, retention and deletion path identified.

## Surface

- [ ] Security headers set (CSP, HSTS, frame and content-type protections).
- [ ] CORS restricted to an explicit origin list; never a wildcard with credentials.
- [ ] Rate limits on authentication and public endpoints.
- [ ] Outbound fetches to user-supplied URLs use an allowlist.
- [ ] Errors are generic for users; details go to server logs.
- [ ] Exceptional conditions fail closed.

## Dependencies and AI

- [ ] Dependency audit has no unmitigated reachable critical or high findings.
- [ ] Model output is validated and encoded before use; tool calls are allowlisted.

## Sources

- Adapted from a security review checklist and `security-and-hardening` (Addy Osmani, MIT; adapted for adaptive-engineering-skills by Crypt0xDev, MIT).
- OWASP Application Security Verification Standard (ASVS) 5.0, 2025.
- OWASP Top 10:2025, owasp.org/Top10/2025.
- OWASP Cheat Sheet Series, cheatsheetseries.owasp.org.
