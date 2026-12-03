// Kawung — intersecting aren-flower ellipses. One of the oldest Javanese motifs.
import { ellipse, circle, torus } from "../engine.js";

export default {
  id: "kawung",
  name: "Kawung",
  tile({ density = 1 }) {
    const s = 120 / density;
    return { w: s, h: s };
  },
  render({ colors, density = 1 }) {
    const s = 120 / density;
    const [, cream, mid, deep, accent] = colors;
    const rx = s * 0.43, ry = s * 0.335;
    const els = [];
    // lattice A: horizontal ellipses at grid points
    // lattice B: vertical ellipses at half-offset points -> four-petal flowers
    const pts = [
      { x: s / 2, y: s / 2, rot: 0, lattice: "a" },
      { x: 0, y: 0, rot: 90, lattice: "b" },
    ];
    for (const p of pts) {
      const el = {
        type: "ellipse", cx: p.x, cy: p.y, rx: p.rot ? ry : rx, ry: p.rot ? rx : ry,
        fill: cream, stroke: deep, strokeWidth: s * 0.012, data: { lattice: p.lattice },
      };
      els.push(el);
      torus(els, el, p.x, p.y, s, s, Math.max(rx, ry) * 1.01);
    }
    // flower heart + accent dots at offset lattice
    const heart = circle(0, 0, s * 0.055, accent, { data: { lattice: "b" } });
    els.push(heart);
    torus(els, heart, 0, 0, s, s, s * 0.06);
    // cecek (small dots) between petals
    const dot = circle(s / 2, s / 2, s * 0.028, mid, { data: { lattice: "a" } });
    els.push(dot);
    torus(els, dot, s / 2, s / 2, s, s, s * 0.03);
    return els;
  },
};
