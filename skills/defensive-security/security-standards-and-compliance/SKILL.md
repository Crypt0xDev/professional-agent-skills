---
name: security-standards-and-compliance
description: Security standards, frameworks and regulation with jurisdiction awareness - ISO/IEC 27001 and 27002, NIST CSF 2.0, CIS Controls, OWASP ASVS and Top 10, PCI DSS, SOC 2 readiness, and Peru (Ley 29733 and DS 016-2024-JUS, Ley 30096, SBS cybersecurity regulation, Estrategia Nacional de Ciberseguridad 2026-2030). Use when mapping controls to a framework, preparing for an audit, answering "do we comply?", or citing any regulatory requirement.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: core
---

# Security Standards and Compliance

## Purpose

Select the frameworks and laws that apply, map controls to them, and cite them accurately without inventing requirements.

## Activation

- "Do we comply with …?", audit preparation, control mapping.
- Any regulatory claim: deadlines, fines, notification duties, mandatory controls.
- Choosing a security baseline for a project.

## Scope and exclusions

- In scope: framework selection, control mapping, gap analysis, evidence lists, jurisdiction profiles, citation rules.
- Out of scope: certification (only accredited auditors certify); legal advice (refer to a lawyer).

## Required inputs and default assumptions

| Input | Default assumption |
|---|---|
| Jurisdiction | None assumed; ask |
| Sector (finance, health, public, retail) | Ask |
| Data classes | Personal data until classified |
| Target framework or audit | Ask; otherwise recommend a baseline |
| Organization size and stage | Ask |

## Professional principles

- **Never fabricate** a requirement, article number, deadline, fine or control ID.
- **Cite with edition**: name, number, year and the official source; mark anything unverified as "to be verified".
- **Do not apply foreign law automatically**: GDPR does not govern a Peruvian company unless its scope applies.
- **Compliance is not security**: passing an audit does not prove a system is secure.
- **No wholesale copying** of paid standards; summarize and cite.

## Decision framework

| Need | Baseline |
|---|---|
| Management system and certification | ISO/IEC 27001:2022 with ISO/IEC 27002:2022 controls |
| Program structure and maturity | NIST CSF 2.0 |
| Prioritized technical controls | CIS Controls v8.1 |
| Application security requirements | OWASP ASVS 5.0 |
| Web application risk awareness | OWASP Top 10:2025 |
| Card payments | PCI DSS v4.0.1 |
| LLM and agent systems | OWASP Top 10 for LLM Applications and for Agentic Applications |
| Peru personal data | Ley 29733 and its regulation DS 016-2024-JUS |

The [Peru regulatory profile](references/peru-regulatory-profile.md) lists Peruvian sources and their verification status.

## Standards and frameworks

- The table above is the citation list. Editions were checked on 2026-12-07 where the profile says so; everything else must be verified before it is cited as current.

## Workflow

1. Confirm jurisdiction, sector and data classes.
2. Select the applicable laws and the voluntary frameworks.
3. Map existing controls to the framework; mark gaps.
4. For each gap: control, owner, evidence needed, priority (likelihood and impact).
5. List the evidence an auditor would request.
6. State what requires a lawyer or an accredited auditor.

## Tool selection and MCP integration

- Official sources (El Peruano, gob.pe, standards bodies) are preferred; use web access only when available, and record the date checked.

## Technical requirements

- Each citation: instrument, number, year, issuing body, article or clause when used, source, date verified.

## Authorization and ethics

- Never state that an organization "complies" or is "certified"; state which controls were mapped and what evidence exists.
- Never invent fines, deadlines or notification periods.

## Example

**Request:** "We're a 20-person online retailer in Peru, selling only to customers in Peru. We store names, addresses and order history, and a payment provider's hosted page takes the cards. We have MFA for admins and daily backups, but no data inventory and no restore tests. Do we comply with the data law, and do we need GDPR?"

**Approach:**
1. Use the stated jurisdiction, sector and data classes to select instruments.
2. Check GDPR's territorial scope instead of applying it by default.
3. Map known controls and mark gaps, without declaring compliance.

**Result:**

| Instrument | Applies? |
|---|---|
| Ley 29733 and DS 016-2024-JUS | Yes: personal data in Peru |
| PCI DSS v4.0.1 | Yes, likely reduced scope; confirm with the provider or acquirer |
| GDPR | Not indicated by these facts; reassess if you target people in the EU |
| CIS Controls v8.1 | Voluntary baseline |

| Area | Status | Evidence needed | Proposed owner |
|---|---|---|---|
| Admin MFA | In place, as reported | Configuration export | IT |
| Data inventory | **Gap, high** | Inventory of data, purpose, location | Operations |
| Restore tests | **Gap, medium** | Dated restore record | IT |

Compliance cannot be confirmed from this mapping. Specific articles, deadlines and registration duties are **to be verified** in official sources, with a Peruvian lawyer.

## Common mistakes

| Mistake | Correction |
|---|---|
| Citing an outdated regulation | Check for replacements (for example DS 003-2013-JUS was replaced by DS 016-2024-JUS) |
| GDPR applied by default | Check territorial scope first |
| "ISO 27001 compliant" from a checklist | Certification needs an accredited audit |
| Copying standard text | Summarize and cite |

## Failure recovery

- Source unavailable: mark the item "to be verified" and continue with the framework structure.
- Conflicting sources: cite both and recommend legal confirmation.

## Quality assurance and acceptance criteria

- Every regulatory statement has a citation with edition or is labeled "to be verified".
- No compliance or certification claim appears without evidence and an auditor.

## Deliverables

Applicable-framework list, control mapping, gap analysis, evidence checklist.

## Related skills

`data-protection-and-privacy`, `security-quality-assurance`, `incident-response-and-recovery`.

## References

- [Peru regulatory profile](references/peru-regulatory-profile.md)
