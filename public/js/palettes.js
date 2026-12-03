// Traditional batik colorways. colors[0] is always the background (deepest tone);
// the rest are motif tones from light to dark accents.
import { rng } from "./engine.js";

export const PALETTES = [
  { name: "Sogan Solo", colors: ["#2e1a0e", "#f4e4bc", "#d9a441", "#8a5a2b", "#c97b2d"] },
  { name: "Sogan Yogya", colors: ["#3a2412", "#f7edd2", "#e0b45c", "#a06a35", "#5f3d1e"] },
  { name: "Indigo Banyumas", colors: ["#101d33", "#dfe8f2", "#5b7fb8", "#2c4a7c", "#8fb0d9"] },
  { name: "Mega Mendung", colors: ["#0d1b2e", "#a8c6e8", "#3e6db5", "#1f3f78", "#6f97cf"] },
  { name: "Lasem Merah", colors: ["#3d1114", "#f6e7ce", "#c0392b", "#8c2b22", "#e0a458"] },
  { name: "Pesisir Hijau", colors: ["#122b22", "#efe9d4", "#3f7d5a", "#1f5c40", "#c9a24d"] },
];

// Harmonized random colorway: deep background + cream + three related tones.
export function randomPalette(seed) {
  const r = rng(seed);
  const hue = Math.floor(r() * 360);
  const bgL = 8 + r() * 8;
  const hsl = (h, s, l) => {
    h = ((h % 360) + 360) % 360;
    s /= 100; l /= 100;
    const k = (n) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    const to = (x) => Math.round(x * 255).toString(16).padStart(2, "0");
    return `#${to(f(0))}${to(f(8))}${to(f(4))}`;
  };
  return {
    name: `Random #${seed.toString(16).slice(0, 4)}`,
    colors: [
      hsl(hue, 45 + r() * 25, bgL),
      hsl(hue + 20, 25 + r() * 20, 86 + r() * 8),
      hsl(hue, 55 + r() * 25, 45 + r() * 15),
      hsl(hue - 15, 50 + r() * 25, 25 + r() * 12),
      hsl(hue + 40, 60 + r() * 25, 55 + r() * 15),
    ],
  };
}
