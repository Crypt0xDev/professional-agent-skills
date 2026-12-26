# MCP capability map

Skills refer to capabilities, not tool names. Before acting, read the connected tool list and map each needed capability to an actual tool. If no tool matches, the step is manual.

| Capability | Typical uses | Verification |
|---|---|---|
| Asset search and upload | Find or add files to cloud storage | Returned asset IDs and previews |
| Image inspection | Dimensions, color mode, profile | Read back properties |
| Image adjustments and presets | Tone, color, auto tone, straighten | Preview render, before/after |
| Selection and masking | Select subject or by prompt, invert | Preview of mask edges |
| Background removal | Cutouts | Preview at 100 % edges |
| Generative fill, expand, remove | Content generation in areas | Preview; credit use reported |
| Crop and resize | Formats and variants | Read dimensions of outputs |
| Vectorize | Raster to vector | Render vector; check path count |
| Layout render and data merge | Documents from templates and data | Page renders; record counts |
| Vector render and data merge | Graphics from templates and data | Renders |
| PDF operations | Combine, split, OCR, compress, redact, export, properties | Page count, text search, properties |
| Video operations | Resize, quick cut, render, metadata, frame render | Metadata, frame previews, playback |
| Audio enhancement | Speech enhancement | Listening, measured loudness |
| Fonts | Search, recommend, preview, activate | Preview renders; license notes |
| Design templates | Search and create from templates | Returned design links and previews |
| Desktop application control | Open documents, run operations, export | Read back document state; open outputs |
| Script execution in applications | Automation beyond provided tools | Requires approval; verify document state after |

## Observed connector example

On 2026-12-07 a connected Adobe cloud connector in the authoring environment exposed tools for image editing (for example background removal, auto tone, crop and resize, generative expand), PDF operations, video resizing and rendering, fonts and design templates. Tool names, parameters and availability vary by connector, account and date. Do not copy names into skills as requirements; discover them at runtime.

## Desktop application bridges

Community MCP bridges for desktop applications (for example for Photoshop) may use a local plugin or script bridge. Before use:

- Confirm the source, license and maintenance status.
- Do not install or run them without user approval.
- Never expose the bridge through public tunnels.
- Expect modal dialogs to block automation; stop and ask.

## Sources

- Model Context Protocol specification and documentation. https://modelcontextprotocol.io/
- Adobe Developer documentation (UXP, APIs, scripting). https://developer.adobe.com/
- Observation of a connected connector in the authoring environment on 2026-12-07 (see the section above); not a published specification.
