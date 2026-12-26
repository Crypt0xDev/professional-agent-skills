# Adobe application catalog and lifecycle notes

Last reviewed: 2026-12-07. Product status changes. Before recommending a product for new long-term work, verify on adobe.com, helpx.adobe.com and developer.adobe.com. Licensing depends on the user's plan; never assume access.

| Application | Best for | Prefer another app when | Status notes | Skill |
|---|---|---|---|---|
| Photoshop | Pixel editing, retouch, compositing, mockups, generative fill and expand | Logo or icon work (vector) → Illustrator; multipage → InDesign | Active. UXP and ExtendScript scripting exist; check developer.adobe.com for current scripting support | — |
| Lightroom / Lightroom Classic | RAW development, culling, batch consistency, catalog management | Local retouch with many layers → Photoshop | Active. Classic is desktop/catalog based; Lightroom is cloud based | — |
| Camera Raw | RAW development inside Photoshop and Bridge, Smart Object raw filters | Large batch with catalog → Lightroom Classic | Active | — |
| Illustrator | Logos, icons, illustration, typography artwork, packaging dielines | Photographic work → Photoshop | Active | — |
| InDesign | Books, magazines, catalogs, reports, data merge, accessible PDF/EPUB | Single social graphic → Express or Photoshop | Active | — |
| Premiere Pro | Editing, captions, multicam, color correction, delivery | Heavy motion design → After Effects; audio repair → Audition | Active. Adobe is moving panels from CEP to UXP; ExtendScript remains but receives no new API work (verify current timeline) | — |
| After Effects | Motion graphics, animation, compositing, tracking, keying | Simple cuts → Premiere Pro | Active | — |
| Media Encoder | Queued encoding, watch folders, multi-format delivery | Single export from Premiere → Premiere export | Active | — |
| Audition | Dialogue repair, spectral editing, mixing, loudness | Simple level changes inside an edit → Premiere Essential Sound | Active | — |
| Acrobat | PDF review, preflight, accessibility, redaction, signing, PDF standards | Redesign of content → InDesign | Active | — |
| Firefly (app and web) | Generative images, fill, expand, generative video, boards | Precise vector or brand-locked work → Illustrator | Active. Generative credits apply; partner models may cost more (verify plan) | `generative-ai-production` |
| Express | Fast templated social graphics, brand-kit based content, resizing | Precise layout, print production → InDesign/Illustrator | Active | — |
| Bridge | Asset browsing, metadata, batch rename, collections | Catalog-based photo editing → Lightroom Classic | Active | — |
| Animate | Frame-based and vector 2D animation, HTML5 Canvas, legacy FLA | Motion graphics → After Effects | Maintenance mode since Feb 2026: security and bug fixes, no new features. Disclose this for new long-term pipelines | `motion-graphics-vfx` |
| Character Animator | Performance-driven 2D puppet animation | Keyframed character animation → After Effects or Animate | Listed in Creative Cloud 2026; roadmap not verified | `motion-graphics-vfx` |
| Fresco | Natural-media digital painting on tablet and pen devices | Vector precision → Illustrator | Available; pricing and roadmap not verified | — |
| XD | Legacy UI design files | New UI/UX work: use the user's current UI tool; Adobe is not adding XD features | Maintenance mode (no new features since 2023 per secondary sources) | — |
| Substance 3D Painter | Texturing 3D assets, smart materials, baking | Procedural material graphs → Designer | Active (Painter 12.x in 2026) | — |
| Substance 3D Designer | Procedural, tileable materials, node graphs | Painting unique texture detail → Painter | Active (Designer 16 in 2026) | — |
| Substance 3D Sampler | Materials from photos, scans, AI-assisted material creation | Fully procedural → Designer | Active (Sampler 6 in 2026) | — |
| Substance 3D Stager | Scene staging, lighting, product renders | Complex animation → dedicated 3D/DCC tool | Active | — |
| Substance 3D Modeler | Sculpting and modeling, including VR | Precision CAD → CAD tools | Release status not confirmed in review | — |

## Integration status

No application in this table is assumed to have MCP or connector support. Integration depends on what is installed and connected in the user's environment. Use `creative-automation-safety` to discover capabilities.

## Sources

- Adobe Creative Cloud, all apps. https://www.adobe.com/creativecloud/all-apps.html
- Adobe Help Center. https://helpx.adobe.com/
- Adobe Developer documentation. https://developer.adobe.com/
