---
name: typography
description: Professional typographic decisions for brand, editorial, advertising, presentation, UI and motion work. Covers typeface selection and pairing, type scales, hierarchy, kerning, tracking, leading, line length, readability, multilingual support, font licensing and typographic systems. Use when choosing fonts, setting text, building a type system, or when text looks amateur, hard to read or inconsistent.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: core
---

# Typography

## Purpose

Make text readable, hierarchical and expressive of the brand, and keep it consistent through a documented type system.

## Activation

- Selecting or pairing typefaces.
- Defining a type scale or style system (paragraph, character, text styles, tokens).
- Setting headlines, logotypes, long text, UI text or motion titles.
- Diagnosing poor readability or amateur-looking text.

## Scope and exclusions

- In scope: selection, pairing, scale, spacing, hierarchy, readability, licensing, multilingual coverage.
- Out of scope: custom lettering and logotype drawing.

## Required inputs and defaults

| Input                       | Default                                                 |
| --------------------------- | ------------------------------------------------------- |
| Existing brand fonts        | Use them; check license for the medium                  |
| Languages and scripts       | The content language; ask if multilingual               |
| Medium and reading distance | From the router plan                                    |
| Text volume                 | Short (display) vs long (reading) determines priorities |

## Professional principles

- **Readability first, personality second**: for text, readability leads; personality can lead for display.
- **Pairing by contrast with a shared logic**: pair families that differ clearly (serif with sans, or different widths) but share proportion, era or construction. Avoid two similar sans faces.
- **Fewer styles**: one or two families, a limited set of weights. Hierarchy comes from size, weight and space.
- **Type scale**: use a ratio (1.2 to 1.333 for UI and documents; 1.414 to 1.618 for expressive editorial and posters).
- **Line length**: 45 to 75 characters for body text (about 66 ideal); shorter for mobile.
- **Leading**: about 1.3 to 1.5 × size for body text; tighter (1.0 to 1.2) for large headlines; increase with line length.
- **Tracking**: tighten large display slightly; add tracking to all-caps and small caps; never track lowercase body text loosely.
- **Kerning**: optical or metric per typeface; manually kern display text, especially pairs like AV, To, LT, Ty.
- **Typographic details**: correct quotes and apostrophes, en dash for ranges, em dash per house style, non-breaking spaces where the language requires, proper fractions and figures (lining vs old-style, tabular for tables).

## Decision framework

| Context                       | Priorities                                         | Typical choice                                                            |
| ----------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------- |
| Long reading (books, reports) | Comfort, even color, good italics                  | Text serif or humanist sans, 9–12 pt print                                |
| UI                            | Legibility at small sizes, clear numerals, hinting | Sans with large x-height and open apertures, 14–16 px minimum body on web |
| Poster / billboard            | Impact at distance, silhouette                     | Display or bold sans/serif, few words                                     |
| Data and tables               | Tabular figures, clarity                           | Sans with tabular lining figures                                          |
| Luxury                        | Restraint, contrast, space                         | High-contrast serif, spaced caps                                          |
| Technical                     | Precision                                          | Grotesque plus monospace for code or data                                 |
| Motion titles                 | Legibility while moving, on-screen duration        | Medium to bold weights; avoid hairline serifs at small sizes              |

Font licensing check before use: desktop license, web embedding, app embedding, broadcast/video, logo use, server/automation. Adobe Fonts licensing has its own terms; verify for the intended use.

## Workflow

1. Define reading context, volume and languages.
2. Shortlist 2 or 3 families that fit direction and cover required scripts and glyphs.
3. Test with real content, including worst cases (long words, numbers, diacritics).
4. Choose the scale ratio and base size; define styles (H1–H4, body, caption, label, quote).
5. Set leading, tracking, paragraph spacing and line length per style.
6. Kern display text; check rags and hyphenation.
7. Document as styles in the application or tokens for UI.

## Tools and MCP integration

- Optional capabilities: listing available fonts by PostScript name, creating text layers with explicit font and size, editing paragraph and character styles.
- Never substitute a missing font silently; report the missing font and propose a licensed alternative.

## Technical requirements

- Record fonts by family, style and PostScript name; record the license scope.
- Ensure glyph coverage for every language in the content.

## Example

**Request:** "Define the type system for our online help center. English and Spanish, long articles with some data tables, read on laptop and phone. We have no brand fonts and need free web licensing."

**Approach:**
1. Long reading leads, so body comfort comes before personality.
2. Pair a serif for headings with a sans for text from related families: Source Serif 4 and Source Sans 3, both under the SIL Open Font License, which permits web embedding.
3. Use a 16 px base and a 1.25 ratio, which suits UI and documents.
4. Test with real copy in both languages, including ñ, ¿, ¡, accents and the longest headings.

**Result:**

| Style | Family, weight | Size / line height |
|---|---|---|
| H1 | Serif 600 | 39 / 45 px |
| H2 | Serif 600 | 31 / 37 px |
| H3 | Serif 600 | 25 / 32 px |
| H4 | Sans 600 | 20 / 28 px |
| Body | Sans 400 | 16 / 24 px |
| Caption | Sans 400 | 13 / 18 px |

- Measure: about 66 characters, never above 75; shorter on phones.
- Tables: tabular lining figures.
- Tracking: H1 −1%, body 0, all-caps labels +5%.
- Load real italics; no synthesized styles.
- To record: PostScript names from the final font files.

## Common mistakes

| Mistake                           | Correction                           |
| --------------------------------- | ------------------------------------ |
| Too many fonts and weights        | Two families, limited weights        |
| Body text too long a line         | Narrow the measure or increase size  |
| Tracked-out lowercase             | Track only caps and small caps       |
| Fake bold or italic               | Use real styles from the family      |
| Straight quotes and double spaces | Typographic quotes and single spaces |

## Failure recovery

- Text feels weak: adjust size contrast between levels first, then weight, then spacing; change the typeface last.
- Text is hard to read: check measure, leading and contrast before changing size or typeface.

## Quality assurance and acceptance criteria

- Hierarchy readable at a glance; body text within measure and leading guidance.
- No missing glyphs, fake styles or substituted fonts.
- Licenses cover every intended use.
- Styles documented and applied consistently.

## Deliverables

Type system sheet: families, licenses, scale, styles with values, usage rules, examples.

## References

- [Type scales and spacing](references/type-scales-and-spacing.md)
