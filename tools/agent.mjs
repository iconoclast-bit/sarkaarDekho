// Agent-ready files: a Markdown copy of every page, llms.txt, and the MCP Server Card and AI Catalog.
// Used by build.mjs. The Markdown converter is small and local on purpose: it only has to handle the
// HTML this site's own app produces.

export const ORG = {
  name: "SarkarDekho",
  description: "A non-partisan site comparing India's governments since 2004, at the Centre and in every state: promises kept, record in power and manifestos, every figure sourced. Not affiliated with any party.",
  github: "https://github.com/iconoclast-bit/sarkaarDekho",
  contact: "https://github.com/iconoclast-bit/sarkaarDekho/issues"
};

const SKIP = new Set(["SCRIPT", "STYLE", "SVG", "BUTTON", "SELECT", "INPUT", "FORM", "TEXTAREA", "NOSCRIPT", "TEMPLATE"]);
const clean = s => s.replace(/\s+/g, " ");
const escMd = s => s.replace(/([\\`*_[\]])/g, "\\$1");

// Turn one element's content into Markdown. Links become absolute; #routes the site has no page for
// stay as site/#route addresses, which still open the right view.
export function toMarkdown(root, site) {
  const abs = href => {
    if (!href) return null;
    if (/^https?:\/\//.test(href)) return href;
    if (href.startsWith("#")) return href.length > 1 ? `${site}/${href}` : null;
    if (href.startsWith("/")) return site + href;
    return null;
  };
  const inline = node => {
    let out = "";
    for (const n of node.childNodes) {
      if (n.nodeType === 3) { out += escMd(clean(n.textContent)); continue; }
      if (n.nodeType !== 1 || SKIP.has(n.tagName.toUpperCase()) || n.getAttribute("aria-hidden") === "true" || n.classList.contains("vh")) continue;
      const t = n.tagName;
      if (t === "BR") out += "  \n";
      else if (t === "B" || t === "STRONG") { const x = inline(n).trim(); if (x) out += `**${x}**`; }
      else if (t === "EM" || t === "I") { const x = inline(n).trim(); if (x) out += `*${x}*`; }
      else if (t === "A") { const x = inline(n).trim(), u = abs(n.getAttribute("href")); out += x ? (u ? `[${x}](${u})` : x) : ""; }
      else if (t === "IMG") { const alt = n.getAttribute("alt"); const u = abs(n.getAttribute("src")); if (alt && u) out += `![${escMd(alt)}](${u})`; }
      else {
        // Spans that sit side by side (a title and its Hindi name, a heading and its subtitle) get a space.
        const x = inline(n);
        out += (out && x && !/\s$/.test(out) && !/^\s/.test(x) && /^(SPAN|SMALL|DIV)$/.test(t) ? " " : "") + x;
      }
    }
    return out;
  };
  const blocks = [];
  const push = s => { s = s.replace(/[ \t]+\n/g, "\n").trim(); if (s) blocks.push(s); };
  const table = el => {
    const rows = [...el.querySelectorAll("tr")].map(tr => [...tr.children].filter(c => !c.classList.contains("nw-tb") && !c.querySelector(".vh")).map(c => inline(c).trim().replace(/\|/g, "\\|")));
    if (!rows.length) return;
    const w = Math.max(...rows.map(r => r.length));
    const line = r => "| " + [...r, ...Array(w - r.length).fill("")].join(" | ") + " |";
    push([line(rows[0]), "| " + Array(w).fill("---").join(" | ") + " |", ...rows.slice(1).map(line)].join("\n"));
  };
  const list = (el, depth) => {
    const ordered = el.tagName === "OL"; let i = 0; const lines = [];
    for (const li of el.children) {
      if (li.tagName !== "LI") continue;
      i++;
      const own = [...li.childNodes].filter(c => !(c.nodeType === 1 && /^(UL|OL)$/.test(c.tagName)));
      const wrap = li.ownerDocument.createElement("div"); own.forEach(c => wrap.appendChild(c.cloneNode(true)));
      const text = clean(inline(wrap)).trim();
      if (text) lines.push(`${"  ".repeat(depth)}${ordered ? i + "." : "-"} ${text}`);
      for (const sub of li.querySelectorAll(":scope > ul, :scope > ol")) lines.push(list(sub, depth + 1));
    }
    return lines.join("\n");
  };
  const walk = el => {
    for (const n of el.childNodes) {
      if (n.nodeType === 3) { if (n.textContent.trim()) push(escMd(clean(n.textContent))); continue; }
      if (n.nodeType !== 1 || SKIP.has(n.tagName.toUpperCase()) || n.getAttribute("aria-hidden") === "true") continue;
      const t = n.tagName;
      if (/^H[1-6]$/.test(t)) push(`${"#".repeat(+t[1])} ${clean(inline(n)).trim()}`);
      else if (t === "P" || t === "FIGCAPTION" || t === "SUMMARY") push(inline(n));
      else if (t === "UL" || t === "OL") push(list(n, 0));
      else if (t === "TABLE") table(n);
      else if (t === "DL") push([...n.querySelectorAll("dt")].map(dt => `- **${clean(inline(dt)).trim()}**: ${clean(inline(dt.nextElementSibling || dt)).trim()}`).join("\n"));
      else if (t === "BLOCKQUOTE") push("> " + inline(n).trim());
      else if (t === "IMG" || t === "A" || t === "B" || t === "STRONG" || t === "SPAN" && !n.children.length) push(inline({ childNodes: [n] }));
      else if (n.classList.contains("nw-bar")) push(`- ${clean(n.textContent.replace(/\s+/g, " ")).trim()}`);
      else walk(n);
    }
  };
  walk(root);
  return blocks.join("\n\n").replace(/\n{3,}/g, "\n\n") + "\n";
}

export function pageMarkdown({ page, body, site, date }) {
  return `# ${page.title.replace(/ \| SarkarDekho$/, "")}\n\n> ${page.desc}\n\nPage: ${site}${page.path} · Updated: ${date} · Publisher: SarkarDekho (not affiliated with any party)\n\n---\n\n${body}`;
}

// llms.txt: a short map of the site for language models (https://llmstxt.org), linking the Markdown copies.
export function llmsTxt(pages, site) {
  const md = p => `${site}${p.path}index.md`;
  const item = p => `- [${p.title.replace(/ \| SarkarDekho$/, "")}](${md(p)}): ${p.desc}`;
  const pick = test => pages.filter(test).map(item).join("\n");
  return `# SarkarDekho

> ${ORG.description}

SarkarDekho compares the two alliances that have led India's central government since 2004 (the Congress-led UPA, 2004–2014, and the BJP-led NDA, 2014–now) and every state's governments since 2004. It declares no overall winner: "better" is marked only on a single yearly measure, and every figure links to its source. Independent audit findings (CAG) are shown next to official claims. Readers' choices stay in their own browser.

Every page has a Markdown copy: add \`index.md\` to its address, or send \`Accept: text/markdown\`. A read-only MCP server is described at ${site}/.well-known/mcp/server-card.json. To report a mistake, open an issue: ${ORG.contact}

## Start here
${pick(p => ["/", "/compare/", "/issues/", "/promises/", "/news/"].includes(p.path))}

## In the news
${pick(p => p.path.startsWith("/news/") && p.path !== "/news/")}

## Issues
${pick(p => p.path.startsWith("/issues/") && p.path !== "/issues/")}

## Governments and comparisons
${pick(p => p.path.startsWith("/governments/") || (p.path.startsWith("/compare/") && p.path !== "/compare/"))}

## Data, method and voting
${pick(p => ["/charts/", "/manifestos/", "/audits/", "/elections/", "/netas/", "/how-to-vote/", "/about/", "/privacy/", "/contact/"].includes(p.path))}

## States
${pick(p => p.path.startsWith("/states/"))}
`;
}

export const MCP_PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18"];

export function serverCard({ site, endpoint, icon, version }) {
  return {
    $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
    name: "in.sarkaardekho/sarkaardekho",
    version,
    title: "SarkarDekho",
    description: "Read-only access to SarkarDekho's pages: list them, read any page as Markdown, and search across them. Non-partisan comparisons of India's governments since 2004, with sources.",
    websiteUrl: site + "/",
    repository: { url: ORG.github, source: "github" },
    icons: [{ src: icon, mimeType: "image/png", sizes: ["512x512"] }],
    remotes: [{ type: "streamable-http", url: endpoint, supportedProtocolVersions: MCP_PROTOCOL_VERSIONS }],
    // Same as the capabilities api/mcp.js returns from "initialize": tools only (list_pages, get_page, search).
    capabilities: { tools: { listChanged: false } }
  };
}

export const aiCatalog = site => ({
  specVersion: "1.0",
  entries: [{ identifier: "urn:air:sarkaardekho.in:mcp:sarkaardekho", type: "application/mcp-server-card+json", url: `${site}/.well-known/mcp/server-card.json` }]
});
