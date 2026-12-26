# Lifecycle and gates

## Ten-phase lifecycle

| Phase | Purpose | Gate evidence |
|---|---|---|
| 1. Brief | Objective, use, site, constraints, maturity | Signed-off brief or recorded user confirmation |
| 2. Information gathering | Surveys, studies, existing models, regulations | Information inventory with reliability rating |
| 3. Requirements | Functional, performance, regulatory, interfaces | Requirements list with acceptance criteria |
| 4. Concept | Options and selection criteria | Option comparison and chosen option |
| 5. Preliminary design | Systems, preliminary sizing, risks | Calculation records, risk register |
| 6. Design development | Coordinated disciplines | Coordination report, clash results |
| 7. Documentation | Drawings, models, schedules, specifications | Layout QA, model QA |
| 8. Verification | Independent checks, standards compliance | QA scorecard, issue register closed or accepted |
| 9. Delivery | Package in requested formats | Delivery manifest with versions and hashes when available |
| 10. Handover or as-built | Records for operations | As-built verification against field evidence |

## Assumptions log template

| ID | Assumption | Value | Source | Owner | Impact if wrong | Status |
|---|---|---|---|---|---|---|
| AS-001 | Example: floor finish level | ±0.00 | User drawing | Designer | Low | Open |

## Gate rule

A phase does not start until the previous gate has evidence. At maturity levels A and B, gates may be lightweight but must still be recorded.

## Sources

- Specification "Estudio Ingeniería", sections 12 and 15 (maintainer's brief, 2026-12-07).
- ISO 19650 series, information management using BIM (cited by number only; restricted text): https://www.iso.org
