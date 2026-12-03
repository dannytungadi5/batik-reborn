// Mega Mendung — stylized rain clouds from Cirebon, born of Chinese-cloud
// (xiangyun) influence along the north-coast trade routes.
// Signature unit: a curling cloud head — a scroll that winds inward like a
// breaking wave, drawn as graded concentric bands (dark outer, light inner),
// with short trailing rain bands beneath. Each cloud stands alone in open sky;
// clouds vary in size, curl direction and tilt, never a grid of domes.
import { path, circle, torus, rng } from "../engine.js";

// One spiral band of the cloud scroll: the region between two offset
// Archimedean spirals. r(theta) shrinks as the scroll winds inward, so the
// band tapers into the curl — the xiangyun look. All points are emitted
// through X(), which bakes the cloud's mirror/tilt/translate into place.
function spiralBand(R, a0, turns, core, b0, b1, col, X) {
  const thMax = turns * Math.PI * 2;
  const N = 84;
  const r = (th) => R * (1 - (1 - core / R) * (th / thMax));
  const bw = (th) => (r(th) - core) / 2; // two graded bands share the scroll
  let d = "";
  for (let i = 0; i <= N; i++) {
    const th = (i / N) * thMax;
    const rad = r(th) - b0 * bw(th);
    const [x, y] = X(rad * Math.cos(a0 + th), rad * Math.sin(a0 + th));
    d += (i === 0 ? `M${x.toFixed(2)} ${y.toFixed(2)}` : `L${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  for (let i = N; i >= 0; i--) {
    const th = (i / N) * thMax;
    const rad = Math.max(r(th) - b1 * bw(th), core * 0.4);
    const [x, y] = X(rad * Math.cos(a0 + th), rad * Math.sin(a0 + th));
    d += `L${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return path(d + "Z", col, { stroke: "none" });
}

// Trailing rain band: an annular crescent hanging under the cloud head.
function tailBand(rIn, rOut, a1, a2, col, X) {
  const N = 36;
  let d = "";
  for (let i = 0; i <= N; i++) {
    const a = a1 + (i / N) * (a2 - a1);
    const [x, y] = X(rOut * Math.cos(a), rOut * Math.sin(a));
    d += (i === 0 ? "M" : "L") + x.toFixed(2) + " " + y.toFixed(2);
  }
  for (let i = N; i >= 0; i--) {
    const a = a1 + (i / N) * (a2 - a1);
    const [x, y] = X(rIn * Math.cos(a), rIn * Math.sin(a));
    d += "L" + x.toFixed(2) + " " + y.toFixed(2);
  }
  return path(d + "Z", col, { stroke: "none" });
}

// One standalone curling cloud: scroll head (two graded spiral bands + a small
// accent heart) and two trailing crescents, mirrored/tilted for variety.
function cloud(cx, cy, R, rand, colors) {
  const [, cream, mid, , accent] = colors;
  const mirror = rand() < 0.5 ? -1 : 1;      // curl left or right
  const tilt = (rand() - 0.5) * 0.42;        // ±12°
  const a0 = -Math.PI / 2 + (rand() - 0.5) * 0.8; // where the scroll opens
  const turns = 1.45 + rand() * 0.35;        // how tightly it winds
  const core = R * 0.16;

  const cos = Math.cos(tilt), sin = Math.sin(tilt);
  const X = (x, y) => {
    const mx = mirror * x;
    return [cx + mx * cos - y * sin, cy + mx * sin + y * cos];
  };

  const els = [];
  // tail first (behind the head): two crescents sweeping the lower side
  const ta1 = Math.PI * 0.55, ta2 = Math.PI * 1.45;
  els.push(tailBand(R * 1.02, R * 1.16, ta1, ta2, mid, X));
  els.push(tailBand(R * 1.22, R * 1.33, ta1 + 0.15, ta2 - 0.15, cream, X));
  // scroll head: dark outer scroll, light inner scroll, accent heart
  els.push(spiralBand(R, a0, turns, core, 0, 1, mid, X));
  els.push(spiralBand(R, a0, turns, core, 1, 2, cream, X));
  // rounded caps where each band opens, so the scroll ends soft, not cut
  const bw0 = (R - core) / 2;
  const cap = (frac, col) => {
    const rad = R - frac * bw0;
    const [px, py] = X(rad * Math.cos(a0), rad * Math.sin(a0));
    els.push(circle(px, py, bw0 * 0.5, col, { stroke: "none" }));
  };
  cap(0.5, mid);
  cap(1.5, cream);
  const [hx, hy] = X(0, 0);
  els.push(circle(hx, hy, core * 0.55, accent || cream, { stroke: "none" }));
  return els;
}

export default {
  id: "mega-mendung",
  name: "Mega Mendung",
  tile({ density = 1 }) {
    const h = 180 / density;
    return { w: 240 / density, h };
  },
  render({ colors, density = 1, seed = 1 }) {
    const w = 240 / density, h = 180 / density;
    const els = [];
    const rand = rng((seed ^ 0x9e3779b9) >>> 0);

    // Two clouds per tile on a diagonal, each its own size — open sky between.
    const spots = [
      { fx: 0.30, fy: 0.30 },
      { fx: 0.72, fy: 0.72 },
    ];
    for (const { fx, fy } of spots) {
      const s = 0.86 + rand() * 0.30; // varied size, 0.86–1.16
      const R = Math.min(w, h) * 0.30 * s;
      const cx = fx * w, cy = fy * h;
      for (const el of cloud(cx, cy, R, rand, colors)) {
        els.push(el);
        torus(els, el, cx, cy, w, h, R * 1.45);
      }
    }
    return els;
  },
};
