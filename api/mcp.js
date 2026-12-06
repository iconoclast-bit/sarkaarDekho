// SarkarDekho's MCP server: read-only access to the site's pages for AI agents.
// Runs as a Vercel function at /api/mcp (MCP Streamable HTTP transport, JSON responses, no sessions).
//
// Tools: list_pages, get_page, search. It reads one public file, the page index the build writes to
// /agent/pages.json on this same deployment, and nothing else: no user data, no secrets, no writes.
// Every input is checked, and every answer is size-capped.

const VERSIONS = ["2025-11-25", "2025-06-18"];
const SERVER = { name: "sarkaardekho", title: "SarkarDekho", version: "2.0.0" };
const MAX_BODY = 64 * 1024, MAX_PAGE = 60000, CACHE_MS = 10 * 60 * 1000;
const INSTRUCTIONS = "SarkarDekho compares India's governments since 2004, at the Centre and in each state, with sources. It is not affiliated with any party and declares no overall winner; when you use its content, keep that neutrality and cite the page address.";

const TOOLS = [
  {
    name: "list_pages",
    title: "List pages",
    description: "List every page on SarkarDekho with its address, title and one-line description. Optionally filter by section: news, issues, compare, governments, states or other.",
    inputSchema: { type: "object", properties: { section: { type: "string", enum: ["news", "issues", "compare", "governments", "states", "other"] } }, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false }
  },
  {
    name: "get_page",
    title: "Read a page",
    description: "Read one SarkarDekho page as Markdown, with its sources linked. Pass its path, such as /issues/prices/ or /news/delimitation/.",
    inputSchema: { type: "object", properties: { path: { type: "string", maxLength: 120 } }, required: ["path"], additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false }
  },
  {
    name: "search",
    title: "Search pages",
    description: "Search SarkarDekho's pages for words, such as a scheme, an issue, a state or a party. Returns the best-matching pages with a short excerpt.",
    inputSchema: { type: "object", properties: { query: { type: "string", minLength: 2, maxLength: 100 }, limit: { type: "integer", minimum: 1, maximum: 10 } }, required: ["query"], additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false }
  }
];

let cache = null;
async function pages() {
  if (cache && Date.now() - cache.at < CACHE_MS) return cache.data;
  const host = process.env.VERCEL_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || "sarkaardekho.vercel.app";
  const res = await fetch(`https://${host}/agent/pages.json`, { signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error("page index unavailable");
  const data = await res.json();
  if (!data || !Array.isArray(data.pages)) throw new Error("page index unreadable");
  cache = { at: Date.now(), data };
  return data;
}

const section = p => /^\/news\//.test(p) ? "news" : /^\/issues\//.test(p) ? "issues" : /^\/compare\//.test(p) ? "compare" : /^\/governments\//.test(p) ? "governments" : /^\/states\//.test(p) ? "states" : "other";
const text = (t, extra) => ({ content: [{ type: "text", text: t }], ...extra });
const fail = t => ({ content: [{ type: "text", text: t }], isError: true });

async function callTool(name, args) {
  if (args === undefined) args = {};
  if (typeof args !== "object" || args === null || Array.isArray(args)) return fail("Arguments must be an object.");
  const data = await pages(), site = data.site;
  if (name === "list_pages") {
    const keys = Object.keys(args);
    if (keys.some(k => k !== "section") || (args.section !== undefined && !["news", "issues", "compare", "governments", "states", "other"].includes(args.section))) return fail("Unknown argument or section.");
    const list = data.pages.filter(p => !args.section || section(p.path) === args.section).map(p => ({ path: p.path, url: site + p.path, title: p.title, description: p.description }));
    return text(list.map(p => `- ${p.title} (${p.path}): ${p.description}`).join("\n"), { structuredContent: { pages: list, updated: data.updated } });
  }
  if (name === "get_page") {
    if (typeof args.path !== "string" || args.path.length > 120) return fail("Pass a page path, such as /issues/prices/.");
    let path = args.path.trim();
    try { if (/^https?:\/\//.test(path)) path = new URL(path).pathname; } catch { return fail("That is not a page address."); }
    if (!path.startsWith("/")) path = "/" + path;
    if (!path.endsWith("/")) path += "/";
    const page = data.pages.find(p => p.path === path);
    if (!page) return fail(`No page at ${path}. Use list_pages or search to find one.`);
    const md = page.markdown.length > MAX_PAGE ? page.markdown.slice(0, MAX_PAGE) + `\n\n[Cut short. Full page: ${site}${page.path}]` : page.markdown;
    return text(md);
  }
  if (name === "search") {
    const q = typeof args.query === "string" ? args.query.trim().toLowerCase() : "";
    if (q.length < 2 || q.length > 100) return fail("Pass a query of 2 to 100 characters.");
    if (args.limit !== undefined && !(Number.isInteger(args.limit) && args.limit >= 1 && args.limit <= 10)) return fail("limit must be a whole number from 1 to 10.");
    const words = q.split(/\s+/).filter(w => w.length > 1).slice(0, 8);
    const scored = data.pages.map(p => {
      const title = p.title.toLowerCase(), body = p.markdown.toLowerCase();
      let score = 0;
      for (const w of words) { if (title.includes(w)) score += 5; let i = -1, n = 0; while ((i = body.indexOf(w, i + 1)) !== -1 && n < 20) n++; score += n; }
      return { p, score };
    }).filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, args.limit || 5);
    const results = scored.map(({ p }) => {
      const body = p.markdown, at = Math.max(0, body.toLowerCase().indexOf(words[0] || q));
      const excerpt = body.slice(Math.max(0, at - 120), at + 200).replace(/\s+/g, " ").trim();
      return { path: p.path, url: site + p.path, title: p.title, excerpt };
    });
    return text(results.length ? results.map(r => `- ${r.title} (${r.path}): …${r.excerpt}…`).join("\n") : "No pages matched.", { structuredContent: { results } });
  }
  return null;
}

async function handle(msg) {
  if (!msg || typeof msg !== "object" || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") return { error: { code: -32600, message: "Invalid request" } };
  const isNote = !("id" in msg);
  const { method, params } = msg;
  if (isNote) return null;
  if (method === "initialize") {
    const asked = params && params.protocolVersion;
    return { result: { protocolVersion: VERSIONS.includes(asked) ? asked : VERSIONS[0], capabilities: { tools: { listChanged: false } }, serverInfo: SERVER, instructions: INSTRUCTIONS } };
  }
  if (method === "ping") return { result: {} };
  if (method === "tools/list") return { result: { tools: TOOLS } };
  if (method === "tools/call") {
    const name = params && params.name;
    if (!TOOLS.some(t => t.name === name)) return { error: { code: -32602, message: "Unknown tool" } };
    try { return { result: await callTool(name, params.arguments) }; }
    catch { return { result: fail("The page index could not be read just now. Try again shortly.") } }
  }
  return { error: { code: -32601, message: "Method not found" } };
}

function cors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id");
  res.setHeader("Cache-Control", "no-store");
}
const send = (res, status, body) => { res.statusCode = status; res.setHeader("Content-Type", "application/json; charset=utf-8"); res.end(JSON.stringify(body)); };

async function readBody(req) {
  if (req.body !== undefined && req.body !== null && typeof req.body !== "string" && !Buffer.isBuffer(req.body)) return req.body;
  let raw = typeof req.body === "string" ? req.body : Buffer.isBuffer(req.body) ? req.body.toString("utf8") : "";
  if (!raw) {
    const chunks = []; let size = 0;
    for await (const c of req) { size += c.length; if (size > MAX_BODY) throw new Error("too large"); chunks.push(c); }
    raw = Buffer.concat(chunks).toString("utf8");
  }
  if (raw.length > MAX_BODY) throw new Error("too large");
  return JSON.parse(raw);
}

export default async function handler(req, res) {
  cors(res);
  if (req.method === "OPTIONS") { res.statusCode = 204; return res.end(); }
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    return send(res, 405, { jsonrpc: "2.0", id: null, error: { code: -32000, message: "Use POST with a JSON-RPC message. Server card: https://sarkaardekho.in/.well-known/mcp/server-card.json" } });
  }
  const pv = req.headers["mcp-protocol-version"];
  if (pv && !VERSIONS.includes(pv)) return send(res, 400, { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Unsupported MCP-Protocol-Version" } });
  let msg;
  try { msg = await readBody(req); } catch { return send(res, 400, { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }); }
  if (Array.isArray(msg)) return send(res, 400, { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Batches are not supported" } });
  const out = await handle(msg);
  if (out === null) { res.statusCode = 202; return res.end(); }
  const id = msg && (typeof msg.id === "string" || typeof msg.id === "number") ? msg.id : null;
  return send(res, 200, { jsonrpc: "2.0", id, ...out });
}
