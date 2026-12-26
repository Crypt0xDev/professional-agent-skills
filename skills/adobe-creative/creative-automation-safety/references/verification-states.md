# Verification states

Use exactly these terms when reporting automated or manual work.

| State | Meaning | Evidence required |
|---|---|---|
| Planned | The step is defined but not executed | Plan text |
| Executed | A tool reported success | Tool result |
| Visually verified | Output inspected as an image, render or playback | Preview, render or file opened |
| Measured | A property was measured with a tool or meter | Value and method (for example 1080 × 1920 px; −14.1 LUFS) |
| Not verified | Executed but no evidence of the result | State why |
| Failed | Tool or step returned an error | Error message |
| Manual step required | Cannot or should not be automated | Instructions for the user |

## Reporting template

```
Step: Remove background from product photos (12 files)
State: Executed (12/12), visually verified (12/12 previews), measured (dimensions read back)
Issues: 2 files with soft edges on transparent packaging; manual refinement recommended
Outputs: 05_delivery/web/product_*_bgremoved_v1.png
```

## Rules

- Never upgrade a state without evidence.
- Report partial coverage explicitly (for example "sampled 10 of 200 records").
- Quality scores from `creative-critique-qa` require visual verification or measurement; otherwise mark "not scored".

## Sources

- Derived from this plugin's skills; no external sources.
