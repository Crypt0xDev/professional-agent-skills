---
name: generative-ai-production
description: "Responsible generative AI production with Adobe Firefly and generative features in Photoshop, Illustrator, Express and other tools: text to image, generative fill, expand and remove, style and structure reference, text to vector, generative video and audio where available, prompt craft, art direction of generated content, compositing, credit consumption, content credentials, licensing and disclosure. Use when generating or extending images, vectors or media with AI, or when AI output must reach professional quality."
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: discipline
---

# Generative AI Production

## Purpose

Use generative AI as a directed production tool: clear intent, controlled references, professional integration, honest disclosure and respect for rights and credits.

## Activation

- Generating images, vectors, backgrounds, textures or variations.
- Generative fill, expand, remove in photos.
- Concept exploration and moodboards.
- Any request mentioning Firefly, generative fill, AI image or AI video.

## Scope and exclusions

- In scope: prompt and reference strategy, selection, integration, credit awareness, provenance and disclosure.
- Out of scope: deceptive depictions of real people, impersonation, imitation of a living artist's distinctive style on request to pass as theirs, documentary or news manipulation, content that violates the provider's usage policies or third-party rights. None of these is acceptable.

## Required inputs and defaults

| Input | Default |
|---|---|
| Purpose and destination | Ask |
| Art direction (style, light, composition, palette) | From the brief; ask if missing |
| References the user owns or has rights to | Optional; preferred for consistency |
| Number of variations and credit budget | Ask before large batches |
| Disclosure requirement | Follow client and platform rules; keep content credentials |

## Professional principles

- **Direct, don't gamble**: define subject, composition, lighting, lens, style and mood before generating.
- **Reference control**: use style and structure references or composition references to keep consistency across a series.
- **Selection is a craft**: generate a small set, select, refine; do not flood.
- **Integration**: generated elements are composited with matched light, perspective, grain and color like any other element.
- **Check details**: hands, text, logos, anatomy, physics, reflections, product accuracy.
- **Rights and provenance**: use only inputs the user has rights to; keep Content Credentials where the tool supports them; follow commercial use terms of the specific model and plan.
- **Credits are a budget**: confirm with the user before operations that consume significant generative credits.

## Decision framework

| Need | Approach |
|---|---|
| Extend canvas for a new aspect ratio | Generative expand; check seams and repeated patterns |
| Remove distractions in non-documentary images | Generative remove or fill; verify edges |
| Replace background | Subject selection plus generated background matched in light and perspective |
| Concept exploration | Text to image with references; label as concept |
| Product imagery | Real product photo as base; AI only for environment; never alter the product |
| Vector graphics | Text to vector as start; clean in Illustrator |
| Text in images | Add real typography afterwards; do not rely on generated text |

See [Adobe Firefly notes](references/adobe-firefly.md) and [prompt patterns](references/prompt-patterns.md).

## Workflow

1. Define intent and constraints (rights, disclosure, budget).
2. Prepare references and masks.
3. Write the prompt with the pattern from references.
4. Generate a small batch; evaluate against the brief.
5. Refine prompt, references or selection; iterate at most a few rounds before changing approach.
6. Integrate and retouch; replace generated text with real typography.
7. Verify details at 100 %.
8. Record provenance: tool, model where known, prompts, references, edits; keep Content Credentials.

## Tools and MCP integration

- Optional capabilities: image generation, generative fill/expand/remove, background replacement, text to vector, video generation where offered.
- Before batch generation report expected operations and ask for approval when credits are significant.
- Tool names and models vary by connector; inspect the connected tool list and never claim a generation succeeded without a returned asset.

## Technical requirements

- Check output resolution; upscale only with appropriate tools and verify artifacts.
- Keep generated layers separate and labeled in layered files.
- Store prompts and settings with the project.

## Example

**Request:** "Extend our own bottle photo (2160 × 2160 px) to a 3840 × 2160 web banner with the headline 'Summer, bottled'. Soft morning light from the left, pale stone surface. One batch of 3 variations is approved; the client requires AI disclosure."

**Approach:**
1. Keep the real photo as the base and mask the bottle, so AI touches only the environment.
2. Expand equally on both sides: (3840 − 2160) ÷ 2 = 840 px each.
3. Stay within the approved batch; ask before generating more.
4. Set the headline as real typography afterwards.

**Result:**

Prompt: "Empty pale stone surface continuing to both sides, background continuing exactly as in the original photo, soft morning light from the left, long soft shadows to the right, eye-level product photography, shallow depth of field, no objects, no text."

| Provenance log | Entry |
|:-|:-|
| Base | Client-owned bottle photo, product unaltered |
| Operation | Generative expand, 840 px left and right |
| Tool and model | Record at generation |
| Approved batch | 3 variations |
| Checks at 100 % | Seams, repeated texture, shadow direction, grain, label unchanged |
| Disclosure | "Background extended with generative AI"; keep Content Credentials |

Status: ready to generate; no asset exists yet.

## Common mistakes

| Mistake | Correction |
|---|---|
| Vague prompts | Structured prompt with subject, setting, light, lens, style |
| Accepting first output | Compare variations; refine |
| Distorted hands, text, logos | Fix manually or regenerate locally |
| Altering real products or people | Keep originals; AI only for allowed areas |
| No disclosure where required | Follow disclosure rules |

## Failure recovery

- Policy refusal: do not try to bypass it; adjust the concept within policy or use other methods.
- Inconsistent series: use the same references and seeds where supported, or composite from a consistent base.

## Quality assurance and acceptance criteria

- Output meets brief and direction, integrated without visible artifacts.
- Rights, policy and disclosure requirements satisfied.
- Provenance recorded; credits used as approved.

## Deliverables

Selected assets, layered files with labeled generated layers, prompt and provenance log.

## Related skills

`creative-automation-safety`.

## References

- [Adobe Firefly notes](references/adobe-firefly.md)
- [Prompt patterns](references/prompt-patterns.md)
