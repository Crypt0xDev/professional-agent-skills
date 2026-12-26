# Definition of Done

The standing bar for every change, whatever the task. Acceptance criteria say _what_ to build; this list says when any change counts as finished. Mark an item "not applicable" with a reason instead of skipping it silently.

## Behavior

- [ ] Every acceptance criterion is met and was observed, not assumed.
- [ ] The change was exercised at runtime (command, request, page or job), not only compiled.
- [ ] Error paths and empty, large and invalid inputs behave as intended.

## Tests

- [ ] New behavior has a test that fails without the change.
- [ ] A bug fix includes a test that reproduces the bug.
- [ ] The full relevant suite passes; no test was skipped, deleted or weakened to get there.

## Code

- [ ] The diff contains only what the task needs.
- [ ] Lint, type check and build pass with no new suppressions.
- [ ] No debug output, dead code or secrets remain.

## Operations

- [ ] New failure modes are visible in logs, metrics or alerts.
- [ ] Migrations and configuration changes are listed, ordered and reversible, or the irreversible step is named.
- [ ] There is a known way to roll the change back.

## Handover

- [ ] Public behavior, configuration and decisions are documented where a reader will look.
- [ ] What was not verified is stated plainly.
