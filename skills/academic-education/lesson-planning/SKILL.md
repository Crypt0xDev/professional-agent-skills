---
name: lesson-planning
description: Plans lessons, sequences and units backward from a learning purpose - sesión de aprendizaje (inicio, desarrollo, cierre), experiencias de aprendizaje, explicit modelling, guided and independent practice, timing, grouping, exit evidence and adaptations. Use when a teacher asks to plan a class, a sequence of sessions or a unit for a specific group.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: domain
---

# Lesson Planning

## Purpose

Produce sessions and units that a teacher can run as written, where every activity moves learners toward one purpose and ends in evidence the teacher can judge.

## Activation

- Planning a single session, a sequence of sessions, a unit or an experiencia de aprendizaje.
- Reworking a lesson that did not work, or preparing a substitute lesson.
- Turning a topic or textbook chapter into teachable sessions.

## Scope and exclusions

- In scope: purpose, sequence, timing, grouping, materials, exit evidence, teacher notes, adaptations.
- Out of scope: choosing competencies and criteria (`curriculum-alignment`), building the rubric or test (`assessment-rubrics`, `exam-and-item-writing`), slides (`instructional-presentations`).

## Required inputs and default assumptions

| Input | Default assumption |
|---|---|
| Level, grade and subject | Ask; required |
| Number and length of sessions | One session of 90 minutes in Peru, 60 otherwise |
| Purpose and criteria | From `curriculum-alignment`; if missing, propose one observable purpose and ask to confirm |
| Resources | Board, printed worksheets, no projector or devices |
| Group | About 30 learners, mixed prior knowledge, no information about support needs |

## Professional principles

- **Backward design**: purpose and evidence first, activities last.
- **Explicit before independent**: model, then guided practice, then independent practice (gradual release).
- **Activate prior knowledge** before new content, and check understanding often instead of at the end only.
- **Time is a constraint, not a wish**: minutes per moment must add up to the session length.

## Decision framework

| Decision | Rule of thumb | Basis |
|---|---|---|
| Purposes per session | One; two only if closely linked | Focus and evidence |
| Session moments | Inicio, desarrollo, cierre; desarrollo takes most of the time | Common practice in MINEDU guidance; proportions are a heuristic |
| Teacher talk | Present in short segments, each followed by a check or practice | Rosenshine: small steps, frequent checks |
| Grouping | Individual to gather evidence, pairs to practise, teams for open problems | Purpose of the activity |
| Practice | Enough guided practice that most learners succeed before working alone | Rosenshine: high success rate |
| Exit evidence | Every session ends with evidence linked to the criteria | Formative assessment |

## Standards and frameworks

- Backward design: Wiggins and McTighe, *Understanding by Design*.
- Principles of instruction: Rosenshine (2012).
- Peru: sesión de aprendizaje structure and vocabulary from `curriculum-alignment` and its CNEB profile.
- Template and worked example: [session template](references/session-template.md).

## Workflow

1. Take the purpose, criteria and evidence from `curriculum-alignment`, or propose them.
2. Design the exit evidence: the task that shows whether the purpose was met.
3. Inicio: a problem, question or situación significativa that creates the need to learn; activate prior knowledge; share the purpose and criteria.
4. Desarrollo: modelling with thinking aloud, guided practice with checks, independent practice.
5. Cierre: learners summarize, apply the exit task and reflect on what they learned (metacognition).
6. Adaptations: for each moment, one support and one extension (`accessible-materials-udl`).
7. Add minutes per moment and confirm the total equals the session length.
8. Write teacher notes: what to watch, likely errors and what to do if most learners do not reach the purpose, and which activity to cut if time runs short.

## Tool selection and MCP integration

- Deliver as an editable document by default. Use a document or slide connector only if the teacher asks and it is available.
- If the teacher shares a school template, fill it instead of imposing this one.

## Technical requirements

- Header: level, grade, area, title, date, duration, competency, purpose, criteria, evidence, instrument.
- Sequence table: moment, minutes, activity (teacher and learners), grouping, materials, check for understanding.
- The minutes column sums exactly to the duration.

## Inclusion, privacy and ethics

- Plan supports for the group without naming individual learners or their diagnoses in the document.
- Use contexts, names and examples that reflect the learners' communities and avoid stereotypes.
- Materials should be low-cost and available; do not assume devices or connectivity.

## Example

**Request:** "Plan one 90-minute session for fifth grade of primaria, Matemática, in Peru. Competency: 'Resuelve problemas de cantidad'. Purpose: compare fractions with different denominators and justify the answer. Criterion: uses equivalent fractions correctly. Thirty learners, board and worksheets only."

**Approach:** Design the exit task first and reserve time for the cierre. Then move from modelling to guided and independent practice, and check that the minutes total 90.

**Result:**

|Moment|Min|Activity|Grouping|Materials|Check|
|-|-|-|-|-|-|
|Inicio|15|Who ate more: 1/2 or 3/8 of equal cakes? Share purpose and criterion|Class|Board, worksheet|Show of hands with reasons|
|Desarrollo|15|Teacher models 2/3 and 3/4 as 8/12 and 9/12|Class|Board, worksheet|Learners explain one step|
|Desarrollo|25|Pairs solve four comparisons|Pairs|Worksheet|Review after every two|
|Desarrollo|15|Individual worksheet|Individual|Worksheet|Teacher circulates|
|Cierre|20|Exit task, summary and reflection|Individual|Worksheet|Checklist|

**Exit task:** "Which is greater, 3/4 or 5/8? Justify." Expected: 3/4 = 6/8, so 3/4 is greater.

**Support:** inicio, fraction strips printed on the worksheet; desarrollo, the same strips; cierre, sentence starter. **Extension:** inicio, find a second reason; desarrollo, order three fractions; cierre, create a comparison.

**Teacher notes:** Likely error: "8 is greater than 4, so 5/8 is greater." If most learners miss the exit task, reteach with strips. If time is short, cut the last two pair comparisons.

## Common mistakes

| Mistake | Correction |
|---|---|
| Purpose with "conocer" or "entender" | Use an observable verb tied to the criteria |
| Too much content for one session | Split across sessions or prioritize |
| No time left for the cierre | Reserve the cierre minutes before planning the desarrollo |
| Exit task that measures something else | Design it from the criteria, together with the purpose |

## Failure recovery

- The exit evidence shows most learners did not reach the purpose: plan a reteach with a different example and more guided practice.
- Time runs short in class: the teacher notes always name the activity to cut, never the exit evidence.

## Quality assurance and acceptance criteria

- Purpose, criteria, evidence and activities are aligned and the minutes add up.
- There is modelling, guided practice and independent practice, and at least one concrete adaptation.

## Deliverables

Session or unit plan with sequence table, exit evidence and teacher notes.

## Related skills

`curriculum-alignment`, `formative-assessment`, `assessment-rubrics`, `accessible-materials-udl`, `instructional-presentations`, `teaching-quality-assurance`.

## References

- [Session template](references/session-template.md)
