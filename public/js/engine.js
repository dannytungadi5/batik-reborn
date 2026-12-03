// Batik Reborn — tiling engine.
// A motif generator receives params and returns an array of SVG elements
// (plain objects) that fill ONE tile of size tile.w x tile.h.
// Elements that cross a tile edge must be registered through torus()
// so wrapped copies keep the pattern seamless.

export function path(d, fill, opts = {}) {
  return { type: "path", d, fill, ...opts };
}
export function circle(cx, cy, r, fill, opts = {}) {
  return { type: "circle", cx, cy, r, fill, ...opts };
}
export function ellipse(cx, cy, rx, ry, fill, opts = {}) {
  return { type: "ellipse", cx, cy, rx, ry, fill, ...opts };
}
export function rect(x, y, w, h, fill, opts = {}) {
  return { type: "rect", x, y, w, h, fill, ...opts };
}

// Duplicate an element across tile edges when its shape may cross the border.
// margin must cover the element's own radius/width around (cx, cy).
export function torus(list, el, cx, cy, w, h, margin) {
  const xs = [0];
  const ys = [0];
  if (cx - margin < 0) xs.push(w);
  if (cx + margin > w) xs.push(-w);
  if (cy - margin < 0) ys.push(h);
  if (cy + margin > h) ys.push(-h);
  for (const dx of xs)
    for (const dy of ys) {
      if (dx === 0 && dy === 0) continue;
      list.push(shift(el, dx, dy));
    }
  return el;
}

function shift(el, dx, dy) {
  const c = { ...el };
  if ("cx" in c) c.cx += dx;
  if ("x" in c) c.x += dx;
  if ("d" in c) c.d = shiftPath(c.d, dx, dy);
  if ("cy" in c) c.cy += dy;
  if ("y" in c) c.y += dy;
  c.data = { ...(c.data || {}), wrapped: true };
  return c;
}

// Shift path data by (dx, dy). Tokenizes every SVG command; relative
// commands pass through unchanged (their numbers are displacements).
// Absolute: M/L/T pairs, C 6-number triplets, S/Q quads, A (only final x y
// move), H (x), V (y), Z (none).
export function shiftPath(d, dx, dy) {
  return d.replace(
    /([AaCcHhLlMmQqSsTtVvZz])([^AaCcHhLlMmQqSsTtVvZz]*)/g,
    (m, cmd, nums) => {
      if (cmd !== cmd.toUpperCase() || cmd === "Z") return m; // relative or Z
      const p = nums.trim() ? nums.trim().split(/[\s,]+/).map(Number) : [];
      switch (cmd) {
        case "A":
          for (let i = 0; i + 6 < p.length; i += 7) { p[i + 5] += dx; p[i + 6] += dy; }
          break;
        case "H":
          for (let i = 0; i < p.length; i++) p[i] += dx;
          break;
        case "V":
          for (let i = 0; i < p.length; i++) p[i] += dy;
          break;
        default: // M, L, T, C, S, Q: alternating x y pairs
          for (let i = 0; i < p.length; i += 2) { p[i] += dx; p[i + 1] += dy; }
      }
      return `${cmd}${p.join(" ")}`;
    }
  );
}

export function toSVG(el) {
  const common = el.opacity != null && el.opacity !== 1 ? ` opacity="${el.opacity}"` : "";
  const stroke = el.stroke ? ` stroke="${el.stroke}" stroke-width="${el.strokeWidth || 1}"` : "";
  switch (el.type) {
    case "path": return `<path d="${el.d}" fill="${el.fill || "none"}"${stroke}${common}/>`;
    case "circle": return `<circle cx="${el.cx}" cy="${el.cy}" r="${el.r}" fill="${el.fill}"${stroke}${common}/>`;
    case "ellipse": return `<ellipse cx="${el.cx}" cy="${el.cy}" rx="${el.rx}" ry="${el.ry}" fill="${el.fill}"${stroke}${common}/>`;
    case "rect": return `<rect x="${el.x}" y="${el.y}" width="${el.w}" height="${el.h}" fill="${el.fill}"${common}/>`;
  }
}

// Render one tile of `motif` with `params` into a pattern tile string.
export function tileSVG(motif, params) {
  const { w, h } = motif.tile(params);
  return motif.render(params).map(toSVG).join("");
}

let docCounter = 0;

// Build a full standalone SVG document of size W x H showing the pattern.
export function documentSVG(motif, params, W, H) {
  const { w, h } = motif.tile(params);
  const s = params.scale || 1;
  const rot = params.rotation || 0;
  const pw = Math.max(1, w * s);
  const ph = Math.max(1, h * s);
  const bg = params.colors[0];
  const pid = `b${(docCounter++).toString(36)}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs><pattern id="${pid}" patternUnits="userSpaceOnUse" width="${pw}" height="${ph}" patternTransform="rotate(${rot})">
<rect width="${pw}" height="${ph}" fill="${bg}"/>
<g transform="scale(${s})">${tileSVG(motif, params)}</g>
</pattern></defs>
<rect width="${W}" height="${H}" fill="${bg}"/>
<rect width="${W}" height="${H}" fill="url(#${pid})"/>
</svg>`;
}

// Deterministic PRNG (mulberry32) so randomize + PBT share seeds.
export function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
