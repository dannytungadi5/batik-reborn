// Truntum — small eight-point star flowers (tantrum = "guiding star"),
// scattered on a diagonal grid. Created by a Surakarta queen for the king.
import { circle, path, torus } from "../engine.js";

function star(cx, cy, r, fill, stroke, sw) {
  // 8 almond petals radiating from center
  const parts = [];
  for (let k = 0; k < 8; k++) {
    const a = (k * Math.PI) / 4;
    const ca = Math.cos(a), sa = Math.sin(a);
    const px = (t) => cx + ca * t - sa * r * 0.34;
    const py = (t) => cy + sa * t + ca * r * 0.34;
    const qx = (t) => cx + ca * t + sa * r * 0.34;
    const qy = (t) => cy + sa * t - ca * r * 0.34;
    const tipx = cx + ca * r, tipy = cy + sa * r;
    parts.push(`M${cx.toFixed(2)} ${cy.toFixed(2)}Q${px(r * 0.55).toFixed(2)} ${py(r * 0.55).toFixed(2)} ${tipx.toFixed(2)} ${tipy.toFixed(2)}Q${qx(r * 0.55).toFixed(2)} ${qy(r * 0.55).toFixed(2)} ${cx.toFixed(2)} ${cy.toFixed(2)}Z`);
  }
  return parts.map((d) => path(d, fill, stroke ? { stroke, strokeWidth: sw } : {}));
}

export default {
  id: "truntum",
  name: "Truntum",
  tile({ density = 1 }) {
    const s = 96 / density;
    return { w: s, h: s };
  },
  render({ colors, density = 1 }) {
    const s = 96 / density;
    const [, cream, mid, , accent] = colors;
    const els = [];
    // diagonal grid: stars at (0,0) and (s/2, s/2)
    for (const [x, y] of [[0, 0], [s / 2, s / 2]]) {
      const r = s * 0.19;
      for (const el of star(x, y, r, cream, null, 0)) {
        els.push(el);
        torus(els, el, x, y, s, s, r * 1.05);
      }
      const core = circle(x, y, s * 0.05, accent);
      els.push(core);
      torus(els, core, x, y, s, s, s * 0.06);
      const ring = circle(x, y, s * 0.09, "none", { stroke: mid, strokeWidth: s * 0.008 });
      els.push(ring);
      torus(els, ring, x, y, s, s, s * 0.1);
    }
    return els;
  },
};
