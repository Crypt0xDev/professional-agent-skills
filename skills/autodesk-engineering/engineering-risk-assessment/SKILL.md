---
name: engineering-risk-assessment
description: Engineering risk assessment for designs, models and automation - hazard identification, failure modes and effects, safety-critical element classification, likelihood and consequence rating, mitigation, residual risk, and escalation to licensed professionals. Covers structural, electrical, hydraulic and pressure, fire and egress, geotechnical, construction, data-integrity and automation risks. Use when a design affects human safety, property, environment or critical data, or when deciding what must be reviewed by a professional.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: core
---

# Engineering Risk Assessment

## Purpose

Find what can go wrong, how badly, and what must be done or reviewed before a design or a model change is trusted.

## Activation

- Structural, electrical, pressure, fire, egress, geotechnical or chemical aspects.
- Construction sequencing, temporary works, maintenance access.
- Automated modifications to live models or batches.
- Any request to declare something "safe".

## Scope and exclusions

- In scope: hazard identification, FMEA-style analysis, risk rating, mitigations, residual risk, escalation rules.
- Out of scope: certification of safety, legal liability opinions, site safety plans required by law (prepared by the responsible professional).

## Required inputs and default assumptions

| Input | Default assumption |
|---|---|
| System description and use | From the brief |
| Occupants and exposure | Ask |
| Maturity level | From the director |
| Applicable safety norms | From `engineering-standards-and-compliance` |
| Risk acceptance criteria | Project-defined; otherwise qualitative matrix in reference |

## Professional principles

- **Safety cannot be inferred from geometry**: a member that looks right, a wiring diagram that looks complete or a pipe that looks big enough is not evidence of safety.
- **Hierarchy of controls**: eliminate, substitute, engineer, administrate, protect.
- **Escalate early**: safety-critical elements go to licensed professional review.
- **Residual risk is stated**, never hidden.

## Decision framework

| Risk level | Action |
|---|---|
| Critical (life safety, collapse, electrocution, fire, flooding) | Block delivery until verified by calculation and professional review |
| High | Mitigate and verify before the next gate |
| Medium | Mitigate or accept with documented justification |
| Low | Record and monitor |

See [risk register and matrix](references/risk-register.md).

## Calculations and standards

- Risk ratings use the qualitative matrix unless the project defines a quantitative method.
- Verification of mitigations uses `engineering-calculations` and governing standards.

## Workflow

1. List functions and components; identify hazards per discipline.
2. For each failure mode: cause, effect, detection, likelihood, consequence. Record detection in the register too: a failure that is hard to detect raises the priority.
3. Rate risk; classify safety-critical elements.
4. Define mitigations and verification evidence.
5. Record residual risk and responsible reviewer.
6. Feed critical items to `engineering-quality-assurance` as blocking criteria.

## Tool selection and MCP integration

- Model queries can locate safety-critical elements (structural members, electrical panels, egress paths) for the register.
- Risks of automation itself (wrong target, partial writes, timeouts) are assessed with `engineering-automation-safety`.

## Technical requirements

- Register fields: ID, element, hazard, failure mode, cause, effect, detection, likelihood, consequence, rating, mitigation, verification, owner, residual risk, status.

## Safety considerations

- Never state that structural, electrical, pressure or fire systems are safe based on AI output alone.
- Flag any request to bypass protection devices or safety factors and refuse to design it.

## Example

**Request:** "We want a 6 m³ water tank on the roof of an existing school, above a classroom for 40 pupils. Level B. The roof looks solid, and there is no structural calculation. Can you confirm it is safe?"

**Approach:**
1. Decline to confirm safety, because appearance is not evidence.
2. Quantify the added load, then rate by consequence to people.
3. Apply the hierarchy of controls, starting with elimination.

**Result:**

**Safety cannot be confirmed.** Water alone adds 6 m³ × 1,000 kg/m³ × 9.81 m/s² ≈ 58.9 kN, excluding the tank and its supports.

|Field|R-01|R-02|
|:-|:-|:-|
|Element|Existing roof structure|Tank and float valve|
|Hazard|Added tank load above classroom|Uncontrolled water release|
|Failure mode|Roof overload|Tank overflow|
|Cause|Unverified capacity|Float valve fails|
|Effect|Collapse onto pupils|Water on roof, leaks|
|Detection|Difficult|Easy with alarm|
|Likelihood|Possible (assumed)|Possible (assumed)|
|Consequence|Catastrophic|Moderate|
|Rating|**Critical**|Medium|
|Mitigation|Place tank at ground level; otherwise verify and strengthen roof|Overflow pipe and level alarm|
|Verification|Structural calculation|Functional test|
|Owner|Licensed structural engineer|Plumbing designer|
|Residual risk|Undetermined|Low if tested|
|Status|Open, blocking|Open|

**R-01 blocks delivery** until verified by calculation and professional review.

## Common mistakes

| Mistake | Correction |
|---|---|
| Treating drawings as proof of safety | Require calculations and review |
| Rating without consequence analysis | Analyze effects on people and property |
| Hiding residual risk | State it explicitly |
| Late escalation | Classify critical elements at concept stage |

## Failure recovery

- New hazard discovered late: add it, rate it, reopen affected gates.
- Mitigation not verifiable: escalate to a professional and mark the item blocking.

## Quality assurance and acceptance criteria

- Every safety-critical element has a mitigation, evidence and reviewer.
- No critical risk is open at delivery without a verifying calculation and professional review; the responsible professional may accept only the residual risk that remains.

## Deliverables

Risk register, safety-critical element list, escalation list.

## Related skills

`engineering-project-director`, `engineering-standards-and-compliance`, `engineering-automation-safety`, `engineering-quality-assurance`.

## References

- [Risk register and matrix](references/risk-register.md)
