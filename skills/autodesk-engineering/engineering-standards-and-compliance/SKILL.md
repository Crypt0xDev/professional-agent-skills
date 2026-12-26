---
name: engineering-standards-and-compliance
description: Jurisdiction-aware handling of building codes, engineering standards, regulations and permits, with a dedicated Peru profile covering the Reglamento Nacional de Edificaciones, Código Nacional de Electricidad, MVCS, MINEM, MTC, SENCICO and municipal parameters. Identifies the governing documents and editions, records what must be verified, and never fabricates regulatory values or applies foreign codes by default. Use whenever a design must comply with a code, a permit is involved, or a regulatory value such as a load, clearance, slope or protection rating is needed.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: core
---

# Engineering Standards and Compliance

## Purpose

Establish which standards govern a project and how compliance will be demonstrated, without inventing or misquoting any requirement.

## Activation

- Any mention of code, norm, regulation, permit, license, RNE, CNE, ISO, ASTM, ACI, NFPA, IEC or similar.
- Any request for a regulatory value (loads, clearances, minimum dimensions, slopes, cover, protection).
- Projects in Peru or any named jurisdiction.

## Scope and exclusions

- In scope: jurisdiction identification, governing document list, edition control, compliance matrix, verification tasks, citations by number and title.
- Out of scope: reproducing restricted standard text, legal advice, certification or approval.

## Required inputs and default assumptions

| Input | Default assumption |
|---|---|
| Country, region, municipality | Ask; without it no regulatory value is applied |
| Building or system use and occupancy | Ask |
| Permit stage and authority | Ask |
| Client or project standards | Ask whether any override or supplement apply |
| Date of permit application | Determines which edition and transitional provisions apply |

## Professional principles

- **Jurisdiction decides**: the governing document is the one adopted by the authority having jurisdiction.
- **Edition matters**: cite document, edition or amendment, and date; check transitional provisions.
- **No fabricated values**: if the value is not available from a verified source, write "to be verified in [document, article]".
- **No automatic foreign codes**: foreign standards apply to Peruvian projects only when a Peruvian norm refers to them, the authority accepts them, or the client specifies them, and that basis is recorded.
- **No wholesale reproduction**: cite and paraphrase minimally; restricted standards are referenced by number and title.
- **Compliance is evidenced**, not asserted.

## Decision framework

| Situation | Action |
|---|---|
| Jurisdiction known, document verified | Cite document and article; record in compliance matrix |
| Jurisdiction known, document not verified | List as verification task; mark dependent values as assumptions |
| Jurisdiction unknown | Ask; proceed only with non-regulatory work |
| Peruvian norm silent, foreign reference considered | Record the justification and acceptance basis |
| Conflicting requirements | Report the conflict; the stricter or authority-designated rule is proposed, not assumed |

See [Peru regulatory profile](references/peru-regulatory-profile.md).

## Calculations and standards

- Values that come from standards feed `engineering-calculations` with the citation in the calculation record.
- Load combinations, design limits, protection requirements and clearances are never invented; they are taken from the governing document or left as verification tasks.

## Workflow

1. Identify jurisdiction, authority, use, occupancy and permit stage.
2. List governing documents with edition and verification status (for Peru, start from `references/peru-regulatory-profile.md`).
3. Build a compliance matrix: requirement, source, design response, evidence, status.
4. Feed verified values to calculations; log unverified ones as assumptions.
5. Review the matrix at each gate.

## Tool selection and MCP integration

- No tool is required. Models can be queried read-only to collect evidence (dimensions, areas, parameters) for the compliance matrix.

## Technical requirements

- Compliance matrix columns: ID, requirement, document and article, edition, design response, evidence, status, reviewer.
- Citations include document code, title, edition or amending resolution, and date.

## Safety considerations

- Life-safety requirements (structure, fire, egress, electrical protection, accessibility) are flagged as critical and require professional review.

## Example

**Request:** "Give me the minimum stair width for a four-storey office building in Arequipa, Peru. We apply for the municipal building permit in March 2027. The client has no additional standards. If you don't have the Peruvian value, use the IBC."

**Approach:**
1. Jurisdiction, use, stage and date are known, so identify the governing Peruvian documents.
2. No verified text was provided, so give no width from memory.
3. Reject the IBC as a substitute: no Peruvian norm, authority or client basis is recorded.

**Result:**

**No width can be stated yet.** Compliance matrix extract:

| ID | Requirement | Document and article | Edition | Status |
|:-|:-|:-|:-|:-|
| C-01 | General stair dimensions | RNE A.010, article to be verified | To be verified | Open |
| C-02 | Office-specific provisions | RNE A.080, article to be verified | To be verified | Open |
| C-03 | Egress stair width (**critical**) | RNE A.130, article to be verified | To be verified | Open |

**Verification tasks:**
1. Obtain the texts in force on the application date and check transitional provisions.
2. Confirm the occupant load per floor.
3. Have a licensed professional review C-03.

Until then, any stair width in the drawings is labelled "assumption, not verified".

## Common mistakes

| Mistake | Correction |
|---|---|
| Quoting a value from memory | Verify or mark "to be verified" |
| Using a superseded edition | Check amendments and transitional provisions |
| Applying ACI, NEC or Eurocode to Peru by default | Use Peruvian norms; justify any foreign reference |
| Copying standard text into deliverables | Cite and summarize briefly |

## Failure recovery

- Source not reachable: record the gap, continue with labeled assumptions at Levels A–B, block at C–E.
- Requirement discovered late: update the matrix, assess impact, reopen affected deliverables.

## Quality assurance and acceptance criteria

- Every regulatory value has a verified citation or is labeled as an assumption.
- The compliance matrix covers every critical requirement.
- No restricted text is reproduced.

## Deliverables

Governing documents list, compliance matrix, verification task list, assumptions feed.

## Related skills

`engineering-project-director`, `engineering-calculations`, `engineering-risk-assessment`, `engineering-quality-assurance`.

## References

- [Peru regulatory profile](references/peru-regulatory-profile.md)
