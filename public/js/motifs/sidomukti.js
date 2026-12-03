// Sidomukti — diagonal diamond lattice holding four-petal flowers, worn at
// weddings as a wish for a prosperous life. A respectful simplification of the
// full royal arrangement.
import { path, circle, torus } from "../engine.js";

function diamond(cx, cy, r, stroke, sw) {
  const d = `M${cx} ${cy - r}L${cx + r} ${cy}L${cx} ${cy + r}L${cx - r} ${cy}Z`;
  return path(d, "none", { stroke, strokeWidth: sw });
}

function petal4(cx, cy, r, fill) {
  const els = [];
  for (let k = 0; k < 4; k++) {
    const a = (k * Math.PI) / 2 + Math.PI / 4;
    const tx = cx + r * Math.cos(a), ty = cy + r * Math.sin(a);
    const bx1 = cx + r * 0.42 * Math.cos(a - 0.7), by1 = cy + r * 0.42 * Math.sin(a - 0.7);
    const bx2 = cx + r * 0.42 * Math.cos(a + 0.7), by2 = cy + r * 0.42 * Math.sin(a + 0.7);
    els.push(path(`M${cx} ${cy}Q${bx1.toFixed(2)} ${by1.toFixed(2)} ${tx.toFixed(2)} ${ty.toFixed(2)}Q${bx2.toFixed(2)} ${by2.toFixed(2)} ${cx} ${cy}Z`, fill));
  }
  return els;
}

export default {
  id: "sidomukti",
  name: "Sidomukti",
  tile({ density = 1 }) {
    const s = 150 / density;
    return { w: s, h: s };
  },
  render({ colors, density = 1 }) {
    const s = 150 / density;
    const [, cream, mid, deep, accent] = colors;
    const els = [];
    const R = s / 2;
    // diamond lattice lines
    for (const [x, y] of [[0, 0], [s, 0], [0, s], [s, s]]) {
      // corner flowers sit on lattice points (wrapped)
    }
    const dia = diamond(s / 2, s / 2, R, deep, s * 0.012);
    els.push(dia);
    // diagonal connecting lines (the lattice feel)
    const l1 = path(`M${s / 2} 0L${s} ${s / 2}L${s / 2} ${s}L0 ${s / 2}Z`, "none", { stroke: mid, strokeWidth: s * 0.006 });
    els.push(l1);
    // four-petal flower at tile center
    for (const el of petal4(s / 2, s / 2, s * 0.22, cream)) els.push(el);
    const heart = circle(s / 2, s / 2, s * 0.045, accent);
    els.push(heart);
    // corner ukel curls at the four tile corners (wrapped onto all corners)
    for (const [x, y] of [[0, 0]]) {
      const c = circle(x, y, s * 0.06, mid);
      els.push(c); torus(els, c, x, y, s, s, s * 0.07);
      const curl = path(`M${(x - s * 0.1).toFixed(2)} ${y}A${(s * 0.1).toFixed(2)} ${(s * 0.1).toFixed(2)} 0 1 1 ${(x + s * 0.1).toFixed(2)} ${y}`, "none", { stroke: accent, strokeWidth: s * 0.012 });
      els.push(curl); torus(els, curl, x, y, s, s, s * 0.12);
    }
    // isen dots along the diamond edges
    const dotCount = Math.max(2, Math.round(3 * density));
    for (let i = 0; i < dotCount; i++) {
      const t = (i + 0.5) / dotCount;
      for (const [x, y] of [
        [s / 2 + R * t, R * t],
        [s / 2 + R * t, s - R * t],
      ]) {
        const d = circle(x, y, s * 0.014, accent);
        els.push(d); torus(els, d, x, y, s, s, s * 0.02);
      }
    }
    return els;
  },
};
