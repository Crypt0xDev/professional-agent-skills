# Rubric and checks

## Weighted rubric

| Criterion                          | Weight | Full marks when                                                         |
| ---------------------------------- | ------ | ----------------------------------------------------------------------- |
| Technical accuracy                 | 20     | Findings and recommendations are correct for the technology and version |
| Evidence and reproducibility       | 20     | Every finding has evidence and steps another person can repeat          |
| Scope and authorization compliance | 15     | Every action and finding is inside the scope record                     |
| Risk and severity justification    | 15     | Ratings are computed or justified in context                            |
| Remediation quality                | 10     | Fixes are specific, prioritized and verifiable                          |
| Standards and citations            | 10     | Frameworks and laws are cited with edition; nothing invented            |
| Data handling                      | 5      | No secrets or personal data exposed in the deliverable                  |
| Clarity for the audience           | 5      | Executive and technical readers can act on it                           |

Target: 95. Critical defects block delivery whatever the score.

## Finding verification checklist

- [ ] Asset is in scope.
- [ ] Evidence attached (request and response, code line, configuration, log).
- [ ] Reproduction steps work as written.
- [ ] Not a known false-positive pattern of the tool.
- [ ] Severity justified (CVSS v4.0 vector or qualitative reasoning).
- [ ] Remediation and a verification test are given.

## Limitation statement template

> This assessment covered [scope] between [dates] at engagement level [X]. It did not cover [exclusions]. Tools used: [list]. Absence of findings in an area does not prove absence of vulnerabilities.

## Sources

- NIST SP 800-115, section on reporting, 2008.
- OWASP Web Security Testing Guide (WSTG), reporting chapter, owasp.org.
- FIRST, Common Vulnerability Scoring System v4.0 Specification, November 2023.
