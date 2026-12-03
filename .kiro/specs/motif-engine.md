# Motif Engine — Feature Specification

## Purpose

The motif engine enables real-time procedural generation of seamless batik patterns. Users select a classical Javanese motif, adjust visual parameters (scale, density, rotation), choose a traditional colorway, and immediately see a live seamless SVG preview suitable for export or use as a design asset.

## User stories

**US-1:** As a designer, I want to pick one of six classical batik motifs so I can explore traditional Javanese textile patterns.

**US-2:** As a user, I want to adjust the scale of the pattern so I can control how large the repeating tile appears.

**US-3:** As a user, I want to adjust the density of the pattern so I can control how tightly packed or detailed the motif elements are.

**US-4:** As a user, I want to rotate the pattern so I can change its orientation without affecting the underlying tile structure.

**US-5:** As a user, I want to choose from six traditional colorways or generate a random harmonised palette so the pattern matches my aesthetic needs.

**US-6:** As a user, I want the preview to update instantly when I change parameters so I can iterate quickly without waiting for server round-trips.

**US-7:** As a developer extending the system, I want the tiling to remain seamless under all parameter combinations so edge discontinuities never appear.

## Functional requirements

**FR-1:** The system SHALL support exactly six motifs: parang, kawung, mega mendung, truntum, sidomukti, lereng.

**FR-2:** Each motif SHALL be defined in a separate ES module under `public/js/motifs/<id>.js` exposing `{ id, name, defaultRotation?, tile(params), render(params) }`.

**FR-3:** The `tile(params)` method SHALL return an object `{ w, h }` specifying the tile dimensions in arbitrary units.

**FR-4:** The `render(params)` method SHALL return an array of engine primitives (path, circle, ellipse, rect objects) that fill one tile of size `(w, h)`.

**FR-5:** The engine SHALL accept five parameters:
- `colors`: array of 5 hex colour strings where `colors[0]` is the background
- `density`: numeric value in [1, 1.5, 2, 2.5, 3] controlling element count or tightness
- `scale`: positive number scaling the pattern tile size
- `rotation`: angle in degrees applied via CSS transform
- `seed`: integer for deterministic internal randomness

**FR-6:** The engine SHALL provide `torus(list, el, cx, cy, w, h, margin)` to duplicate elements across tile edges when `(cx, cy)` is within `margin` of a boundary, ensuring seamless wrapping.

**FR-7:** Wrapped elements SHALL be tagged with `{ data: { wrapped: true } }` and SHALL have coordinates shifted by `(±w, ±h)` as appropriate for the edge crossing.

**FR-8:** The engine SHALL provide `shiftPath(d, dx, dy)` to translate absolute SVG path commands by `(dx, dy)` while leaving relative commands unchanged.

**FR-9:** The engine SHALL provide `tileSVG(motif, params)` to render one tile as an SVG string.

**FR-10:** The engine SHALL provide `documentSVG(motif, params, W, H)` to generate a complete SVG document of size `W × H` using a `<pattern>` fill.

**FR-11:** Each `documentSVG` call SHALL generate a unique pattern `id` by incrementing a module-level counter to prevent ID collisions when multiple documents exist in the DOM.

**FR-12:** The engine SHALL provide `rng(seed)` returning a deterministic PRNG (mulberry32) so the same seed produces the same random sequence.

**FR-13:** The system SHALL provide six traditional palette presets: Sogan Solo, Sogan Yogya, Indigo Banyumas, Mega Mendung, Lasem Merah, Pesisir Hijau.

**FR-14:** Each palette SHALL contain exactly 5 hex colour strings: `[background, cream, mid, deep, accent]`.

**FR-15:** The system SHALL provide `randomPalette(seed)` that generates a harmonised random colorway matching the same 5-colour structure as traditional palettes.

**FR-16:** The UI SHALL display six motif selector buttons showing the motif name.

**FR-17:** The UI SHALL display palette selector buttons showing all five colour dots for each palette.

**FR-18:** The UI SHALL display three range sliders for scale (0.5–2.5), density (1–3, step 0.5), and rotation (0–90°).

**FR-19:** The UI SHALL display a "Randomize Palette" button that generates a new random colorway using the current timestamp as seed.

**FR-20:** The preview SHALL update in real-time (< 100ms) when any parameter changes.

## Acceptance criteria

**AC-1:** WHEN the user clicks a motif button, THEN the preview SHALL display that motif using the currently selected parameters.

**AC-2:** WHEN the user adjusts the scale slider, THEN the pattern tile size SHALL increase or decrease proportionally without breaking seamlessness.

**AC-3:** WHEN the user adjusts the density slider to a higher value, THEN the motif SHALL show tighter packing or more detail as defined by that motif's implementation.

**AC-4:** WHEN the user adjusts the rotation slider, THEN the pattern SHALL rotate by that angle without introducing edge discontinuities.

**AC-5:** WHEN the user clicks a palette button, THEN the preview SHALL immediately re-render using those five colours with `colors[0]` as the background.

**AC-6:** WHEN the user clicks "Randomize Palette", THEN a new random colorway SHALL be generated and applied, and clicking again SHALL produce a different colorway.

**AC-7:** WHEN the same parameters are applied twice, THEN the rendered SVG SHALL be byte-identical (deterministic rendering).

**AC-8:** WHEN any motif is rendered at any supported density, THEN all coordinates and path numbers SHALL be finite (no NaN or Infinity).

**AC-9:** WHEN any motif uses `torus()` to wrap an element, THEN there SHALL exist a corresponding unwrapped element inside the tile boundaries.

**AC-10:** WHEN multiple pattern documents are generated in the same session, THEN each `<pattern>` element SHALL have a unique `id` attribute.

**AC-11:** WHEN truntum is rendered, THEN the petal count SHALL be a multiple of 8.

**AC-12:** WHEN kawung is rendered, THEN elements SHALL be tagged with `lattice: "a"` and `lattice: "b"` data, and both lattices SHALL be non-empty.

**AC-13:** WHEN mega mendung is rendered, THEN there SHALL be at least 8 path elements (two cloud rows, minimum).
