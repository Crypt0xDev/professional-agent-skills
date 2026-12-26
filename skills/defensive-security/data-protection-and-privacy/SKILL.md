---
name: data-protection-and-privacy
description: Personal data protection and privacy engineering - data inventory and classification, minimization, purpose and legal basis, consent, retention and deletion, data-subject rights, processors and international transfers, privacy by design, privacy impact assessment and breach handling, with Peru's Ley 29733 and DS 016-2024-JUS as the primary profile and GDPR or other laws only when their scope applies. Use when a system collects or processes personal data, when asked about Ley 29733 or GDPR compliance, or when designing retention, deletion, consent or data sharing.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: domain
---

# Data Protection and Privacy

## Purpose

Collect only the personal data needed, protect it, honor people's rights and meet the applicable law.

## Activation

- Systems that collect or process personal data.
- Questions about Ley 29733, its regulation, GDPR or other privacy laws.
- Retention, deletion, consent, analytics, sharing with vendors or LLM providers.

## Scope and exclusions

- In scope: inventory, classification, minimization, purposes, consent, retention, rights, processors, transfers, privacy by design, impact assessment, breach handling.
- Out of scope: legal opinions and filings with authorities (refer to counsel); registering databases on the user's behalf.

## Required inputs and default assumptions

| Input | Default assumption |
|---|---|
| Jurisdiction of the organization and of data subjects | Ask; Peru profile when the organization is in Peru |
| Data categories, including sensitive data | Inventory them |
| Purposes and legal basis | Ask |
| Processors and transfers | Inventory them |
| Retention needs | Ask; none assumed |

## Professional principles

- **Data you do not hold cannot leak**: minimize.
- **Purpose first**: "might be useful later" is not a purpose.
- **Retention is designed in**, with a working deletion path through backups, caches and analytics.
- **Sharing is sharing**: analytics, ad and LLM vendors receive personal data only with a basis and a contract.
- **Cite the law, do not paraphrase it from memory.**

## Decision framework

| Situation | Action |
|---|---|
| New personal data field | Classify, state purpose, set retention |
| Sensitive data (health, biometrics, and other special categories) | Higher protection; check specific legal conditions |
| Sending personal data to a vendor or LLM | Check basis, contract, transfer rules; minimize or pseudonymize |
| Data subject request | Verify identity, locate all copies, respond within the legal period |
| Suspected breach | Contain and assess notification duties (`incident-response-and-recovery`) |

## Standards and frameworks

- Peru: Ley 29733 and DS 016-2024-JUS (in force since 2025; replaced DS 003-2013-JUS); ANPD as authority. See the profile in `security-standards-and-compliance`.
- GDPR (EU 2016/679) only when its territorial scope applies.
- ISO/IEC 27701 for privacy information management.

## Workflow

1. Build the data inventory with the [data inventory template](references/data-inventory.md).
2. Classify data and map flows, processors and transfers.
3. Check purposes, legal basis and consent per processing.
4. Design minimization, retention and deletion.
5. Design rights handling: access, rectification, cancellation, opposition (ARCO in Peru) and others that apply.
6. Run an impact assessment for high-risk processing.
7. Verify security measures with `secure-software-development` and `security-testing`.

## Tool selection and MCP integration

- Discovery of personal data in systems runs only within scope; results report locations and counts, not the data.

## Technical requirements

- Each store of personal data: purpose, legal basis, retention, deletion method, access list, location, processors.

## Authorization and ethics

- Never help collect, aggregate or de-anonymize personal data about people without a lawful basis.
- Reports refer to records by count and category, never by copying personal data.

## Example

**Request:** "We're a clinic in Lima with patients only in Peru. We want to send appointment notes (name, DNI, phone, symptoms) to an external LLM vendor hosted abroad to generate summaries for our doctors. There's no contract with the vendor yet. What must change first?"

**Approach:**
1. Start with Ley 29733 and DS 016-2024-JUS, not GDPR: the organization and its patients are in Peru.
2. Classify each field; symptoms are health data and need higher protection.
3. Remove what the summary does not need, then list what blocks launch.

**Result:** Do not send notes yet.

| Field | Class | Send to vendor? |
|---|---|---|
| Name, DNI, phone | Personal | No; replace with a random visit code, mapping kept in the clinic |
| Symptoms | Sensitive (health) | Only the text needed, after removing identifiers from free text |

Pseudonymized notes are still treated as personal data.

Blocking items:
- Legal basis or consent for this purpose: to be verified with counsel.
- Cross-border transfer conditions: to be verified in the official text.
- Vendor contract covering use, retention, deletion and model training.
- Retention period and deletion path, including vendor logs and backups: clinic to define.
- Impact assessment completed.

## Common mistakes

| Mistake | Correction |
|---|---|
| Applying GDPR to a Peru-only business by default | Start with Ley 29733 and check scope |
| Deleting from the database only | Include backups, caches, analytics, logs |
| Sending raw personal data to an LLM | Minimize, pseudonymize, contract |
| Citing the 2013 regulation | It was replaced by DS 016-2024-JUS |

## Failure recovery

- Unknown data location: run discovery within scope; treat unknown stores as a risk.
- Request cannot be fulfilled in time: document, inform the data subject, fix the process.

## Quality assurance and acceptance criteria

- Every personal data store has purpose, basis, retention and deletion path.
- Every legal statement is cited with edition or marked "to be verified".

## Deliverables

Data inventory, processing records, retention schedule, rights procedure, impact assessment.

## Related skills

`security-standards-and-compliance`, `incident-response-and-recovery`.

## References

- [Data inventory template](references/data-inventory.md)
