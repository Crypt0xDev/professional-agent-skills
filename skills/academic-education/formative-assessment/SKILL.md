---
name: formative-assessment
description: Designs formative assessment that changes what happens next - hinge questions, exit tickets, all-response techniques, diagnostic distractors, decision rules set in advance, actionable feedback and records by criterion. Use when a teacher wants to know what the class understood during or at the end of a lesson and decide what to do next, not only to grade.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: domain
---

# Formative Assessment

## Purpose

Collect quick evidence of learning while there is still time to act on it, and turn it into a teaching decision and useful feedback.

## Activation

- Checking understanding during a lesson or at its end.
- Deciding whether to move on, reteach or group learners for support.
- Finding the most common misconception before a summative assessment.

## Scope and exclusions

- In scope: check questions, exit tickets, all-response techniques, decision rules, feedback, records by criterion, self- and peer assessment.
- Out of scope: final grades and certification (`exam-and-item-writing`, `assessment-rubrics`); written reports for families (`feedback-and-progress-reporting`).

## Required inputs and default assumptions

| Input | Default assumption |
|---|---|
| Purpose and criteria of the lesson | From `curriculum-alignment` or the lesson plan |
| Known misconceptions | None supplied; propose the typical ones for the topic and mark them as proposals |
| Time for the check | Three to five minutes |
| Response mode | Paper or mini whiteboards; no devices |

## Professional principles

- **Evidence must change a decision**; if no result would change the plan, do not collect it.
- **Every learner responds**, not only volunteers.
- **Wrong answers are information**: design options so that each wrong answer points to a specific misconception.
- **Feedback moves learning forward**: where the learner is going, where they are, what to do next.

## Decision framework

| Decision | Rule |
|---|---|
| When | A hinge question at the point where the lesson branches; an exit ticket at the end |
| Question size | One idea, answerable in about one minute |
| Distractors | Each wrong option matches a named misconception |
| Decision rule | Set before asking, with thresholds that do not overlap (see below) |
| Record | By criterion, so the next lesson targets what is missing |
| Feedback | Specific to the criterion, with one next step; no grade on formative work |

Default decision rule (the teacher may change the thresholds before the check):

| Share of the class correct | Decision |
|---|---|
| 80 % or more | Move on; support the few who missed it individually or in a small group |
| 50 % to under 80 % | Reteach briefly with a new example, then check again |
| Under 50 % | Reteach the idea in a different way before moving on |

## Standards and frameworks

- Formative assessment: Black and Wiliam (1998); Wiliam (2011), five key strategies.
- Feedback model: Hattie and Timperley (2007), feed up, feed back, feed forward.
- Peru: the CNEB treats evaluation as formative and based on criteria; vocabulary from `curriculum-alignment`.
- Techniques and examples: [formative techniques](references/formative-techniques.md).

## Workflow

1. Take the lesson purpose and criteria.
2. List the two or three most likely misconceptions.
3. Write the check (hinge question or exit ticket) so each misconception produces a distinct answer.
4. Write the decision rule and the reteach move for each outcome before the lesson.
5. Choose the all-response technique and the time limit.
6. After the check: count answers, identify the most frequent error, apply the rule.
7. Give feedback per criterion with one next step, and record results by criterion.

## Tool selection and MCP integration

- Prefer paper, cards or mini whiteboards. Use a quiz or form tool only if the teacher asks and it is available.
- If a digital tool collects responses, keep only what the decision needs and avoid collecting names when not necessary.

## Technical requirements

- Each check lists: question, correct answer, misconception per wrong option, decision rule, reteach move.
- Records use criteria as columns and show counts or levels, not only a total score.

## Inclusion, privacy and ethics

- Results are not shown publicly with names; all-response techniques should not shame learners.
- Offer oral or drawn responses when writing is a barrier that is not the purpose.
- Formative results inform teaching; they are not used to label learners.

## Example

**Request:** "Grade 5, 30 learners. Tomorrow's criterion is 'compares decimals using place value'. I need one hinge question for mid-lesson, with mini whiteboards, and a plan for what to do with the answers."

**Approach:** Choose numbers of different lengths so that each typical error leads to a different option. Fix the thresholds and the teaching move before the lesson. Everyone writes a letter and shows it at the same time, after one minute.

**Result:**

**Question:** Which number is the greatest? A) 0.385  B) 0.62  C) 0.4

| Option | What it shows |
|-|-|
| A | "More digits means greater" (proposed misconception) |
| **B** | Correct: 6 tenths is more than 4 or 3 tenths |
| C | "Fewer digits means greater" (proposed misconception) |

| Correct answers | Action |
|-|-|
| 24 or more (80% or more) | Move on; support the others in a small group |
| 15 to 23 (50% to under 80%) | Compare 0.7 and 0.25 in a place-value chart, then ask a new question |
| 14 or fewer (under 50%) | Reteach with shaded hundredths grids before moving on |

**Also check:** if most errors are A, stress that the tenths are compared first, whatever the length.

**Feedback stem:** "You compared the number of digits. Next step: write both numbers in the chart and compare the tenths first."

## Common mistakes

| Mistake | Correction |
|---|---|
| Asking "¿entendieron?" | Ask a question that shows understanding |
| Deciding only from the percentage | Look at which wrong answer was chosen |
| "Bien" or "revisa" as feedback | Name the criterion, what is missing and one next step |
| Collecting evidence that changes nothing | Write the decision rule before the check |

## Failure recovery

- Results are mixed across misconceptions: group learners by misconception for the next activity.
- No time to act in the same lesson: start the next lesson with the reteach and a new check.

## Quality assurance and acceptance criteria

- Every check has a decision rule with non-overlapping thresholds and a planned action for each outcome.
- Every distractor maps to a named misconception, and feedback includes a next step.

## Deliverables

Check questions with answer key and misconception map, decision rule, feedback stems and a record template.

## Related skills

`lesson-planning`, `curriculum-alignment`, `assessment-rubrics`, `exam-and-item-writing`, `feedback-and-progress-reporting`, `teaching-quality-assurance`.

## References

- [Formative techniques](references/formative-techniques.md)
