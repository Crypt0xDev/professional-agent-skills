---
name: creative-project-router
description: Entry point for any creative request. Classifies intent, project type, disciplines, deliverables and complexity, then selects the minimum set of skills, the right applications and the available tool capabilities, in the right order. Use at the start of design, branding, photo, video, motion, illustration, UI/UX, audio, 3D, print or generative AI work, or when it is unclear which skill or Adobe app applies.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: core
---

# Creative Project Router

## Purpose

Turn a creative request into a production plan: which disciplines are involved, which skills to load (and in which order), which applications fit, which tool capabilities exist in this environment, and where the quality gates sit. The router decides; the specialist skills, where they exist, guide the work.

## Activation

- A new creative request arrives and no plan exists yet.
- A request spans more than one discipline or application.
- The user names an outcome ("a premium identity", "a 30-second ad") rather than a tool.
- A running project changes scope (new deliverable, new platform).

## Scope and exclusions

- In scope: intent classification, skill selection, application selection, sequencing, handoff points, QA placement.
- Out of scope: the creative and technical work itself. Load the specialist skill when one exists instead of improvising its content here.

## Required inputs and defaults

| Input | Default |
|---|---|
| Deliverables (what files, how many) | If obvious, derive them from the request and list them back for confirmation; otherwise ask |
| Destination (print, screen, video, social, web, app) | Ask when it changes specs, always for production-bound or print-sensitive work; otherwise screen only for exploratory concepts and mockups, stated as an assumption |
| Brand assets and constraints | Ask when a brand exists: logo, colors, fonts; never invent a client's brand values |
| Deadline or budget | Ask when it changes scope; not asked for small tasks |
| Language of the content | Ask when copy is involved; otherwise the user's language |
| Available applications and connectors | Discover from the environment when execution is requested (see `creative-automation-safety`) |

Ask only questions whose answers change the result. Use reasonable defaults for reversible decisions and state them.

## Professional principles

- **Outcome, discipline, application**: route in that order. Never start from "which button".
- **Minimum skill set**: load only the skills needed. Every extra skill costs context and can add conflicting guidance.
- **One owner per decision**: the discipline decides the _what_ and the application decides the _how_.
- **Master files first**: define the master file of every deliverable before production; derivatives come from masters.
- **QA where errors are cheapest**: after concept, after first execution and before delivery.

## Decision framework

### Step 1: classify the request

Name the primary discipline and any secondary ones: brand identity, campaign, presentation, photography, illustration, editorial and print, video, motion, audio, UI/UX or 3D. Load a skill only where one exists; the rest is done directly with normal professional practice.

| Signal in request | Skill |
|---|---|
| Animation, motion graphics, logo animation, titles, VFX, compositing in motion | `motion-graphics-vfx` |
| Generate, expand, fill, AI image or video, prompt | `generative-ai-production` |
| Type selection, pairing, typographic system, long text | `typography` |

### Step 2: settle the direction

If the brief is vague or several deliverables must feel like one system, agree on the concept, style, palette and layout principles with the user before production.

### Step 3: choose applications

| Work | Application |
|---|---|
| Pixel editing, compositing, retouch, mockups | Photoshop |
| RAW development, batch photo editing, catalogs | Lightroom Classic or Camera Raw |
| Vector logos, icons, illustration, packaging dielines | Illustrator |
| Multipage layout, long documents, data merge | InDesign |
| Video editing, captions, delivery encodes | Premiere Pro and Media Encoder |
| Motion graphics, animation, compositing | After Effects |
| Audio repair, mixing, podcast, loudness | Audition |
| PDF review, prepress check, accessibility, redaction | Acrobat |
| Texturing, materials, 3D staging and rendering | Substance 3D |

Check the lifecycle status in [the application catalog](references/adobe-application-catalog.md) before recommending one.

### Step 4: add cross-cutting skills

| Condition | Skill |
|---|---|
| Any deliverable that will be judged or shipped | `creative-critique-qa` |
| Output goes to print, broadcast, platform or client delivery | `color-management-and-delivery` |
| Any tool execution, script, batch operation or MCP use | `creative-automation-safety` |

When files move between applications, state for each handoff the file format, color profile, frame rate or resolution, and who owns the master.

### Step 5: sequence

Default order: direction → discipline → application → cross-app handoffs → QA → delivery. Skip stages that do not apply. Never choose an application before the discipline decision it implements is made.

## Workflow

1. Restate the goal in one sentence and list the deliverables.
2. Classify (Step 1). Mark the primary discipline and any secondary ones.
3. Settle the direction if it is open (Step 2).
4. Map each deliverable to a master file and an application (Step 3).
5. Discover tool capabilities in the environment; mark each step as tool-assisted or manual.
6. Add cross-cutting skills (Step 4) and QA gates.
7. Present the plan briefly: skills, apps, order, master files, open questions, defaults assumed.
8. Hand off to the first skill. Re-route if scope changes.

## Tools and MCP integration

- Required capabilities: none. The router works without any connector.
- Optional: a capability listing from connected MCP servers, used only to mark steps as executable.
- Never assume an application is installed, licensed or connected. Ask or discover.

## Technical requirements

- Each planned deliverable has: destination, format, dimensions or duration, color/audio spec, master file type.
- No circular routing: a specialist skill may recommend another skill, but the router remains the only place where the full plan is assembled.

## Example

**Request:** "Plan a 30-second launch film for our coffee subscription: 1920×1080 for our website and 1080×1920 for Instagram. The footage is shot, and the concept, script and brand guide are approved. It needs an animated logo and an English voiceover. We have Premiere Pro, After Effects and Audition, with no connectors."

**Approach:** The primary discipline is video, with motion and audio as secondary. The concept is approved, so Step 2 is skipped. Without connectors, every step is manual.

**Result:**

| Deliverable | Master | Application |
|---|---|---|
| Website film, 16:9, 30 s | Premiere Pro project | Premiere Pro |
| Instagram film, 9:16, 30 s | Reframed sequence, same project | Premiere Pro |
| Logo animation | After Effects project | After Effects |
| Voiceover and mix | Audition session | Audition |

**Skills in order of use:**
1. `motion-graphics-vfx`: logo animation
2. `creative-critique-qa`: gates at rough cut and before delivery
3. `color-management-and-delivery`: exports

**Done directly:** edit and grade in Premiere Pro, voice and mix in Audition, handoffs (logo animation with alpha at the edit's frame rate, 48 kHz WAV mix).

**Assumed:** SDR Rec. 709, H.264 MP4 delivery.

**Open questions:** Is the voiceover recorded? What are the footage frame rate and the loudness target? Are captions required?

## Common mistakes

| Mistake | Correction |
|---|---|
| Loading every related skill "just in case" | Load the primary discipline first; add others on demand |
| Picking the app before the concept | Run discipline and direction decisions first |
| Treating a multi-deliverable request as one file | One master per deliverable family, derivatives per format |
| Recommending a product in maintenance mode for new long-term work without saying so | Check the catalog and disclose status |

## Failure recovery

- Ambiguous request: propose the most likely interpretation, the plan for it, and one clarifying question.
- Required application unavailable: route to an equivalent app or a manual workflow and say what changes.
- Scope creep mid-project: re-run Steps 1 to 5 for the new deliverables only.

## Quality assurance and acceptance criteria

- Every deliverable is mapped to a discipline, an application (or manual method) and a master file.
- The plan contains at least one QA gate before delivery.
- Assumed defaults are listed.
- No skill is loaded without a stated reason.

## Deliverables

A short production plan: deliverables table, skills in order, applications, capability status (tool-assisted, manual, unknown), QA gates, open questions.

## Related skills

`typography`, `creative-critique-qa`, `motion-graphics-vfx`, `generative-ai-production`, `color-management-and-delivery`, `creative-automation-safety`.

## References

- [Adobe application catalog and lifecycle notes](references/adobe-application-catalog.md)
- [Routing examples](references/routing-examples.md)
