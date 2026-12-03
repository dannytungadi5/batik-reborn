// Lereng — diagonal parallel bands with isen (filler) lines and dots.
// Meant to be viewed rotated 45 degrees (the engine's default rotation does this).
import { rect, circle, torus } from "../engine.js";

export default {
  id: "lereng",
  name: "Lereng",
  defaultRotation: 45,
  tile({ density = 1 }) {
    const h = 140 / density;
    return { w: 200, h };
  },
  render({ colors, density = 1 }) {
    const w = 200, h = 140 / density;
    const [bg, cream, mid, deep, accent] = colors;
    const els = [];
    // wide band (top 55%), thin accent band (12%), remaining is mid with line isen
    const bandA = h * 0.55, bandB = h * 0.12;
    const r1 = rect(0, 0, w, bandA, mid);
    els.push(r1); torus(els, r1, w / 2, bandA / 2, w, h, h / 2 + w / 2);
    const r2 = rect(0, bandA, w, bandB, accent);
    els.push(r2); torus(els, r2, w / 2, bandA + bandB / 2, w, h, h);
    // isen: thin parallel lines on the wide band
    const lines = Math.max(2, Math.round(4 * density));
    for (let i = 0; i < lines; i++) {
      const y = ((i + 0.5) * bandA) / lines;
      const ln = rect(0, y - h * 0.006, w, h * 0.012, bg);
      els.push(ln); torus(els, ln, w / 2, y, w, h, h);
    }
    // isen dots on the lower field
    const gap = h - bandA - bandB;
    const dots = Math.max(3, Math.round(6 * density));
    for (let i = 0; i < dots; i++) {
      const x = ((i + 0.5) * w) / dots;
      const d = circle(x, bandA + bandB + gap / 2, h * 0.02, cream);
      els.push(d); torus(els, d, x, bandA + bandB + gap / 2, w, h, h);
    }
    // cream pinstripe between bands
    const pin = rect(0, bandA - h * 0.008, w, h * 0.016, cream);
    els.push(pin); torus(els, pin, w / 2, bandA, w, h, h);
    return els;
  },
};
