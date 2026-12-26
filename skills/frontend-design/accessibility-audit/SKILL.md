---
name: accessibility-audit
description: Audits web interfaces against WCAG 2.2 level AA and turns the findings into prioritized fixes with evidence. Use when asked to check accessibility, a11y, WCAG, screen reader or keyboard support, contrast or legal accessibility compliance, or before launching a public interface. For the visual design of a new UI use frontend-design.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: domain
---

# Accessibility Audit

## Overview

Find what stops real people from using an interface, prove it, and fix the most harmful barriers first. An automated scan starts the audit; it never finishes it, because tools cannot judge whether a name makes sense, a focus order is logical or an error can be understood.

## When to Use

- An audit, WCAG check or accessibility statement is requested
- A public site, form or checkout is about to launch
- Users report trouble with a keyboard, a screen reader, zoom or contrast

**When NOT to use:** building a new component, usability of a flow that is already accessible, or certifying legal conformity, which needs a qualified human auditor.

## Inputs

| Input | If missing |
|---|---|
| Pages, flows and states to cover | Choose the main flow plus one page per template, and say so |
| Target standard | WCAG 2.2 AA |
| Access to a running page | Review the code only, and label the findings "not verified at runtime" |

## Process

### 1. Define the sample

List pages, components and **states**: menu open, dialog open, form with errors, loading, empty. Most defects hide in states that a scan of the initial page never sees.

### 2. Automated scan

Run axe on every state, for example with Playwright:

```ts
import AxeBuilder from '@axe-core/playwright';

const results = await new AxeBuilder({ page })
  .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
  .analyze();
```

Review the `incomplete` results too: they need a human decision. Zero violations means "no automatic findings", not "accessible".

### 3. Keyboard pass

With Tab, Shift+Tab, Enter, Space, arrows and Escape only, complete each flow. Record any control that cannot be reached or operated, invisible or covered focus, traps, illogical order, and focus lost after closing a dialog or removing an item.

### 4. Screen reader pass

Check the name, role, value and state of each control, headings, landmarks, form errors and live updates. If no screen reader is available, inspect the accessibility tree and state that this is a weaker check.

### 5. Visual pass

Text and control contrast in every state and theme, 200% text, reflow at 320 px, forced colors, reduced motion, and information carried only by color.

### 6. Report and prioritize

| Severity | Meaning |
|---|---|
| Blocker | A group of users cannot complete a main task |
| Serious | The task is possible but very hard, or needs help |
| Moderate | Causes confusion or delay |
| Minor | Annoyance or technical failure with little effect |

Group repeated defects by root cause. Fifty unnamed icon buttons from one component are one finding.

### 7. Fix and verify

Fix the shared component first, repeat the check that failed, and add an automated test so it does not come back.

## Finding format

```
[BLOCKER] Payment dialog cannot be closed with the keyboard
Where:     /checkout, dialog "Add card"
Criterion: 2.1.2 No Keyboard Trap (A)
Evidence:  Tab cycles inside the dialog; Escape and the X icon (a div) do nothing
Affects:   Keyboard and screen reader users
Fix:       Use <button> for the X, handle Escape, return focus to "Add card"
Verified:  Runtime, Chromium, keyboard only
```

## Frequent defects and fixes

| Defect | Fix |
|---|---|
| `<div onClick>` | `<button type="button">` |
| Icon button without a name | `aria-label`, with the icon `aria-hidden="true"` |
| Placeholder used as the label | A visible `<label for>` |
| `outline: none` | A `:focus-visible` style with at least 3:1 contrast |
| Error shown only in red | Text linked with `aria-describedby`, plus `aria-invalid="true"` |
| Custom select or tabs | The native element, or the full ARIA APG pattern |
| Toast that is never announced | A live region that already exists before the message arrives |

More patterns, with code: [Accessible component patterns](references/component-patterns.md).

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "Lighthouse gives 100" | It covers only what a tool can detect |
| "We will install an overlay widget" | Overlays do not repair the underlying code and can interfere with assistive technology |
| "I'll add ARIA to be safe" | Wrong ARIA is worse than none; start with native HTML |

## Verification

- [ ] The sample includes states, not only pages
- [ ] Automated, keyboard, screen reader and visual passes were done, or the missing ones are named
- [ ] Every finding has a location, a criterion, evidence and a fix
- [ ] Findings are grouped by root cause and ordered by user impact
- [ ] Fixes were checked again with the method that found the defect
- [ ] The report does not claim legal conformity
- [ ] The shared list in `../../../references/accessibility-checklist.md` was walked through
