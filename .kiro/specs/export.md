# Export — Feature Specification

## Purpose

Export enables users to download their generated batik patterns as vector (SVG) or raster (PNG) files for use in design projects, textile print mockups, digital wallpapers, or further creative work. All export happens client-side using browser APIs — no server round-trip, no data collection.

## User stories

**US-1:** As a designer, I want to export the current pattern as an SVG so I can edit it in vector graphics software or use it in scalable print production.

**US-2:** As a user, I want to export the pattern as a PNG wallpaper for my phone (1080×1920) so I can use the generated pattern as my lock screen.

**US-3:** As a user, I want to export the pattern as a PNG wallpaper for my desktop (1920×1080) so I can use the generated pattern as my background.

**US-4:** As a user, I want the exported file to have a descriptive filename including the motif name and colorway so I can distinguish it from other exports without opening it.

**US-5:** As a user, I want export to happen instantly without uploading my pattern to a server so my creative work stays private.

## Functional requirements

**FR-1:** The UI SHALL provide three export buttons:
- "Export SVG (Seamless Tile)"
- "Export PNG (1080×1920)"
- "Export PNG (1920×1080)"

**FR-2:** The "Export SVG" button SHALL trigger a download of an SVG document representing the current pattern at 2000×2000px.

**FR-3:** The exported SVG SHALL be a complete standalone document (XML declaration, `xmlns`, viewBox, embedded `<pattern>` def, fill rect) that renders correctly when opened directly in a browser or image viewer.

**FR-4:** The "Export PNG (1080×1920)" button SHALL trigger a download of a PNG image at exactly 1080 width × 1920 height pixels (portrait phone wallpaper).

**FR-5:** The "Export PNG (1920×1080)" button SHALL trigger a download of a PNG image at exactly 1920 width × 1080 height pixels (landscape desktop wallpaper).

**FR-6:** PNG export SHALL be implemented client-side: render the SVG into a detached `<img>` element, draw the image to a `<canvas>` of the target dimensions, then call `canvas.toBlob("image/png")` and trigger a Blob URL download.

**FR-7:** The export filename SHALL follow the pattern: `batik-<motif-id>-<palette-name-slug>.<ext>` where:
- `<motif-id>` is the motif's ID (e.g. "parang", "mega-mendung")
- `<palette-name-slug>` is the palette name lowercased and hyphenated (e.g. "sogan-solo", "random-a3f1")
- `<ext>` is "svg" or "png"

**FR-8:** For randomly generated palettes, the filename slug SHALL include the hex-encoded seed snippet (e.g. "random-a3f1" for the palette generated from seed `0xa3f1...`).

**FR-9:** All export operations SHALL complete without network requests (no server upload, no cloud rendering service).

**FR-10:** The system SHALL use `URL.createObjectURL()` and `URL.revokeObjectURL()` to trigger downloads, cleaning up Blob URLs after the download is initiated.

**FR-11:** Exported patterns SHALL respect all current parameters: selected motif, colorway, scale, density, rotation, and seed.

**FR-12:** The UI SHALL provide visual feedback (button disabled state or loading indicator) while PNG export canvas rendering is in progress.

## Acceptance criteria

**AC-1:** WHEN the user clicks "Export SVG", THEN a `.svg` file SHALL download within 500ms, and opening that file in a browser SHALL show the seamless pattern filling a 2000×2000 viewport.

**AC-2:** WHEN the user clicks "Export PNG (1080×1920)", THEN a `.png` file SHALL download within 2 seconds, and that file SHALL have pixel dimensions exactly 1080 width × 1920 height.

**AC-3:** WHEN the user clicks "Export PNG (1920×1080)", THEN a `.png` file SHALL download within 2 seconds, and that file SHALL have pixel dimensions exactly 1920 width × 1080 height.

**AC-4:** WHEN the user exports an SVG with parang selected and "Sogan Solo" palette, THEN the filename SHALL be `batik-parang-sogan-solo.svg`.

**AC-5:** WHEN the user exports a PNG with mega mendung selected and "Indigo Banyumas" palette, THEN the filename SHALL be `batik-mega-mendung-indigo-banyumas.png`.

**AC-6:** WHEN the user exports with a randomly generated palette, THEN the filename SHALL include "random-" followed by the first four hex digits of the seed (e.g. `batik-kawung-random-7b4a.png`).

**AC-7:** WHEN the user changes scale to 2.0 and exports, THEN the exported pattern SHALL show tiles twice as large as the default scale.

**AC-8:** WHEN the user changes density to 3 and exports, THEN the exported pattern SHALL show the high-density variant as rendered in the preview.

**AC-9:** WHEN the user changes rotation to 90° and exports, THEN the exported pattern SHALL be rotated 90 degrees relative to the default orientation.

**AC-10:** WHEN export completes, THEN no network requests SHALL have been made (verified via browser DevTools Network panel).

**AC-11:** WHEN multiple exports happen in rapid succession, THEN each SHALL produce a correct file and no Blob URLs SHALL leak (memory remains stable across repeated exports).

**AC-12:** WHEN PNG export is in progress, THEN the export button SHALL show a disabled or loading state until the blob is generated.
