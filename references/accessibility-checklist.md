# Accessibility Checklist

Target: WCAG 2.2 level AA. Automated tools find only part of the problems, so the keyboard and screen reader passes are required.

## Structure

- [ ] The page has a `lang`, a unique `title`, landmarks and one clear `h1`; heading levels are not chosen for their size.
- [ ] Native elements are used first: `button` for actions, `a href` for navigation, `label` for inputs.
- [ ] ARIA is added only where HTML has no equivalent, with the keyboard behavior that the role promises.

## Keyboard and focus

- [ ] Every action works with the keyboard alone, in a logical order, with no trap (2.1.1, 2.1.2, 2.4.3).
- [ ] Focus is always visible and not hidden behind sticky content (2.4.7, 2.4.11).
- [ ] Dialogs move focus in, keep it in, close with Escape and return focus to the trigger.
- [ ] A skip link reaches the main content.

## Perception

- [ ] Text contrast is at least 4.5:1, or 3:1 for large text (1.4.3); controls, focus indicators and meaningful graphics reach 3:1 (1.4.11).
- [ ] Color is never the only signal (1.4.1).
- [ ] Content reflows at 320 CSS px and works at 200% text size (1.4.10, 1.4.4).
- [ ] Informative images have useful `alt`; decorative images have `alt=""`.
- [ ] Video has captions; motion respects `prefers-reduced-motion`.

## Forms and interaction

- [ ] Each field has a visible label; errors are in text, tied to the field with `aria-describedby`, and announced.
- [ ] Known personal fields use `autocomplete` (1.3.5).
- [ ] Targets are at least 24 by 24 CSS px or have enough spacing (2.5.8).
- [ ] Every drag action has a single-pointer alternative (2.5.7).
- [ ] Sign-in does not depend on a memory or puzzle test without an alternative; pasting passwords works (3.3.8).
- [ ] Dynamic updates are announced through a live region (4.1.3).

## Verification

1. Automated scan (axe, Lighthouse) on each state, not only the initial page.
2. Keyboard-only pass through every main flow.
3. Screen reader pass: NVDA with Firefox or Chrome on Windows, VoiceOver with Safari on macOS and iOS.
4. 200% and 400% zoom, forced colors and reduced motion.

## Sources

- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- ARIA Authoring Practices Guide: https://www.w3.org/WAI/ARIA/apg/
