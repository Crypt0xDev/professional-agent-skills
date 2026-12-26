---
name: motion-graphics-vfx
description: "Motion design and visual effects: animated logos, kinetic typography, explainer animation, title sequences, UI motion, character animation, compositing, keying, rotoscoping, motion tracking, camera tracking, stabilization, cleanup, particles, 2.5D and 3D integration, expressions and animation templates. Applies animation principles, timing, easing and motion hierarchy. Use for green screen, animated names and logos, titles, VFX shots and reusable motion templates."
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: discipline
---

# Motion Graphics and VFX

## Purpose

Give design time and movement that clarify the message, and integrate effects so that they look like part of the shot.

## Activation

- Logo animation, kinetic type, explainers, titles, lower thirds, UI motion.
- Keying, roto, tracking, stabilization, cleanup, set extension, compositing.
- Reusable templates (for example Motion Graphics templates for Premiere Pro).

## Scope and exclusions

- In scope: motion concept, animation craft, compositing, tracking, templates, render planning.
- Out of scope: full 3D modeling and lookdev, editorial.

## Required inputs and defaults

| Input | Default |
|---|---|
| Purpose, duration, destinations | Ask |
| Design frames or style frames | Create style frames before animating if none exist |
| Frame rate and resolution | Match the edit; otherwise 25 or 30 fps per region, 1920 × 1080 |
| Footage for VFX (with metadata, lens info) | Inspect; ask for clean plates when possible |
| Template requirement (editable fields) | Ask |

## Professional principles

- **Style frames first**: approve key frames visually before spending time on animation.
- **Animation principles**: timing, spacing, easing (slow in/out), anticipation, follow-through and overlapping action, arcs, squash and stretch where stylistically appropriate, staging, secondary action, exaggeration.
- **Motion hierarchy**: the most important element moves first or most; secondary elements support; avoid everything moving at once.
- **Ease with intent**: custom curves (graph editor) instead of linear or default ease. Fast-out/slow-in for UI; physics-like curves for objects.
- **Readability**: text holds on screen long enough to be read comfortably once (rule of thumb: about 3 words per second plus 1 second).
- **VFX realism**: match light, grain, defocus, motion blur, lens distortion and color of the plate. The best effect is the one nobody notices.
- **Non-destructive compositing**: precomps with clear names, adjustment layers, mattes kept editable.

## Decision framework

| Task | Technique |
|---|---|
| Green/blue screen | Keyer plus garbage matte, core matte, edge refinement, spill suppression, light wrap |
| Object isolation without screen | Roto with AI-assisted roto as start, refine edges; manual roto on hero frames |
| Attach graphics to a moving surface | Planar tracking (for flat surfaces) or point tracking |
| Insert 3D elements | Camera tracking (3D camera solve), check solve error, set ground plane |
| Shaky footage | Warp stabilization with minimal crop; disable if it causes jello |
| Remove objects | Content-aware fill for video, clean plates, paint on reference frames |
| Repeated editable graphics | Motion Graphics template with exposed properties and responsive design |
| Logic-driven animation | Expressions (wiggle, loopOut, linking), documented in the project |

See [animation principles](references/animation-principles.md).

## Workflow

1. Brief, script and storyboard or animatic with timing.
2. Style frames; approval.
3. Build assets in layers (Illustrator/Photoshop files with named layers).
4. Block key poses and timing; review.
5. Refine: easing, overlap, secondary motion, motion blur.
6. Composite: color match, grain, depth, integration.
7. Sound design sync with music and voice-over.
8. Render preview; review at full speed and frame by frame on critical moments.
9. Final render to mezzanine; versions as needed.

## Tools and MCP integration

- Primary application: After Effects. Premiere Pro for edit integration and template use; Illustrator and Photoshop for assets; Substance 3D and other 3D tools for 3D elements.
- Optional capabilities: composition creation, layer and keyframe operations, render queue, frame rendering for review, template animation in cloud design tools.
- Expressions or scripts generated for After Effects are shown to the user before execution and saved in the project documentation.

## Technical requirements

- Linear workflow or color-managed project when compositing photographic elements.
- Render masters to high-quality intermediate (alpha when needed: ProRes 4444).
- Motion blur on moving graphics for natural feel unless stylized.
- Safe areas for titles; platform UI overlays for social.

## Example

**Request:** "Animate an 8-second end card for our web ad, 1920 × 1080, 25 fps, music only, no template needed. Style frame approved. Headline: 'Book your repair in two minutes'. Then 'Download the app today' and the logo."

**Approach:**
1. Compute minimum reading time: words ÷ 3 + 1 s. Headline: 6 words = 3.0 s (75 frames). Call to action: 4 words = 2.33 s (59 frames, rounded up).
2. Move the headline first. Start the second line only once the headline can have been read; the logo supports last.
3. Use custom fast-out/slow-in curves and motion blur, then check at real speed.

**Result:** 200-frame timing plan

| Element | Animates in | Fully readable | Hold | Minimum |
|---|---|---|---|---|
| Headline | 0–12, slides up | 12–188 | 7.04 s | 3.0 s |
| Call to action | 87–97, slides up | 97–188 | 3.64 s | 2.33 s |
| Logo | 97–107, opacity only | 107–188 | 3.24 s | n/a |
| All, exit | 188–200 | n/a | n/a | n/a |

Next review: key poses and timing, before easing is refined.

## Common mistakes

| Mistake | Correction |
|---|---|
| Linear keyframes everywhere | Custom easing in the graph editor |
| Everything animates at once | Stagger by hierarchy |
| Hard keyed edges, green spill | Edge refinement, spill suppression, light wrap |
| Sliding tracked elements | Better track features, planar tracker, or manual correction |
| Unnamed layers and precomps | Name and color-code; document structure |

## Failure recovery

- Track fails: change feature region, use planar tracking, or track manually on keyframes.
- Key fails due to uneven screen: split into multiple keys with garbage mattes, or roto.
- Render errors: check missing footage, fonts, effects, disk space; render a test segment.

## Quality assurance and acceptance criteria

- Timing readable at real speed; text readable for its duration.
- No visible matte edges, slipping tracks or flicker.
- Color, grain and blur matched between elements and plate.
- Template fields work as intended at all lengths of text.

## Deliverables

Rendered masters and versions, project with collected files, templates with usage notes, style frames.

## Related skills

`typography`.

## References

- [Animation principles applied to motion design](references/animation-principles.md)
