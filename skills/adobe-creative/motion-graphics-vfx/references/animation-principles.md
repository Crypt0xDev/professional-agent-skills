# Animation principles applied to motion design

| Principle | Motion design application |
|---|---|
| Timing | Number of frames defines weight and mood; heavier objects take longer to start and stop |
| Spacing | Distance between frames creates easing; tight spacing = slow, wide = fast |
| Slow in / slow out | Default for natural motion; UI often uses fast-out, slow-in |
| Anticipation | Small reverse move before a main move (a logo dips before rising) |
| Follow-through and overlap | Parts settle after the main move; text characters stagger |
| Arcs | Natural movement follows curves; motion paths should not be straight unless mechanical |
| Squash and stretch | Conveys elasticity; keep volume constant; use sparingly in corporate work |
| Staging | Direct attention to one action at a time |
| Secondary action | Supporting motion that reinforces the main action without competing |
| Exaggeration | Push poses and timing for clarity, within the brand tone |
| Solid drawing | Consistent perspective and volume in 2.5D and character work |
| Appeal | Clear, pleasing design; strong silhouettes |

## Timing guides

- UI micro-interactions: about 100 to 300 ms; larger transitions 300 to 500 ms.
- Logo stings: 2 to 5 s total including hold.
- Lower thirds: animate in about 0.5 s, hold for reading time, animate out about 0.3 to 0.5 s.
- Reading time: about 3 words per second plus 1 s.

## Accessibility

- Avoid flashing more than 3 times per second (photosensitive seizure risk).
- For web and UI, respect reduced-motion preferences; provide non-animated alternatives.

## Expressions (After Effects) commonly used

- `wiggle(freq, amp)` for organic noise.
- `loopOut("cycle")` for repetition.
- `valueAtTime()` and linking via pick-whip for relationships.
- Document every expression used in a template so others can maintain it.

## Sources

- Frank Thomas and Ollie Johnston, *The Illusion of Life: Disney Animation* (1981).
- W3C, *Understanding SC 2.3.1: Three Flashes or Below Threshold*. https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold
- W3C, *Understanding SC 2.3.3: Animation from Interactions*. https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions
- Adobe After Effects User Guide (expressions). https://helpx.adobe.com/after-effects/user-guide.html
