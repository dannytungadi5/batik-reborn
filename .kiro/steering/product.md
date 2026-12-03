# Batik Reborn — Product Steering

## What it is

Batik Reborn is a client-side web application that generates procedural Javanese batik motif patterns. Users pick one of six classical motifs, adjust visual parameters, choose a traditional colorway, and get a live seamless SVG preview they can export as SVG or PNG. There is no backend: everything runs in the browser from plain ES modules.

The project is a Kiroween 2026 hackathon entry built with Kiro.

## The six motifs

| ID | Name | Character |
|----|------|-----------|
| `parang` | Parang | Interlocking S-blade rows at 45°; diagonal continuity is structurally required |
| `kawung` | Kawung | Intersecting-circle lattice (two interlocking sub-grids, `lattice: "a"` and `lattice: "b"`) |
| `mega-mendung` | Mega Mendung | Concentric cloud bands; graded blue is the hallmark colorway |
| `truntum` | Truntum | Small eight-petalled star-jasmine flowers scattered across a dark field; petal count must remain a multiple of 8 |
| `sidomukti` | Sidomukti | Diamond lattice holding flower forms; a wedding prosperity motif |
| `lereng` | Lereng | Parallel diagonal bands (slopes); the simplest geometric family |

Each motif is defined in `public/js/motifs/<id>.js` and must expose `{ id, name, defaultRotation?, tile(params), render(params) }`.

## Goals

- Let anyone explore Javanese batik aesthetics through real-time generation and accurate cultural context.
- Provide seamless SVG tiling suitable for digital use (wallpaper, textile print mockups, design assets).
- Surface the story behind each motif — origin, meaning, wearing etiquette — in a museum-quality encyclopedia card.
- Export high-quality raster (PNG) and vector (SVG) files at standard print/screen dimensions.
- Keep the experience fast, offline-capable, and dependency-free.

## Non-goals

- Replicating hand-drawn *batik tulis* or *batik cap* production. Generated patterns are algorithmic interpretations of traditional structures, not digital substitutes for artisan work.
- Collecting user data, running a backend, or requiring a build step.
- Covering motifs outside the six listed above (future work is out of scope for this entry).

## Cultural-respect rules

These rules apply to all content, copy, and code comments in the project.

1. **Accuracy before aesthetics.** Region, era, meaning, and etiquette fields in `encyclopedia.js` must be grounded in documented Javanese textile scholarship.
2. **Generated patterns are interpretations.** Any text describing the output must make clear that the tool produces algorithmic interpretations of traditional structures. Hand-drawn *batik tulis* by Javanese artisans is irreplaceable and of a fundamentally different character.
3. **Respect restricted forms.** Where a motif has a *larangan* (restricted) history — notably certain parang and lereng variants — the encyclopedia card must state it, even though the forms are no longer legally restricted. Never present such motifs as ordinary everyday wear when discussing their historical context.
4. **No invented lore.** Do not add meaning, origin stories, or etiquette that is not attested. Prefer documented sources; mark uncertainty with hedging language rather than invented confidence.
5. **Name things correctly.** Use accepted Javanese and Indonesian terminology. Spell motif names as established in the literature (e.g. *mega mendung*, not "cloud batik"; *parang*, not "sword pattern").
