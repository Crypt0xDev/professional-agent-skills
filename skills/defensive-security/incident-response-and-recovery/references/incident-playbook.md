# Incident playbook

## First hour checklist

- [ ] Open the incident log (UTC times).
- [ ] Name an incident lead and a scribe.
- [ ] Move communication out of band if email or chat may be compromised.
- [ ] Classify severity.
- [ ] Contain the most damaging activity first.
- [ ] Preserve volatile evidence where feasible before shutting down.
- [ ] Inform management; involve legal counsel for high and critical incidents.

## Ransomware

1. Disconnect affected hosts from the network; do not power them off if memory capture is planned.
2. Disable compromised accounts; check backup systems for tampering.
3. Identify the variant only from safe sources; do not run samples on production machines.
4. Restore from offline or immutable backups after the entry point is closed.
5. Report to the competent authorities; seek legal and insurer advice before any contact with attackers.

## Account takeover

1. Reset credentials, revoke sessions and tokens, re-enroll MFA.
2. Review recent activity: mail rules, OAuth grants, API keys, data access.
3. Remove persistence (forwarding rules, new devices, app passwords).

## Personal data exposure

1. Contain the exposure and preserve access logs.
2. Determine data classes, people affected and the time window.
3. Assess notification duties under the applicable law with counsel.

## Post-incident review questions

- How did the attacker get in, and why was it not prevented?
- When could we have detected it, and why did we not?
- What slowed the response?
- Which actions, owners and dates will prevent recurrence?

## Sources

- NIST SP 800-61 Rev. 3, Incident Response Recommendations and Considerations for Cybersecurity Risk Management: A CSF 2.0 Community Profile, April 2025.
- NIST CSF 2.0, NIST CSWP 29, 2024.
- CISA #StopRansomware Guide, cisa.gov.
