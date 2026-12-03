// Mega Mendung — stylized cloud rows from Cirebon, Chinese-cloud influence.
// Signature: horizontal rows of nested concentric cloud-head arcs (rounded bumps
// on top, flat base), offset between rows to create the layered rain-cloud look.
import { path, torus } from "../engine.js";

// One cloud head: a proper rounded lobe (C-shaped arc spanning >180°) rendered
// as three nested concentric outlines. Each lobe is a tall rounded "bump" that
// nests into adjacent clouds when rows overlap.
function cloudHead(x, y, r, colors) {
  const els = [];
  // Three nested arc outlines, grading from outer (dark) to inner (light).
  const steps = [
    { f: 1.0,  col: colors[0] },
    { f: 0.58, col: colors[1] },
  ];
  for (const { f, col } of steps) {
    const rr = r * f;        // vertical radius (lobe height)
    const rw = rr * 1.6;     // horizontal radius (lobe width)
    // Build a proper rounded C-lobe: large-arc sweep spanning > 180°
    const x0 = x - rw, x1 = x + rw;
    const yTop = y - rr * 1.4; // the top of the cloud lobe extends well above baseline
    const d = [
      `M${x0.toFixed(2)} ${y.toFixed(2)}`,
      // Large arc sweep (sweep-flag=1, large-arc-flag=1) gives the rounded C-lobe
      `A${rw.toFixed(2)} ${(rr * 1.1).toFixed(2)} 0 1 1 ${x1.toFixed(2)} ${y.toFixed(2)}`,
      `Z`,
    ].join("");
    els.push(path(d, col, { stroke: "none" }));
  }
  return els;
}

export default {
  id: "mega-mendung",
  name: "Mega Mendung",
  tile({ density = 1 }) {
    // Taller, wider tile to give clouds breathing room
    const h = 180 / density;
    return { w: 240 / density, h };
  },
  render({ colors, density = 1 }) {
    const w = 240 / density, h = 180 / density;
    const els = [];

    // Two large, well-separated cloud heads per tile. Each head is ~2/3 of the
    // tile wide with clear sky between clouds, so every cloud reads as one
    // cloud. Max 2 nested layers (traditional grading: mid outer, light core).
    const rw = w * 0.33;      // horizontal radius of one cloud head
    const r = rw / 1.5;       // vertical radius (keeps the 1.5 aspect)
    const cloudColors = [colors[2], colors[1]];
    const margin = rw * 1.4;

    const heads = [
      { cx: 0,       cy: h * 0.12 },
      { cx: w * 0.5, cy: h * 0.62 },
    ];
    for (const { cx, cy } of heads) {
      for (const el of cloudHead(cx, cy, r, cloudColors)) {
        els.push(el);
        torus(els, el, cx, cy, w, h, margin);
      }
    }
    return els;
  },
};
