# Dependency triage guide

## Decision tree

1. Is the vulnerable package actually installed at the reported version (check the lockfile)?
   - No: close as not applicable, with evidence.
2. Is it reachable at runtime, build, deploy or only in tests?
   - Runtime or deploy: continue at full severity.
   - Test only: lower priority, still plan the fix.
3. Is the vulnerable function used, or the input attacker-controlled?
   - Unknown: treat as reachable.
4. Is a fixed version available within the declared range?
   - Yes: upgrade, run tests, release.
   - Only across a major version: plan the migration; consider an override with tests.
   - No fix: mitigate (configuration, input filtering, isolation) and document.
5. Is it known to be exploited (CISA KEV) or likely (high EPSS)?
   - Yes: raise priority.

## New package review

| Signal | Check |
|---|---|
| Name | Typosquatting against popular packages |
| Owner and maintainers | Known, active, multiple maintainers |
| Release age | Very new releases of old packages deserve a look |
| Install scripts | Present? What do they do? |
| Provenance | Registry signatures or build attestations available |
| Transitive graph | Size and quality of new transitive dependencies |

## Sources

- OWASP Top 10:2025, A03 Software Supply Chain Failures.
- SLSA specification, slsa.dev.
- NIST SP 800-218, Secure Software Development Framework (SSDF) Version 1.1, 2022.
- CISA Known Exploited Vulnerabilities Catalog, cisa.gov.
- FIRST Exploit Prediction Scoring System (EPSS), first.org/epss.
- Adapted in part from `security-and-hardening` (Addy Osmani, MIT; adaptive-engineering-skills by Crypt0xDev, MIT).
