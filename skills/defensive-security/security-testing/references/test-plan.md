# Test plan template

| Section | Content |
|---|---|
| Objective | What the test must answer |
| Scope reference | Link to the scope record |
| Targets | From the scope record only |
| Accounts and roles | Test accounts per role, for authorization testing |
| Methods | Static, dynamic, manual; per target |
| Exclusions | Denial of service, social engineering, destructive payloads (unless explicitly authorized) |
| Rate limits and window | From the scope record |
| Evidence handling | Redaction, storage, deletion date |
| Success criteria | Coverage list per method |
| Retest plan | When and how fixes are verified |

## Web and API coverage list

- Authentication: login, reset, MFA, session lifetime.
- Authorization: object-level (BOLA), function-level (BFLA), tenant isolation, admin functions.
- Input handling: injection classes, XSS, file upload, deserialization.
- Server-side requests: SSRF to internal and metadata addresses.
- Configuration: headers, TLS, CORS, error handling, debug endpoints.
- Business logic: limits, race conditions, workflow bypass.

## Authorization matrix pattern

| Endpoint | Anonymous | User A on own object | User A on B's object | Admin |
|---|---|---|---|---|
| GET /invoices/{id} | 401 | 200 | 403 or 404 | 200 |

Every cell is a test. A 200 in the "B's object" column is a finding.

## Sources

- OWASP Web Security Testing Guide (WSTG), owasp.org.
- OWASP API Security Top 10, 2023, owasp.org.
- Penetration Testing Execution Standard (PTES), pentest-standard.org.
- NIST SP 800-115, 2008.
