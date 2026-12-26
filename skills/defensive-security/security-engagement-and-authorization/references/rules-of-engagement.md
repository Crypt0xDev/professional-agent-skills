# Rules of engagement template

Fill this with the user before any level C, D or E step. Leave nothing implicit.

## Record

| Field | Value |
|---|---|
| Engagement name and date | |
| Engagement level | C / D / E |
| System owner (organization) | |
| Authorizer (name, role) | Must have authority over every target |
| In-scope targets | Exact hosts, IP ranges, URLs, accounts, repositories, cloud account IDs |
| Out-of-scope targets | Explicit list, including third-party services |
| Allowed techniques | For example: authenticated scanning, manual web testing |
| Prohibited techniques | Default: denial of service, social engineering, physical access, data exfiltration, persistence |
| Testing window and time zone | |
| Rate limits | Requests per second, concurrent connections |
| Test accounts | Created for the test; never real users' accounts |
| Data handling | No copying of personal data; evidence redacted; retention and deletion date |
| Third-party policies checked | Cloud, hosting, CDN, SaaS |
| Emergency contacts | Owner contact and escalation path |
| Stop conditions | Service degradation, sensitive data reached, out-of-scope response, contact request |
| Rollback plan | For level D |
| Reporting | Format, recipients, deadline |

## Stop conditions in detail

Stop immediately and notify the contact when:

- a service slows down or fails;
- personal, financial or health data becomes accessible;
- a target answers that may be outside the scope;
- a previous compromise by someone else is suspected (hand off to incident response);
- the contact asks to stop.

## Safe alternatives to offer when declining

- Hardening guidance for the user's own systems.
- A local lab with intentionally vulnerable applications.
- Capture-the-flag platforms designed for practice.
- A defensive explanation of how the attack works and how to detect it.

## Sources

- NIST SP 800-115, Technical Guide to Information Security Testing and Assessment, 2008.
- Penetration Testing Execution Standard (PTES), pre-engagement interactions.
- Ley 30096, Ley de Delitos Informáticos (Peru), 2013, modified by Ley 30171, 2014. Verify the current text in El Peruano.
