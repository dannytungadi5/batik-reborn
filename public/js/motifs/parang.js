// Parang — interlocking diagonal blades ("kris" S-curves), once reserved for
// Javanese royalty. Rendered as two interlocking S-blade rows; the engine's
// 45-degree rotation gives the classic diagonal.
import { path, torus, rect } from "../engine.js";

// One S-blade: slim elongated scimitar with shallow belly and converging tip.
// Blade length L is ~3x the belly height H for a true parang scimitar silhouette.
function blade(x, y, L, H, fill, mirror) {
  const m = mirror ? -1 : 1;
  const d = [
    `M${x.toFixed(2)} ${y.toFixed(2)}`,
    // Long upper sweep toward the tip, widest point at ~25% of length (shallow belly)
    `C${(x + L * 0.15).toFixed(2)} ${(y - m * H * 0.4).toFixed(2)} ${(x + L * 0.28).toFixed(2)} ${(y - m * H * 0.65).toFixed(2)} ${(x + L * 0.65).toFixed(2)} ${(y - m * H * 0.85).toFixed(2)}`,
    // Converge to sharp point - both edges meet at the same coordinate
    `C${(x + L * 0.85).toFixed(2)} ${(y - m * H * 0.95).toFixed(2)} ${(x + L * 0.98).toFixed(2)} ${(y - m * H * 1.0).toFixed(2)} ${(x + L * 1.0).toFixed(2)} ${(y - m * H * 1.0).toFixed(2)}`,
    // Return sweep forms the modest belly (widest at ~20-25% of blade length)
    `C${(x + L * 0.98).toFixed(2)} ${(y - m * H * 0.98).toFixed(2)} ${(x + L * 0.75).toFixed(2)} ${(y - m * H * 0.72).toFixed(2)} ${(x + L * 0.25).toFixed(2)} ${(y + m * H * 0.28).toFixed(2)}`,
    // Close back to origin with slight hook at the base
    `C${(x + L * 0.12).toFixed(2)} ${(y + m * H * 0.42).toFixed(2)} ${(x + L * 0.04).toFixed(2)} ${(y + m * H * 0.25).toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)}`,
    "Z",
  ].join("");
  return path(d, fill);
}

export default {
  id: "parang",
  name: "Parang",
  defaultRotation: 45,
  tile({ density = 1 }) {
    const h = 150 / density;
    return { w: 190 / density, h };
  },
  render({ colors, density = 1 }) {
    const w = 190 / density, h = 150 / density;
    const [, cream, mid, deep, accent] = colors;
    const els = [];
    // L:H = 3:1 — slim elongated scimitar; belly at most ~0.25*L wide
    // L sized for 3.5-4.5 blades across tile width; H is 1/3 of L (shallow belly height)
    const L = w * 0.26;   // blade length (~0.26 of tile width → ~4 blades across)
    const H = L / 1.8;    // belly tall enough that adjacent rows interlock
    // Torus margin must cover the full blade extent: L forward + H perpendicular
    const margin = Math.max(L, H) * 1.1;

    // row 1: dense diagonal row of blades
    const b1 = blade(0, h * 0.33, L, H, cream, false);
    els.push(b1); torus(els, b1, 0, h * 0.33, w, h, margin);
    const b2 = blade(L, h * 0.33, L, H, cream, false);
    els.push(b2); torus(els, b2, L, h * 0.33, w, h, margin);
    const b3 = blade(L * 2, h * 0.33, L, H, cream, false);
    els.push(b3); torus(els, b3, L * 2, h * 0.33, w, h, margin);
    const b4 = blade(L * 3, h * 0.33, L, H, cream, false);
    els.push(b4); torus(els, b4, L * 3, h * 0.33, w, h, margin);
    // row 2: interlocking mirrored blades, offset by half a blade
    const b5 = blade(L * 0.5, h * 0.67, L, H, mid, true);
    els.push(b5); torus(els, b5, L * 0.5, h * 0.67, w, h, margin);
    const b6 = blade(L * 1.5, h * 0.67, L, H, mid, true);
    els.push(b6); torus(els, b6, L * 1.5, h * 0.67, w, h, margin);
    const b7 = blade(L * 2.5, h * 0.67, L, H, mid, true);
    els.push(b7); torus(els, b7, L * 2.5, h * 0.67, w, h, margin);
    const b8 = blade(L * 3.5, h * 0.67, L, H, mid, true);
    els.push(b8); torus(els, b8, L * 3.5, h * 0.67, w, h, margin);
    // mlinjon: small diagonal ticks in the inter-blade gaps (scaled to blade size)
    const ticks = Math.max(6, Math.round(10 * density));
    for (let i = 0; i < ticks; i++) {
      const x = ((i + 0.5) * w) / ticks;
      const t = path(
        `M${x.toFixed(2)} ${(h * 0.5).toFixed(2)}l${(L * 0.12).toFixed(2)} ${(-H * 0.3).toFixed(2)}`,
        "none", { stroke: accent, strokeWidth: H * 0.12 }
      );
      els.push(t); torus(els, t, x, h * 0.5, w, h, margin);
    }
    return els;
  },
};
