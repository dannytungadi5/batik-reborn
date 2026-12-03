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
    { f: 0.72, col: colors[1] },
    { f: 0.44, col: colors[2] },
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

    // Cloud lobe size: each head must be tall enough to reach into adjacent rows
    // when rows overlap. Set vertical pitch to ~0.75 of lobe height so rows interlock.
    const r = h * 0.42;         // lobe vertical radius (height)
    const rowPitch = r * 1.5;   // vertical spacing: ~0.75 × (r * 2) = 0.75 of lobe height
    const cloudWidth = r * 1.6 * 2; // full width of one cloud head

    // Three rows to ensure full tile coverage with overlapping clouds
    // Color layers: outer = colors[2] (mid), middle = colors[3] (deep),
    // inner = colors[1] (cream) — classic mega mendung graded indigo effect.
    const cloudColors = [colors[2], colors[3], colors[1]];
    const margin = r * 2.6; // margin covers full lobe extent for torus wrapping

    for (let row = 0; row < 3; row++) {
      // Baseline of cloud: each row sits slightly overlapping the previous
      const cy = row * rowPitch;
      // Alternate horizontal offset on odd rows for interlocked cloud placement
      const xOffset = row % 2 === 0 ? 0 : cloudWidth * 0.5;

      // Two cloud heads per row to tile horizontally
      for (let col = 0; col < 2; col++) {
        const cx = xOffset + col * cloudWidth;
        for (const el of cloudHead(cx, cy, r, cloudColors)) {
          els.push(el);
          torus(els, el, cx, cy, w, h, margin);
        }
      }
    }
    return els;
  },
};
