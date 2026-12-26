# Type scales and spacing

## Modular scales from a 16 px base

Each step multiplies the previous size by the ratio. Round to whole or half pixels (or points) for the final styles.

| Step | 1.125 (major second) | 1.2 (minor third) | 1.25 (major third) | 1.333 (perfect fourth) | 1.5 (perfect fifth) | 1.618 (golden) |
|---|---|---|---|---|---|---|
| −1 (caption) | 14.2 | 13.3 | 12.8 | 12 | 10.7 | 9.9 |
| 0 (body) | 16 | 16 | 16 | 16 | 16 | 16 |
| +1 | 18 | 19.2 | 20 | 21.3 | 24 | 25.9 |
| +2 | 20.3 | 23 | 25 | 28.4 | 36 | 41.9 |
| +3 | 22.8 | 27.6 | 31.3 | 37.9 | 54 | 67.8 |
| +4 | 25.6 | 33.2 | 39.1 | 50.5 | 81 | 109.7 |

Smaller ratios suit dense interfaces and documents. Larger ratios suit posters, editorial openers and landing pages. On small screens, use a smaller ratio than on large screens.

## Spacing defaults

| Property | Body text | Headlines | All caps and small caps |
|---|---|---|---|
| Leading (line height) | 1.3 to 1.5 × size | 1.0 to 1.2 × size | 1.2 to 1.4 × size |
| Tracking | 0 | −1 % to −3 % at large sizes | +5 % to +10 % |
| Measure | 45 to 75 characters | Short lines, broken by sense | Short |
| Paragraph spacing | One line, or a first-line indent (not both) | — | — |

Increase leading with longer lines, lower x-heights and reversed (light on dark) text.

## Typographic details checklist

- Quotes and apostrophes are typographic (curly), not straight.
- Primes for feet, inches, minutes and seconds are prime glyphs, not quotes.
- En dash for ranges (10–20); em dash or spaced en dash per the house style.
- Real multiplication sign (×) in dimensions, real minus sign (−) in numbers.
- Non-breaking spaces between a number and its unit, and where the language requires them. French needs a thin non-breaking space before `: ; ! ?`. Spanish opens questions and exclamations with inverted question and exclamation marks.
- Tabular lining figures in tables and changing numbers; proportional or old-style figures in running text where the typeface offers them.
- Real small caps and real italics from the family, never synthesized.
- Hyphenation and justification settings tuned per language; no more than two or three consecutive hyphenated lines.
- No widows (a short last line at the top of a column) or orphans in long documents.

## Font licensing checklist

| Use | License question |
|---|---|
| Desktop design | Is the desktop license valid for each user and machine? |
| Web | Is web embedding allowed, and is there a page-view limit? |
| Apps and games | Is app embedding licensed? |
| Video, broadcast, film | Is broadcast use covered? |
| Logo and trademark | Is use in a logo or trademark allowed? |
| PDF and e-books | Is embedding allowed (embedding bits)? |
| Server-side rendering and automation | Is server use licensed? |

## Sources

- Robert Bringhurst, *The Elements of Typographic Style* (Hartley & Marks), on measure, leading and typographic details.
- W3C, *Requirements for Japanese, Latin and other text layout* and language enablement notes. https://www.w3.org/International/
- Adobe Fonts licensing information. https://helpx.adobe.com/fonts/using/font-licensing.html
