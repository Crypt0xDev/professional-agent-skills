# Calculation record

## Template

| # | Item | Content |
|---|---|---|
| 1 | Objective | What question the calculation answers and its acceptance criterion |
| 2 | Basis | Governing standard or method, edition, article; or "preliminary method" |
| 3 | Inputs | Value, unit, source for each input |
| 4 | Assumptions | Value, justification, owner; link to assumptions log |
| 5 | Units and conventions | Unit system, sign conventions, axes |
| 6 | Method | Formulas with symbol definitions |
| 7 | Calculation | Substitution and intermediate results with units |
| 8 | Result | Final value with justified precision |
| 9 | Independent check | Second method, reverse calculation or order-of-magnitude estimate |
| 10 | Limitations | Validity range, excluded effects, maturity level |
| 11 | Status | Draft, checked, reviewed; checker and reviewer names when applicable |

## Worked example (geometry only, Level A)

1. Objective: net floor area of a 5.00 m × 6.00 m greenhouse, outer dimensions, wall thickness assumed 0.10 m.
2. Basis: plane geometry.
3. Inputs: L = 6.00 m, W = 5.00 m (user brief).
4. Assumptions: t = 0.10 m wall or frame thickness (AS-001, to confirm).
5. Units: metres, square metres.
6. Method: A_gross = L × W; A_net = (L − 2t)(W − 2t).
7. Calculation: A_gross = 6.00 × 5.00 = 30.00 m²; A_net = 5.80 × 4.80 = 27.84 m².
8. Result: A_gross = 30.00 m²; A_net = 27.84 m².
9. Check: A_net = A_gross − perimeter band ≈ 30.00 − 2t(L + W) + 4t² = 30.00 − 2.20 + 0.04 = 27.84 m².
10. Limitations: geometry only; no structural or regulatory meaning.
11. Status: draft.

## Order-of-magnitude habits

- Volumes of earthworks compared against area × average depth.
- Pipe flows compared against velocity × area.
- Electrical loads compared against installed power per area for similar uses, labeled as indicative.

## Sources

- BIPM, The International System of Units (SI Brochure): https://www.bipm.org/en/publications/si-brochure
- Specification "Estudio Ingeniería", section 13 (maintainer's brief, 2026-12-07).
