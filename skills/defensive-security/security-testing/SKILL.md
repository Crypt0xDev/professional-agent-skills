---
name: security-testing
description: Authorized security testing - SAST, DAST, SCA, secret scanning, configuration review and penetration testing of web applications, APIs, networks and cloud within a confirmed scope, following OWASP WSTG, PTES and NIST SP 800-115, with finding validation and false-positive control. Use when the user asks to test, scan or pentest a system they own or are authorized to test, to plan a test, or to validate scanner results. Never for targets without authorization.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: domain
---

# Security Testing

## Purpose

Find real, reproducible weaknesses in authorized targets with the least intrusive method, and prove each one.

## Activation

- "Test", "scan", "pentest", "audit" a system, application, API or repository.
- Planning a test program for a release.
- Validating findings from scanners or bug reports.

## Scope and exclusions

- In scope: test planning, static and dynamic testing, dependency and secret scanning, manual testing, finding validation, retests.
- Out of scope: testing live systems without a scope record; denial of service; social engineering unless explicitly authorized; red-team persistence and evasion.

## Required inputs and default assumptions

| Input | Default assumption |
|---|---|
| Scope record | Required for level C and D (`security-engagement-and-authorization`) |
| Target type (web, API, mobile, network, cloud, code) | Ask |
| Test accounts and roles | Created for the test |
| Environment | Non-production preferred |
| Depth (baseline scan, full assessment) | Baseline unless stated |

## Professional principles

- **Scope is the allowlist**; nothing outside it is touched.
- **Least intrusive first**: passive, then authenticated, then active.
- **Every finding is proven** with evidence and reproduction steps.
- **Do no harm**: no destructive payloads, no data exfiltration, no persistence.

## Decision framework

| Target | Methods |
|---|---|
| Source code | SAST, secret scanning, manual review (`secure-software-development`) |
| Dependencies | SCA and SBOM (`software-supply-chain-security`) |
| Web application | DAST baseline, then manual OWASP WSTG tests |
| API | Schema-driven tests, authorization matrix (BOLA, BFLA), rate limits |
| Network | Discovery and service enumeration within scope |
| Cloud | Configuration review against benchmarks |
| LLM application | Prompt-injection and tool-abuse tests |

## Standards and frameworks

- OWASP Web Security Testing Guide (WSTG); OWASP API Security Top 10.
- PTES phases: pre-engagement, intelligence gathering, threat modeling, vulnerability analysis, exploitation, post-exploitation, reporting.
- NIST SP 800-115 for test planning and techniques.

## Workflow

1. Confirm the scope record and engagement level.
2. Build the test plan from the [test plan template](references/test-plan.md).
3. Run passive and static checks; then authenticated dynamic tests.
4. Validate each candidate finding manually; discard false positives.
5. Exploit only as far as needed to prove impact, inside scope, without harming data.
6. Record evidence and reproduction steps.
7. Hand findings to `vulnerability-management` and write the report; schedule a retest.

## Tool selection and MCP integration

- Discover installed tools first; never assume a scanner exists.
- Every tool run goes through `security-tooling-safety`: target allowlist, rate limits, logging.

## Technical requirements

- Test log: time, tool and version, command or request, target, result.
- Evidence redacted for secrets and personal data.

## Authorization and ethics

- No testing of third-party targets, shared hosting neighbors or provider infrastructure outside their published policy.
- Exploit code is written only for the authorized target and kept inside the engagement.
- Stop at sensitive data; prove access without copying it.

## Example

**Request:** "Validate our scanner's two alerts on the staging API. The signed scope record covers `api.staging.shop.example`, level C, with test accounts A and B (customers). Alert 1: broken authorization on `/orders/{id}`. Alert 2: SQL injection on `/search?q=`. Our manual results: A requesting B's order 77 gets 200 with B's order; with no token, 401. `/search?q='` returns 200 and an empty list, same as any unmatched word, and the code uses a parameterized query."

**Approach:**
1. Confirm the host and accounts are in scope.
2. Judge each alert on the manual evidence, not the scanner's label.
3. Stop at one order: access is proven without collecting more data.

**Result:**

| Caller | Order 77 (B's) | Expected | Verdict |
|---|---|---|---|
| No token | 401 | 401 | Pass |
| Customer A | 200 | 403 or 404 | **Fail** |

- **Alert 1: confirmed, High (BOLA).** Reproduce: log in as A, then `GET /orders/77`. Fix: enforce order ownership server-side.
- **Alert 2: false positive.** No behavior difference, and the query is parameterized. Discarded, with the reason logged.
- **Untested:** write methods, admin roles, rate limits, other endpoints.
- **Retest:** after the fix, A must be denied order 77 and B must still receive it.

## Common mistakes

| Mistake | Correction |
|---|---|
| Reporting raw scanner output | Validate every finding |
| Aggressive scan in production | Use rate limits and an agreed window |
| Testing with a real user's account | Use dedicated test accounts |
| No retest after the fix | Schedule and record the retest |

## Failure recovery

- Service degradation: stop, notify the contact, record time and action.
- Evidence of a prior compromise: stop testing that asset and hand off to `incident-response-and-recovery`.

## Quality assurance and acceptance criteria

- Every reported finding has evidence, steps, severity and an in-scope asset.
- The report states coverage and untested areas.

## Deliverables

Test plan, test log, validated findings, retest results.

## Related skills

`security-engagement-and-authorization`, `security-tooling-safety`, `vulnerability-management`, `secure-software-development`.

## References

- [Test plan template](references/test-plan.md)
