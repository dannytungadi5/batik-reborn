# Batik Reborn — Technical Steering

## Architecture

Batik Reborn is a **zero-build, zero-dependency, client-side web application**. Everything runs in the browser from plain ES modules served as static files.

**No build step.** No transpilation, no bundlers, no package.json dependencies. The only npm-installed tooling is for local development (tests, the MCP server). The `public/` directory is production-ready as-is.

**No backend.** Export happens client-side: SVG generation is string concatenation; PNG export uses `<canvas>` and `canvas.toBlob()`.

## Module structure

```
public/
  js/
    engine.js        — tiling engine, PRNG, SVG primitives
    palettes.js      — 6 traditional + randomPalette()
    encyclopedia.js  — motif lore (region, era, meaning, etiquette)
    app.js           — UI controller, event wiring, export logic
    motifs/
      parang.js
      kawung.js
      mega-mendung.js
      truntum.js
      sidomukti.js
      lereng.js
  css/style.css      — Atelier Kain design tokens and layout
  index.html         — single-page shell
```

All JS uses ES module `import`/`export`. No global namespace pollution. The browser's native module loader resolves everything.

## Tiling engine (`engine.js`)

**Primitives:** `path(d, fill, opts)`, `circle(cx, cy, r, fill, opts)`, `ellipse(...)`, `rect(...)` return plain objects `{ type, ...coords, fill, ...opts }`.

**Torus wrapping:** `torus(list, el, cx, cy, w, h, margin)` duplicates `el` across tile edges when `(cx, cy)` is within `margin` of a tile boundary. Wrapped copies get `{ data: { wrapped: true } }` and shifted coordinates. This keeps patterns seamless. The margin must cover the element's radius or path extent around `(cx, cy)`.

**Path shifting:** `shiftPath(d, dx, dy)` tokenises SVG path data and translates absolute commands. Relative commands pass through unchanged. This powers torus wrapping for path elements.

**SVG generation:**
- `tileSVG(motif, params)` renders one tile as a string of SVG elements.
- `documentSVG(motif, params, W, H)` wraps the tile in a `<pattern>` and fills a full `W × H` document. Each call increments `docCounter` to ensure pattern `id` uniqueness (required when multiple documents exist in the same DOM, e.g. during PBT or export).

**Deterministic PRNG:** `rng(seed)` returns a mulberry32 generator. Same seed → same sequence. Used by `randomPalette(seed)` and the property-based test suite.

## Motif contract

Each motif module exports:

```js
export default {
  id: "motif-id",             // matches file name and LORE key
  name: "Display Name",
  defaultRotation: 45,        // optional; engine applies via patternTransform
  tile(params) {              // returns { w, h } in arbitrary units
    return { w: ..., h: ... };
  },
  render(params) {            // returns array of engine primitives
    const { colors, density, scale, rotation, seed } = params;
    // colors[0] is background; rest are motif tones
    // density ∈ [1, 3] scales element count or tightness
    // scale/rotation applied by engine, not motif
    return [ ... ];
  },
};
```

**Params schema:**
- `colors`: array of 5 hex strings, `[bg, cream, mid, deep, accent]`
- `density`: number ∈ [1, 1.5, 2, 2.5, 3]; higher = tighter packing or more detail
- `scale`: number > 0 (applied by engine to pattern tile size, not by motif)
- `rotation`: degrees (applied by engine via `patternTransform`)
- `seed`: integer (motif may use for internal randomness via `rng(seed)`)

**Coordinate space:** Motifs render into a tile of size `(w, h)` returned by `tile(params)`. Origin `(0, 0)` is top-left. Elements that cross tile edges must be wrapped via `torus()` to keep the pattern seamless.

## Palettes

Six traditional colorways in `PALETTES` array; `randomPalette(seed)` generates a harmonised random palette matching the same structure (deep background + cream + three related tones at hue-shifted HSL). The random generator ensures visual consistency with the named palettes.

## Export

**SVG:** Call `documentSVG(motif, params, W, H)`, get a string, trigger a blob download with `type: "image/svg+xml"`.

**PNG:** Render `documentSVG` into a detached `<img>`, draw to `<canvas>`, call `canvas.toBlob("image/png")`, trigger download. Standard dimensions: 1080×1920 (portrait wallpaper), 1920×1080 (landscape wallpaper).

## Tests (`tests/run.mjs`)

Property-based test suite (200 draws per motif, seeded PRNG for params). Checks:

1. **P1:** Tile size is positive and finite.
2. **P2:** Render is deterministic (same params → same output).
3. **P3:** Geometry is finite (no NaN/Infinity in coords or path data).
4. **P4:** Wrap pairing: every `{ data: { wrapped: true } }` element has an unwrapped source at the opposite edge (torus bookkeeping is sound).
5. **P5:** Motif invariants (truntum petal count % 8 === 0, kawung has both lattices, mega mendung has ≥ 8 cloud paths).

Run: `node tests/run.mjs` (requires Node ≥ 18 for native ES module support).

## MCP server (`mcp/batik-motifs.js`)

Stdio MCP server exposing three tools:
- `list_motifs` — summary of all six motifs with region/era
- `get_motif(name)` — full LORE record for one motif
- `validate_motif(name, density)` — render one tile and check geometry/wrap/lore completeness (pass `name: "all"` to validate every motif)

Wired via `.kiro/settings/mcp.json`. Used by Kiro during development and by the PBT suite's validation checks.

## Constraints

- **No dependencies** (npm or CDN) in `public/`. Google Fonts links are acceptable.
- **No build step.** If a change requires transpilation or bundling, the architecture is wrong.
- **Pattern defs must have unique ids** when multiple documents exist in the DOM. `documentSVG` increments `docCounter` to handle this.
- **Node ≥ 18** for test/MCP execution (native ES modules, `node:assert/strict`).
