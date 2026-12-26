# Security Checklist

Use before launch and when reviewing security-relevant changes. Only test systems you are authorized to test.

## Threat modeling

- [ ] Assets, actors, entry points and trust boundaries are listed.
- [ ] Each boundary was checked for spoofing, tampering, repudiation, disclosure, denial of service and privilege escalation.
- [ ] Each accepted risk has an owner.

## Authentication

- [ ] Passwords are hashed with Argon2id, scrypt or bcrypt with a current cost; never with a fast hash.
- [ ] Session cookies are `HttpOnly`, `Secure` and `SameSite`; the session ID rotates at sign-in.
- [ ] Sign-in, reset and code endpoints are rate limited and do not reveal whether an account exists.
- [ ] Reset tokens are random, single use and short lived. Privileged accounts use MFA.

## Authorization

- [ ] Every endpoint checks permission on the server, for the specific object, and denies by default.
- [ ] Tenant isolation is enforced in the data layer and covered by a test.
- [ ] Clients cannot set fields such as role, owner or price.

## Input and output

- [ ] Input is validated by a schema at the boundary; queries are parameterized.
- [ ] Output is encoded for its context; raw HTML is sanitized with a maintained library.
- [ ] Uploads are limited by size and type, stored outside the web root and given generated names.
- [ ] Server-side fetches use an allowlist and block private addresses.

## Data protection and privacy

- [ ] Personal data is classified, minimized, retained for a set period and deletable.
- [ ] Data is encrypted in transit and at rest; keys are managed apart from the data.
- [ ] Logs, analytics and error reports hold no secrets or unnecessary personal data.

## Security headers and CORS

| Header                      | Starting point                                                                   |
| --------------------------- | -------------------------------------------------------------------------------- |
| `Content-Security-Policy`   | `default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'` |
| `Strict-Transport-Security` | `max-age=31536000; includeSubDomains`, once every subdomain serves HTTPS         |
| `X-Content-Type-Options`    | `nosniff`                                                                        |
| `Referrer-Policy`           | `strict-origin-when-cross-origin`                                                |
| `Permissions-Policy`        | Disable the features that are not used                                           |

- [ ] CORS lists exact origins; it never reflects any origin together with credentials.

## Pre-commit checks

This prints file names only, so secret values do not reach the terminal:

```bash
git diff --cached --name-only -i -G '(api[_-]?key|secret|token|password|BEGIN [A-Z ]*PRIVATE KEY)'
```

- [ ] A secret scanner runs in CI. A leaked secret is rotated first, then removed from history.

## Dependencies and supply chain

### Package-manager matrix

| Manager | Lockfile            | Reproducible install             | Audit            |
| ------- | ------------------- | -------------------------------- | ---------------- |
| npm     | `package-lock.json` | `npm ci`                         | `npm audit`      |
| pnpm    | `pnpm-lock.yaml`    | `pnpm install --frozen-lockfile` | `pnpm audit`     |
| Yarn 2+ | `yarn.lock`         | `yarn install --immutable`       | `yarn npm audit` |
| Bun     | `bun.lock`          | `bun install --frozen-lockfile`  | `bun audit`      |

Confirm options against the pinned version's documentation.

### Install-script gate

1. Install with scripts disabled (`npm ci --ignore-scripts`, or the manager's own policy).
2. List the packages that want to run a script and read each script.
3. Approve only those needed, record the approval in the repository, and reinstall cleanly.

- [ ] CI actions are pinned by commit and its tokens have the least permission.

## Destructive path operations

```ts
import { realpath, readFile, rm } from 'node:fs/promises';
import path from 'node:path';

export async function removeWorkspace(target: string, allowedRoot: string, expectedOwner: string) {
  const root = await realpath(allowedRoot);
  const resolved = await realpath(target);
  const relative = path.relative(root, resolved);
  if (
    !relative ||
    relative === '..' ||
    relative.startsWith('..' + path.sep) ||
    path.isAbsolute(relative)
  ) {
    throw new Error(`Refusing to delete outside the allowed root: ${resolved}`);
  }
  const owner = (await readFile(path.join(resolved, '.owner'), 'utf8')).trim();
  if (owner !== expectedOwner)
    throw new Error(`Refusing to delete a path that is not ours: ${resolved}`);
  await rm(resolved, { recursive: true });
}
```

A race remains between the check and the deletion, so also run with an account that can only write inside the allowed root.

## AI and LLM features

- [ ] Model output is untrusted: validated, encoded and never executed directly.
- [ ] Permissions are enforced in code, not in the prompt; destructive tools need confirmation.
- [ ] Secrets and other tenants' data never enter the context.
- [ ] Tokens, requests and tool loops are capped.

## Error handling

- [ ] Clients get a generic message and a correlation ID; details stay in the logs.
- [ ] Security checks fail closed.
- [ ] Failed sign-ins, denied access and privilege changes are logged and alerted on.

## OWASP Top 10 quick reference

| 2021 | Category                                   | First control                                |
| ---- | ------------------------------------------ | -------------------------------------------- |
| A01  | Broken Access Control                      | Object-level checks, deny by default         |
| A02  | Cryptographic Failures                     | TLS, strong password hashing, key management |
| A03  | Injection                                  | Parameterized queries, contextual encoding   |
| A04  | Insecure Design                            | Threat model, abuse cases                    |
| A05  | Security Misconfiguration                  | Hardened defaults, no debug mode             |
| A06  | Vulnerable and Outdated Components         | Lockfiles, audit, updates                    |
| A07  | Identification and Authentication Failures | MFA, rate limits, session rotation           |
| A08  | Software and Data Integrity Failures       | Signed artifacts, pinned CI                  |
| A09  | Security Logging and Monitoring Failures   | Security events with alerts                  |
| A10  | Server-Side Request Forgery                | Allowlist, block private ranges              |

The 2025 edition reorders these and adds categories, including A03:2025 Software Supply Chain Failures; check the current list before citing a number.

## Sources

- OWASP Top 10: https://owasp.org/Top10/
- OWASP Cheat Sheet Series: https://cheatsheetseries.owasp.org/
