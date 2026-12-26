# Orchestration Patterns

How the main session, skills and subagents work together. Rule: the main session orchestrates; **personas do not invoke other personas**.

## Patterns that work

1. **Direct.** The main session follows one skill. This is the default; most tasks need nothing else.
2. **Single reviewer.** The main session hands an artifact and its contract to one fresh-context subagent, then judges the findings itself.
3. **Parallel fan-out.** Independent, read-only questions go to several subagents at once. The main session merges and deduplicates the answers.
4. **Sequential phases.** Each phase ends in a written artifact (spec, plan, diff) that the next phase reads.

## Anti-patterns

- **A. Router persona.** An agent whose only job is to pick another agent. Skill descriptions already do this.
- **B. Persona calling a persona.** It hides work from the main session, multiplies cost and loses context. Return the finding and let the main session decide.
- **C. Parallel writers on the same files.** Edits overwrite each other. Give each writer separate files or a separate worktree.
- **D. Relaying conclusions as facts.** A subagent's report is evidence to check, not proof.

## Handing work to a subagent

State the goal, the files or area, the limits (read-only or not), what to return and in what form. The subagent does not see the conversation, so include what it needs, and leave out your own conclusion when you want an independent review.

## When not to delegate

Delegating costs more than it saves for a small task, when the steps depend on each other, or when the context is already loaded in the main session.
