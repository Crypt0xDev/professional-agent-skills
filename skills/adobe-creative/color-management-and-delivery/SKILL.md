---
name: color-management-and-delivery
description: "Cross-application color management and final delivery for print, screen, video, PDF and archive: working spaces, ICC profiles, assign vs convert, rendering intents, black point compensation, soft proofing, CMYK and spot workflows, Rec.709 and HDR, file formats, naming, versioning, packaging and delivery notes. Use before exporting any final piece, when colors do not match across media, or when preparing files for a printer, platform or client."
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: cross-application
---

# Color Management and Delivery

## Purpose

Make color predictable across applications and media and deliver auditable packages that a printer, platform or client can use without guessing.

## Activation

- Any final export.
- Color mismatch between screen, print and video.
- Briefs with technical specifications.
- Delivery packages to printers, platforms or clients.

## Scope and exclusions

- In scope: color settings, profiles, conversions, proofing, delivery formats, naming, packages.
- Out of scope: creative color choices; specific export steps in each application.

## Required inputs and defaults

| Input | Default |
|---|---|
| Destination per deliverable | Ask; one master, many derivatives |
| Printer or platform specification | Ask in writing; generic profiles only as provisional |
| Brand color values (Pantone, CMYK, RGB, HEX) | From brand guide; never sample from screenshots |
| Delivery recipient and format expectations | Ask |

## Professional principles

- **Destination first**: print, screen, video and archive have different specifications.
- **One master, many derivatives**: the master is never flattened or compressed; derivatives are exported from it.
- **Consistent color settings**: keep them the same across Adobe applications (synchronize through Creative Cloud color settings where available).
- **Convert once, at the end**: choose the rendering intent deliberately (perceptual for out-of-gamut photographic images, relative colorimetric with black point compensation for most graphics and images that fit the gamut).
- **Assign vs convert**: assign interprets numbers in a new profile (appearance changes); convert preserves appearance (numbers change).
- **Soft proof**: preview with the destination profile before export; hard proof for color-critical print.
- **Calibrated monitor**: make color decisions on one; note when it is not available.
- **Auditable delivery**: delivery notes record versions, profiles, fonts and dates so any derivative can be reproduced.

## Decision framework

| Destination | Space / profile | Resolution / format | Notes |
|---|---|---|---|
| Offset print | Printer CMYK profile (provisional FOGRA39 / ISO Coated v2 or GRACoL) | 300 ppi effective; PDF/X-4 | Bleed 3 mm, marks per printer |
| Digital print / large format | Printer's profile or RGB workflow on request | Per viewing distance | Confirm with print provider |
| Web and apps | sRGB (Display P3 only with tagged images and supported pipeline) | Exact pixel sizes, 1× and 2× | JPEG/WebP/AVIF; PNG/SVG for graphics |
| Video SDR | Rec.709, BT.1886 | Frame size and rate per destination | Verify player color tags |
| Video HDR | Rec.2100 PQ or HLG | Per platform | Requires HDR monitoring |
| Archive | PDF/A for documents; TIFF or layered master for images | Full resolution | Preserve metadata |
| Accessible distribution | PDF/UA target | Tagged PDF | Automatic check in Acrobat plus manual review of reading order, alt text and tags; report which parts were checked |

See [export presets](references/export-presets.md).

## Workflow

1. Inventory deliverables and destinations.
2. Specification per deliverable: profile, resolution, format, frame rate, loudness, standard.
3. Proof: soft proof, test print or reference device.
4. Export derivatives from the master with saved presets.
5. Verify each derivative: metadata (dimensions, profile, color mode, codec), visual check, loudness for audio, preflight for print.
6. Name files: `project_piece_version_destination_date` (for example `campaign_poster_v3_print_2026-12-07.pdf`).
7. Package: master, derivatives, fonts (as licensing allows), links, delivery note.

## Tools and MCP integration

- Optional capabilities: batch export, file property inspection, PDF properties and preflight, video metadata.
- Color settings and profile decisions are confirmed with the person responsible for the destination.
- Never report a derivative as compliant without checking its actual metadata.

## Technical requirements

- Embed profiles in exported images unless the destination requires otherwise.
- Use output intents in PDF/X exports.
- Keep brand colors as exact specified values per medium; document approximations.

## Example

**Request:** "Prepare delivery of our Marea poster, v3, on 2027-02-10. Print: A3 offset; the printer confirmed in writing ISO Coated v2, PDF/X-4, 3 mm bleed. Web: 1200×628 banner, 1× and 2×. The master is layered RGB; its full-bleed photo is 2700×3796 px."

**Approach:**
1. Keep the layered RGB master; export every derivative from it.
2. Check effective resolution at bleed size, 303×426 mm.
3. Soft proof with the printer's profile, then convert once, at export.

**Result:**

| File | Specification |
|:--|:--|
| `marea_poster_v3_print_2027-02-10.pdf` | PDF/X-4, ISO Coated v2 output intent, 3 mm bleed |
| `marea_banner_v3_web-1x_2027-02-10.jpg` | 1200×628 px, sRGB embedded |
| `marea_banner_v3_web-2x_2027-02-10.jpg` | 2400×1256 px, sRGB embedded |

**Finding:** the photo is about 226 ppi at bleed size (2700 ÷ 11.93 in), below the 300 ppi target, which needs about 3579×5032 px. Request a larger original, or get the printer's written acceptance and a hard proof.

**Status:** specified, not yet verified. Mark each file compliant only after checking its metadata, plus preflight for the PDF. Record profiles, fonts, versions and dates in the delivery note.

## Common mistakes

| Mistake | Correction |
|---|---|
| Dull print after vivid screen design | Soft proof and adjust in the master |
| Untagged images on the web | Convert to sRGB and embed or tag |
| Assigning a profile to "fix" color | Convert, or find the correct source profile |
| Delivering only flattened derivatives | Include the editable master when agreed |
| Missing fonts at the printer | Embed or package |

## Failure recovery

- Printer reports color issues: request their profile and proof, adjust master, re-export; do not edit numbers blindly.
- Platform gamma shift: check color tags and export settings; test on the platform.

## Quality assurance and acceptance criteria

- Every derivative has a declared and verified specification.
- Brand colors verified against exact values.
- Delivery package complete with note.
- Proofing performed for color-critical work.

## Deliverables

Master files, derivatives, delivery note (versions, profiles, fonts, dates, specs), proof records.

## Related skills

`creative-critique-qa`.

## References

- [Export presets (starting points)](references/export-presets.md)
