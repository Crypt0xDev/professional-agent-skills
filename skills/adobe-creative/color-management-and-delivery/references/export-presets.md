# Export presets (starting points)

Confirm with the destination's specification. These are defaults to adapt, not rules.

## Images

| Preset | Size | Space | Format | Notes |
|---|---|---|---|---|
| Web hero | 2560 px long edge (plus 1280 for 1×) | sRGB | WebP or JPEG q80–85 | Output sharpening for screen |
| Web content image | 1600 px long edge | sRGB | WebP/JPEG | Strip location metadata if privacy matters |
| Social feed portrait | 1080 × 1350 | sRGB | JPEG/PNG | Check platform safe areas |
| Social story | 1080 × 1920 | sRGB | JPEG/PNG/MP4 | Keep text away from top and bottom UI |
| Print image | Final size at 300 ppi | Printer CMYK or agreed RGB | TIFF/PSD | Rendering intent chosen deliberately |
| Archive | Full resolution, 16-bit | Wide gamut | TIFF/PSD/DNG | Keep layered master |

## Vector graphics

| Preset | Format | Notes |
|---|---|---|
| Web icon | SVG | Minimal decimals, viewBox set |
| Print logo | PDF or EPS (legacy) | CMYK or spot, outlined copy if required |
| Office use | PNG with transparency, high resolution | Several sizes |

## Documents

| Preset | Standard | Notes |
|---|---|---|
| Press | PDF/X-4 with output intent | Bleed and marks per printer |
| Legacy press | PDF/X-1a | Only on printer request |
| Digital distribution | Smallest size with acceptable quality, tagged | Accessibility verified |
| Archive | PDF/A | Fonts embedded, no external dependencies |

## Video

| Preset | Codec | Notes |
|---|---|---|
| Master | ProRes 422 HQ / DNxHR HQX | Source frame rate |
| Master with alpha | ProRes 4444 | Graphics |
| Web upload | H.264 High profile, high bitrate | Platform may re-encode |
| Social vertical | H.264 1080 × 1920 | Captions burned in if required |

## Audio

| Preset | Format | Notes |
|---|---|---|
| Video mix master | WAV 48 kHz 24-bit | Loudness per destination |
| Podcast | MP3/AAC per host | Loudness about −16 LUFS stereo common |

## Naming

`project_piece_version_destination_date.ext`, lowercase, no spaces, ISO date.

## Sources

- International Color Consortium (ICC), profiles and color management resources. https://www.color.org/
- ITU-R BT.709, parameter values for HDTV. https://www.itu.int/rec/R-REC-BT.709
- ISO 15930-7, PDF/X-4. https://www.iso.org/standard/55843.html
- Adobe Media Encoder User Guide. https://helpx.adobe.com/media-encoder/user-guide.html
