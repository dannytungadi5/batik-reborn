import { documentSVG } from "./engine.js";
import { PALETTES, randomPalette } from "./palettes.js";
import { LORE } from "./encyclopedia.js";
import kawung from "./motifs/kawung.js";
import truntum from "./motifs/truntum.js";
import lereng from "./motifs/lereng.js";
import megaMendung from "./motifs/mega-mendung.js";
import parang from "./motifs/parang.js";
import sidomukti from "./motifs/sidomukti.js";

const MOTIFS = [parang, kawung, megaMendung, truntum, sidomukti, lereng];

const state = {
  motif: parang,
  palette: PALETTES[0],
  scale: 1,
  density: 1,
  rotation: parang.defaultRotation || 0,
  seed: (Math.random() * 0xffffffff) >>> 0,
};

const $ = (id) => document.getElementById(id);
const cloth = $("cloth");

function params() {
  return {
    colors: state.palette.colors,
    scale: state.scale,
    density: state.density,
    rotation: state.rotation,
    seed: state.seed,
  };
}

function renderCloth() {
  cloth.innerHTML = documentSVG(state.motif, params(), 1600, 850);
  const t = state.motif.tile(params());
  $("cloth-meta").textContent =
    `${state.motif.name} · ${state.palette.name} · tile ${Math.round(t.w * state.scale)}×${Math.round(t.h * state.scale)} · ${state.rotation}°`;
}

function renderCatalog() {
  const cat = document.querySelector(".catalog");
  cat.classList.remove("renew");
  void cat.offsetWidth;
  cat.classList.add("renew");
  const lore = LORE[state.motif.id];
  const no = String(MOTIFS.indexOf(state.motif) + 1).padStart(3, "0");
  $("cat-no").textContent = `No. ${no}`;
  $("cat-era").textContent = lore.era;
  $("cat-name").textContent = state.motif.name;
  $("cat-region").textContent = lore.region;
  $("cat-meaning").textContent = lore.meaning;
  $("cat-etiquette").textContent = lore.etiquette;
}

function buildMotifChips() {
  const list = $("motif-list");
  list.innerHTML = "";
  $("motif-count").textContent = `${MOTIFS.length} classics`;
  for (const m of MOTIFS) {
    const b = document.createElement("button");
    b.className = "motif-chip";
    b.textContent = m.name;
    b.setAttribute("aria-pressed", m === state.motif);
    b.onclick = () => {
      state.motif = m;
      state.rotation = m.defaultRotation || 0;
      $("ctl-rotation").value = state.rotation;
      $("out-rotation").textContent = `${state.rotation}°`;
      refresh();
    };
    list.appendChild(b);
  }
}

function buildPalettes() {
  const list = $("palette-list");
  list.innerHTML = "";
  for (const p of PALETTES) {
    const b = document.createElement("button");
    b.className = "pot";
    b.setAttribute("aria-pressed", p === state.palette);
    const drops = p.colors.map((c) => `<i style="background:${c}"></i>`).join("");
    b.innerHTML = `<span class="drops">${drops}</span><span>${p.name}</span>`;
    b.onclick = () => { state.palette = p; refresh(); };
    list.appendChild(b);
  }
}

function refresh() {
  buildMotifChips();
  buildPalettes();
  $("ctl-rotation").value = state.rotation;
  $("out-rotation").textContent = `${state.rotation}°`;
  $("ctl-scale").value = state.scale;
  $("out-scale").textContent = `${state.scale.toFixed(2)}×`;
  $("ctl-density").value = state.density;
  $("out-density").textContent = `${state.density}×`;
  renderCloth();
  renderCatalog();
}

// ---- controls ----
$("ctl-scale").oninput = (e) => {
  state.scale = +e.target.value;
  $("out-scale").textContent = `${state.scale.toFixed(2)}×`;
  renderCloth();
};
$("ctl-density").oninput = (e) => {
  state.density = +e.target.value;
  $("out-density").textContent = `${state.density}×`;
  renderCloth();
};
$("ctl-rotation").oninput = (e) => {
  state.rotation = +e.target.value;
  $("out-rotation").textContent = `${state.rotation}°`;
  renderCloth();
};
$("btn-reset").onclick = () => {
  state.scale = 1;
  state.density = 1;
  state.rotation = state.motif.defaultRotation || 0;
  state.palette = PALETTES[0];
  refresh();
};
$("btn-random").onclick = () => {
  state.seed = (Math.random() * 0xffffffff) >>> 0;
  state.palette = randomPalette(state.seed);
  refresh();
};

// ---- export ----
function slug() {
  return `batik-${state.motif.id}-${state.seed.toString(16)}`;
}
function download(blob, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
$("exp-svg").onclick = () => {
  const svg = documentSVG(state.motif, params(), 1920, 1080);
  download(new Blob([svg], { type: "image/svg+xml" }), `${slug()}.svg`);
};
function exportPNG(W, H, label) {
  const svg = documentSVG(state.motif, params(), W, H);
  const img = new Image();
  img.onload = () => {
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    c.getContext("2d").drawImage(img, 0, 0);
    c.toBlob((b) => b && download(b, `${slug()}-${label}.png`), "image/png");
  };
  img.src = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
}
$("exp-png-phone").onclick = () => exportPNG(1080, 1920, "phone");
$("exp-png-desk").onclick = () => exportPNG(1920, 1080, "desktop");

refresh();
