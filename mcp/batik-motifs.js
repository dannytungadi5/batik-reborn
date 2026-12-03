// batik-motifs — dependency-free stdio MCP server.
// Tools: list_motifs, get_motif(name), validate_motif(name, density).
// Serves the same lore the UI shows, plus render-level checks the PBT suite
// uses. Kiro wired this via .kiro/settings/mcp.json.

import kawung from "../public/js/motifs/kawung.js";
import truntum from "../public/js/motifs/truntum.js";
import lereng from "../public/js/motifs/lereng.js";
import megaMendung from "../public/js/motifs/mega-mendung.js";
import parang from "../public/js/motifs/parang.js";
import sidomukti from "../public/js/motifs/sidomukti.js";
import { LORE } from "../public/js/encyclopedia.js";
import { PALETTES } from "../public/js/palettes.js";

const MOTIFS = { kawung, truntum, lereng, "mega-mendung": megaMendung, parang, sidomukti };

function checkMotif(m, density = 1) {
  const params = { colors: PALETTES[0].colors, density, scale: 1, rotation: 0, seed: 1 };
  const { w, h } = m.tile(params);
  const els = m.render(params);
  const problems = [];
  if (!(w > 0) || !(h > 0) || !isFinite(w) || !isFinite(h)) problems.push("bad tile size");
  const nums = [];
  const collect = (o) => { for (const v of Object.values(o)) { if (typeof v === "number") nums.push(v); if (typeof v === "string" && o.d) nums.push(...(v.match(/-?\d+(\.\d+)?/g) || []).map(Number)); } };
  for (const el of els) { collect(el); }
  if (nums.some((n) => !isFinite(n))) problems.push("non-finite geometry");
  const wrapped = els.filter((e) => e.data && e.data.wrapped);
  const lore = LORE[m.id];
  if (!lore) problems.push("missing lore");
  else for (const k of ["region", "era", "meaning", "etiquette"]) if (!lore[k]) problems.push(`lore.${k} missing`);
  return { id: m.id, tile: { w, h }, elements: els.length, wrapped: wrapped.length, problems };
}

const TOOLS = [
  {
    name: "list_motifs",
    description: "List the six classic motifs with region and era.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "get_motif",
    description: "Full encyclopedia record for one motif: origin, meaning, wearing etiquette.",
    inputSchema: { type: "object", properties: { name: { type: "string" } }, required: ["name"] },
  },
  {
    name: "validate_motif",
    description: "Render one tile and check geometry, wrap bookkeeping and lore completeness. Pass name 'all' to check every motif.",
    inputSchema: { type: "object", properties: { name: { type: "string" }, density: { type: "number" } }, required: ["name"] },
  },
];

function callTool(name, args) {
  if (name === "list_motifs") {
    return Object.values(MOTIFS).map((m) => ({ id: m.id, name: m.name, region: LORE[m.id].region, era: LORE[m.id].era }));
  }
  if (name === "get_motif") {
    const m = MOTIFS[args.name];
    if (!m) return { error: `unknown motif '${args.name}'` };
    return { id: m.id, name: m.name, ...LORE[m.id] };
  }
  if (name === "validate_motif") {
    if (args.name === "all") return Object.values(MOTIFS).map((m) => checkMotif(m, args.density || 1));
    const m = MOTIFS[args.name];
    if (!m) return { error: `unknown motif '${args.name}'` };
    return checkMotif(m, args.density || 1);
  }
  return { error: `unknown tool '${name}'` };
}

// --- minimal stdio JSON-RPC (MCP) ---
let buf = "";
process.stdin.on("data", (chunk) => {
  buf += chunk;
  let idx;
  while ((idx = buf.indexOf("\n")) >= 0) {
    const line = buf.slice(0, idx).trim();
    buf = buf.slice(idx + 1);
    if (line) handle(line);
  }
});

function respond(id, result) {
  process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id, result }) + "\n");
}

function handle(line) {
  let msg;
  try { msg = JSON.parse(line); } catch { return; }
  const { id, method, params } = msg;
  if (method === "initialize") {
    respond(id, {
      protocolVersion: "2024-11-05",
      serverInfo: { name: "batik-motifs", version: "1.0.0" },
      capabilities: { tools: {} },
    });
  } else if (method === "notifications/initialized") {
    // nothing
  } else if (method === "tools/list") {
    respond(id, { tools: TOOLS });
  } else if (method === "tools/call") {
    const out = callTool(params.name, params.arguments || {});
    respond(id, { content: [{ type: "text", text: JSON.stringify(out, null, 2) }] });
  } else if (id != null) {
    respond(id, { error: `unsupported method ${method}` });
  }
}
