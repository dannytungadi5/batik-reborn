# Batik Reborn

A dying art, streaming again. Batik Reborn draws traditional Javanese batik
motifs procedurally in your browser - no servers, no accounts, no images.
Every pattern is pure geometry, generated live and tileable forever.

**Live:** https://batik-reborn.pages.dev
**Built for:** Kiroween 2026 (Resurrection) - built with Kiro.

## Motifs

Six classics, faithful to their traditional structure:

| Motif | Origin | Story |
| --- | --- | --- |
| Parang | Yogyakarta & Surakarta | Interlocking blades; unbroken struggle, never giving up. Once a *larangan* (forbidden) royal motif. |
| Kawung | Yogyakarta | Four-candlenut lattice; purity, justice, a heart kept in balance. |
| Mega Mendung | Cirebon | Layered rain clouds; patience and calm under pressure. |
| Truntum | Surakarta | Starfield of small blossoms; faithful, growing love. |
| Sidomukti | Surakarta | "To attain happiness"; worn at weddings. |
| Lereng | Yogyakarta | Diagonal mountain-slope rows; aspiration and upward striving. |

Each motif comes with a small encyclopedia card - origin, meaning, and how it
is worn - written to be accurate and respectful. Generated patterns are
respectful interpretations; hand-drawn *batik tulis*, waxed line by line,
remains the irreplaceable art.

## Features

- Procedural SVG rendering of all six motifs, tileable seamlessly on every edge
- Controls for scale, density, rotation and colorway
- Six traditional palettes (sogan, indigo, lasem, pesisir) plus a randomizer
- Export as SVG, or PNG at 1080x1920 (phone) and 1920x1080 (desktop)
- Motif encyclopedia
- No build step, no dependencies, no tracking. Plain ES modules.

## Run it

Any static file server works:

```bash
python3 -m http.server 8080 -d public
# open http://localhost:8080
```

## Tests

```bash
node tests/run.mjs
```

Property-based tiling tests: for every motif, 200 seeded parameter draws
assert positive tile size, deterministic render, finite geometry, and torus
wrap pairing (every wrapped element has an unwrapped source).

## Local MCP server

`mcp/batik-motifs.js` is a small stdio MCP server that exposes the motif
catalog to Kiro (`list_motifs`, `motif_info`, `validate_motif`). It is wired
in `.kiro/settings/mcp.json`.

## Built with Kiro

See `docs/kiro-usage.md` for how Kiro was used (specs, steering, hooks, MCP,
property-based tests), and the `.kiro/` directory for the specs, steering and
agent hooks themselves.

## License

MIT - see LICENSE.
