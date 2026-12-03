# Devpost draft — Batik Reborn (Kiroween 2026, Resurrection)
# DRAFT for review only — DO NOT SUBMIT without explicit approval.

## Project name
Batik Reborn

## Tagline
A dying art, streaming again — traditional Javanese batik motifs, drawn procedurally in your browser.

## Inspiration
Batik tulis is slow, exact, and irreplaceable — and fewer hands learn it every
year. The motifs themselves are geometry with centuries of meaning: parang's
unbroken blades for perseverance, mega mendung's rain clouds for patience,
truntum's starfield for faithful love. We wanted to resurrect those motifs as
living code: not static images of batik, but the rules of batik, running live
for anyone.

## What it does
Batik Reborn draws six classic Javanese batik motifs — parang, kawung, mega
mendung, truntum, sidomukti and lereng — procedurally as SVG, seamlessly
tileable on every edge. You control scale, density and rotation; six
traditional colorways (sogan, indigo, lasem, pesisir) plus a seeded
randomizer; every motif comes with a museum-style encyclopedia card covering
origin, meaning and wearing etiquette. Export any composition as SVG, or as
PNG wallpaper sized for phone (1080×1920) or desktop (1920×1080). No backend,
no accounts, no build step — just wax, geometry and cloth.

## How we built it
Plain ES modules and SVG — no dependencies, no frameworks, no server. A small
engine gives every motif a torus-wrapped tiling model, seeded deterministic
randomness, and unique pattern ids; each motif is a pure function from
parameters to geometry. Kiro was our development environment: it authored the
steering docs (product, design, tech) and three feature specs from the actual
code, created agent hooks that re-run property-based tests on every motif
save, wired a local MCP server that exposes the motif catalog (list_motifs,
get_motif, validate_motif), and implemented design-review fixes in the motif
generators. The PBT suite runs 4,803 checks across 6 motifs × 200 seeded
draws: tile size, determinism, finite geometry and wrap pairing. Deployed as
a static site on Cloudflare Pages.

## Challenges
Making geometry read as culture. A parang blade that is one bezier too fat
reads as a comma; mega mendung's clouds collapse into fish scales when they
nest too deep. Both took visual review rounds: slimming blades to a 3:1
ratio with one straight cutting edge, enlarging clouds to two well-spaced
heads with at most two nested layers. Seamless wrapping needed a torus model
where every element crossing an edge carries a shifted twin — verified by
property-based tests, not by eye.

## Accomplishments we're proud of
Six motifs that tile perfectly and still read as themselves; an encyclopedia
written with genuine respect (generated patterns are interpretations —
hand-drawn batik tulis remains the irreplaceable art); and a Kiro workflow
where specs, hooks, MCP and tests are real artifacts in the repo, not a
retrospective story.

## What we learned
That cultural motifs are systems, not pictures — each has rules (parang's
diagonal must never be cut, kawung's four-fold lattice) that code can honor
or break. And that property-based testing suits generative art: assert the
invariants (tiling, determinism, structure) and let the aesthetics iterate.

## What's next
More motifs (ceplok, gurda, nitik), batik-cap (crackle) simulation, and a
"design your kain" flow that lays motifs onto garment templates.

## Built with
JavaScript, SVG, ES Modules, Kiro (specs, steering, agent hooks, MCP),
property-based testing, Cloudflare Pages.

## Links
- Live: https://batik-reborn.pages.dev
- Source (MIT): https://github.com/dannytungadi5/batik-reborn

## Category
Resurrection
