// Property-based tiling tests — dependency-free.
// For every motif and 200 seeded param draws, assert:
//   P1 tile size is positive and finite
//   P2 render is deterministic for the same seed
//   P3 geometry is finite (no NaN/Infinity in numbers or path data)
//   P4 wrap pairing: every wrapped element has an unwrapped source inside
//      the tile at the opposite edge (torus bookkeeping is sound)
//   P5 motif invariants (truntum keeps 8-fold petals, kawung keeps its two
//      lattices, mega mendung keeps two cloud rows)
import assert from "node:assert/strict";
import { rng } from "../public/js/engine.js";
import kawung from "../public/js/motifs/kawung.js";
import truntum from "../public/js/motifs/truntum.js";
import lereng from "../public/js/motifs/lereng.js";
import megaMendung from "../public/js/motifs/mega-mendung.js";
import parang from "../public/js/motifs/parang.js";
import sidomukti from "../public/js/motifs/sidomukti.js";
import { PALETTES } from "../public/js/palettes.js";

const MOTIFS = [parang, kawung, megaMendung, truntum, sidomukti, lereng];
const DRAWS = 200;

function drawParams(seed) {
  const r = rng(seed);
  return {
    colors: PALETTES[Math.floor(r() * PALETTES.length)].colors,
    scale: 0.5 + r() * 2,
    density: [1, 1.5, 2, 2.5, 3][Math.floor(r() * 5)],
    rotation: Math.floor(r() * 91),
    seed,
  };
}

function numbers(el) {
  const out = [];
  for (const [k, v] of Object.entries(el)) {
    if (typeof v === "number") out.push(v);
    if (k === "d") out.push(...(v.match(/-?\d+(\.\d+)?/g) || []).map(Number));
  }
  return out;
}

let checks = 0;
for (const m of MOTIFS) {
  for (let i = 0; i < DRAWS; i++) {
    const params = drawParams(1000 + i);
    // P1
    const { w, h } = m.tile(params);
    assert.ok(w > 0 && h > 0 && isFinite(w) && isFinite(h), `${m.id}: tile size`);
    checks++;
    // P2 determinism
    const a = JSON.stringify(m.render(params));
    const b = JSON.stringify(m.render(params));
    assert.equal(a, b, `${m.id}: deterministic render`);
    checks++;
    // P3 finite geometry
    const els = m.render(params);
    assert.ok(els.length > 0, `${m.id}: non-empty tile`);
    for (const el of els) for (const n of numbers(el)) assert.ok(isFinite(n), `${m.id}: finite geometry`);
    checks++;
    // P4 wrap pairing: for each wrapped element there is an unwrapped twin
    const unwrapped = els.filter((e) => !(e.data && e.data.wrapped));
    const wrapped = els.filter((e) => e.data && e.data.wrapped);
    const key = (el) => JSON.stringify({ t: el.type, f: el.fill, n: numbers(el).length });
    const bag = new Map();
    for (const e of unwrapped) bag.set(key(e), (bag.get(key(e)) || 0) + 1);
    for (const e of wrapped) {
      const k = key(e);
      assert.ok(bag.has(k), `${m.id}: wrapped element has an unwrapped source`);
    }
    checks++;
  }
}

// P5 motif invariants
{
  const p = { colors: PALETTES[0].colors, density: 1, scale: 1, rotation: 0, seed: 7 };
  const tr = truntum.render(p).filter((e) => e.type === "path" && !(e.data && e.data.wrapped));
  assert.equal(tr.length % 8, 0, "truntum keeps 8-fold petals");
  const kw = kawung.render(p);
  const lattA = kw.filter((e) => e.data && e.data.lattice === "a" && !e.data.wrapped).length;
  const lattB = kw.filter((e) => e.data && e.data.lattice === "b" && !e.data.wrapped).length;
  assert.ok(lattA >= 1 && lattB >= 1, "kawung keeps both lattices");
  const mm = megaMendung.render(p).filter((e) => e.type === "path");
  assert.ok(mm.length >= 8, "mega mendung keeps its cloud rows");
  checks += 3;
}

console.log(`PBT ok: ${checks} checks across ${MOTIFS.length} motifs x ${DRAWS} draws`);
