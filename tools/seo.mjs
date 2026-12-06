// Search pages: every view of the app also gets a plain address (like /issues/prices/) with its content
// already in the HTML, so search engines can index each one. Used by build.mjs.
//
// pages()     lists every page: its address, the #route the app shows there, and its title and description.
// prerender() runs the built app in a simulated browser for one page and returns that page's HTML.
import { JSDOM } from "jsdom";
import { ORG, toMarkdown, pageMarkdown } from "./agent.mjs";

// Routes the app redraws for the chosen state when a state is picked (see OVR in state.js and v2/states.js).
export const SCOPED = ["home", "issues", "compare", "promises", "charts", "manifesto", "decide"];
const B = " | SarkarDekho", TITLE_MAX = 60, DESC_MAX = 160;
export const slug = s => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const govSlug = id => id.replace(/(\d)$/, "-$1");          // upa1 -> upa-1

// Comparisons the app itself links to, so each has a page.
const PAIRS = [["upa", "nda"], ["upa1", "upa2"], ["nda1", "nda2"], ["nda2", "nda3"], ["upa1", "nda1"], ["upa2", "nda2"]];

export function pages({ ISS, ITEMS, states, news = [] }) {
  const out = [], bad = [];
  // A title or description may list longer and shorter wordings: the first that fits what search results
  // show is used. The site name is added to a title only while the whole title still fits.
  const fit = (opts, max) => [].concat(opts).flatMap(o => o.endsWith(B) ? [o, o.slice(0, -B.length)] : [o]).find(o => o.length <= max);
  const add = (path, hash, state, titles, descs, crumbs) => {
    const t = fit(titles, TITLE_MAX), desc = fit(descs, DESC_MAX);
    if (!t) bad.push(`no title for ${path} fits in ${TITLE_MAX} characters: ${[].concat(titles).join(" / ")}`);
    if (!desc) bad.push(`no description for ${path} fits in ${DESC_MAX} characters: ${[].concat(descs).join(" / ")}`);
    out.push({ path, hash, state: state || null, title: t, desc, crumbs: crumbs || [] });
  };
  const home = ["Home", "/"];

  add("/", "home", null, "SarkarDekho: Compare Indian Governments & Party Promises",
    "Compare India's governments since 2004 side by side: UPA and NDA, Congress, BJP and state parties. Promises kept, record in power and manifestos, all sourced.");

  add("/issues/", "issues", null, "Compare Governments by Issue: Prices, Jobs, Farmers, Health" + B,
    "Pick an issue to see what UPA and NDA governments did, which promises they kept and what each party promises now: prices, jobs, farmers, health and more.", [home, ["Issues", "/issues/"]]);
  for (const [id, v] of Object.entries(ISS))
    add(`/issues/${slug(id)}/`, "issue-" + id, null, [`${v.n}: UPA vs NDA Record and Promises` + B, `${v.n}: UPA vs NDA Compared` + B],
      [`${v.d} What UPA and NDA governments did on it, which promises they kept, and what each promises now.`,
       `What UPA (2004–2014) and NDA (2014–now) governments did on ${v.n.toLowerCase()}, which promises they kept, and what they promise now.`],
      [home, ["Issues", "/issues/"], [v.n, `/issues/${slug(id)}/`]]);

  add("/compare/", "compare", null, "Compare Indian Governments Side by Side: UPA vs NDA" + B,
    "Compare any two or three central governments since 2004, UPA-I to NDA-III, on prices, jobs, farmers, health, debt and promises kept, with every figure sourced.", [home, ["Compare", "/compare/"]]);
  for (const [a, b] of PAIRS) {
    const A = ITEMS[a], C = ITEMS[b], p = `/compare/${govSlug(a)}-vs-${govSlug(b)}/`;
    add(p, `compare-${a}-${b}`, null, `${A.name} vs ${C.name}: Governments Compared` + B,
      `Compare the ${A.name} (${A.span}) and ${C.name} (${C.span}) governments side by side on prices, jobs, farmers, health and promises kept, with sources.`,
      [home, ["Compare", "/compare/"], [`${A.name} vs ${C.name}`, p]]);
  }
  for (const [id, v] of Object.entries(ITEMS)) {
    const p = `/governments/${govSlug(id)}/`;
    add(p, "gov-" + id, null, `${v.name} Government ${v.span}: Record and Promises` + B,
      `What the ${v.name} government (${v.span}, PM ${v.pm}) promised and delivered: promises kept, key measures and audit findings, with sources.`,
      [home, ["Compare", "/compare/"], [v.name, p]]);
  }

  const one = (path, hash, name, title, desc) => add(path, hash, null, title + B, desc, [home, [name, path]]);
  one("/promises/", "promises", "Promise tracker", "Promise Tracker: Which Government Promises Were Kept?",
    "Measurable promises from the winning side's manifesto in each election since 2004, judged against their own targets and deadlines: kept, partly kept or not.");
  one("/charts/", "charts", "Charts", "India Since 2004 in Charts: Prices, Jobs and Growth",
    "How did India do under each government? Prices, jobs, growth, debt, health and more, year by year since 2004, charted from official sources.");
  one("/manifestos/", "manifesto", "2024 manifestos", "BJP vs Congress 2024 Manifestos Compared Topic by Topic",
    "What are the parties promising now? Key promises from the BJP and Congress 2024 Lok Sabha manifestos, topic by topic: farmers, jobs, women, health and more.");
  one("/audits/", "audits", "Audit findings", "CAG Audit Findings and Data Disputes on Government Schemes",
    "Can you trust the numbers? Audits by the Comptroller and Auditor General (CAG) and serious disputes over official data, shown next to what governments claim.");
  one("/elections/", "elections", "Elections", "Upcoming Elections in India: When Do You Vote?",
    "Upcoming Lok Sabha, state assembly and municipal elections, what happened last time, and how to decide, with the voter-list revision now under way.");
  one("/netas/", "netas", "Netas", "Check Your MLA and MP: Criminal Cases, Assets and Records",
    "See who represents you and their sworn records: criminal cases, assets, liabilities and education declared on oath, via MyNeta (ADR).");
  one("/how-to-vote/", "myvote", "How do I vote?", "How to Vote in India: Eligibility, Voter List, What to Carry",
    "Can you vote, are you on the voter list, and what should you carry to the polling booth? A simple guide linking to official Election Commission services.");
  one("/about/", "about", "About", "Method and Sources: How SarkarDekho Compares Governments",
    "Which years count for which government, where every figure comes from, and where the data is weak. SarkarDekho is not affiliated with any party.");
  one("/contact/", "contact", "Contact", "Contact SarkarDekho: Report a Mistake or Suggest a Fix",
    "Report a mistake or suggest a fix through a public GitHub issue. Also: the site's llms.txt, Markdown pages and read-only MCP server for AI agents.");
  one("/privacy/", "privacy", "Privacy", "Privacy and Security: No Account, No Tracking",
    "No account, no cookies, no tracking: there is no advertising or analytics code, and everything you mark stays in your own browser.");

  add("/news/", "news", null, "In the News: Indian Politics Explained Simply" + B,
    "The big political stories explained in plain words: what is happening, how it got here, what it means for you, and what each side says, with sources.", [home, ["In the news", "/news/"]]);
  for (const n of news) {
    add(`/news/${n.id}/`, "news/" + n.id, null, [n.title + B, n.title],
      n.short, [home, ["In the news", "/news/"], [n.title, `/news/${n.id}/`]]);
    if (!n.image || !n.alt || !n.published) bad.push(`news story ${n.id} has no cover image, alt text or date`);
    Object.assign(out[out.length - 1], { image: n.image, imageAlt: n.alt, article: { published: n.published, modified: n.modified || n.published } });
  }

  for (const s of states) {
    const base = `/states/${slug(s)}/`, sc = [home, [s, base]];
    add(base, "home", s, [`${s} Government Comparison: Parties, Promises and Record` + B, `${s} Governments Compared: Parties, Promises, Record`, `${s} Governments Compared: Promises and Record`],
      [`Compare ${s}'s governments since 2004: what each ruling party promised and delivered, issue by issue, and when the next ${s} Assembly election is due.`,
       `Compare ${s}'s governments since 2004: what each ruling party promised and delivered, issue by issue, and when the next Assembly election is due.`], sc);
    add(base + "compare/", "compare", s, `Compare ${s} Governments Side by Side` + B,
      `Compare the governments that have led ${s} since 2004 side by side: record in power, promises kept and key measures, with sources.`, [...sc, ["Compare", base + "compare/"]]);
  }
  add("/states/delhi/mcd/", "delhi-local", null, "Delhi MCD: Municipal Corporation of Delhi, Your Councillor" + B,
    "The Municipal Corporation of Delhi at a glance: your ward councillor, the civic services the MCD runs, and when the next MCD election is due.",
    [home, ["Delhi", "/states/delhi/"], ["MCD", "/states/delhi/mcd/"]]);

  if (bad.length) throw new Error("search page text too long:\n  " + bad.join("\n  "));
  const seen = new Set();
  for (const p of out) {
    if (seen.has(p.path)) throw new Error("two pages at " + p.path);
    seen.add(p.path);
  }
  return out;
}

// The compact map the app carries, so it can turn a plain address into its #route and keep the title,
// description and canonical address right as the reader moves around: path -> [hash, state, title, description].
export const runtimeMap = list => Object.fromEntries(list.map(p => [p.path, [p.hash, p.state, p.title, p.desc]]));

// Address of the page showing #hash, seen from a page about `state` (null for the Centre).
export function linker(list) {
  const centre = new Map(), byState = new Map();
  for (const p of list) (p.state ? byState.set(p.state + "|" + p.hash, p.path) : centre.set(p.hash, p.path));
  return (hash, state) => {
    if (state && SCOPED.includes(hash)) return byState.get(state + "|" + hash) || null;
    return centre.get(hash) || null;
  };
}

const esc = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const jsonld = o => JSON.stringify(o).replace(/</g, "\\u003c");

// Render one page: run the app for its #route, then put the result into the page template.
export async function prerender({ template, scripts, page, linkTo, site, isHome, date }) {
  const app = new JSDOM(template, { url: `${site}/#${page.hash}`, runScripts: "outside-only", pretendToBeVisual: true });
  const w = app.window, errors = [];
  w.addEventListener("error", e => errors.push(e.message));
  w.console.error = (...a) => errors.push(a.join(" "));
  w.localStorage.clear();
  w.localStorage.setItem("pdk_locskip", "1");                       // no "choose your location" dialog
  if (page.state) { w.localStorage.setItem("pdk_loc", JSON.stringify({ state: page.state, ac: null })); w.localStorage.setItem("pdk_scope", JSON.stringify("state")); }
  for (const s of scripts) w.eval(s);
  await new Promise(r => setTimeout(r, 30));                        // the app starts on DOMContentLoaded
  const main = w.document.getElementById("app"), ticker = w.document.getElementById("ticker");
  const h1 = main.querySelector("h1");
  if (errors.length) throw new Error(`${page.path}: the app reported ${errors[0]}`);
  if (!h1 || main.textContent.trim().length < 300) throw new Error(`${page.path}: #${page.hash} rendered no real content`);
  const rendered = { main: main.innerHTML, ticker: ticker ? ticker.innerHTML : "" };
  w.close();

  // Fill the template without running anything.
  const out = new JSDOM(template), d = out.window.document;
  d.getElementById("app").innerHTML = rendered.main;
  // The first image may be on screen at once, so it is not held back until scrolled to.
  const first = d.querySelector("#app img[loading=lazy]"); if (first) first.removeAttribute("loading");
  if (rendered.ticker) d.getElementById("ticker").innerHTML = rendered.ticker;
  const set = (sel, attr, v) => { const el = d.querySelector(sel); if (!el) throw new Error(`template has no ${sel}`); el.setAttribute(attr, v); };
  d.title = page.title;
  set('meta[name="description"]', "content", page.desc);
  set('link[rel="canonical"]', "href", site + page.path);
  set('meta[property="og:title"]', "content", page.title.replace(B, ""));
  set('meta[property="og:description"]', "content", page.desc);
  set('meta[property="og:url"]', "content", site + page.path);
  set('meta[name="twitter:title"]', "content", page.title.replace(B, ""));
  set('meta[name="twitter:description"]', "content", page.desc);
  if (page.image) {
    set('meta[property="og:image"]', "content", site + page.image);
    set('meta[name="twitter:image"]', "content", site + page.image);
    set('meta[property="og:image:alt"]', "content", page.imageAlt);
    set('meta[property="og:type"]', "content", "article");
  }
  // A Markdown copy of this page sits next to it, for agents (see tools/agent.mjs).
  const alt = d.createElement("link");
  alt.setAttribute("rel", "alternate"); alt.setAttribute("type", "text/markdown"); alt.setAttribute("href", page.path + "index.md");
  d.querySelector('link[rel="canonical"]').after(alt);
  const robots = d.createElement("meta");
  robots.setAttribute("name", "robots"); robots.setAttribute("content", "index, follow, max-image-preview:large");
  d.querySelector('meta[name="description"]').after(robots);

  // Links to other views become plain addresses search engines can follow; data-h keeps the #route,
  // which the app uses instead once it is running (see v4/seo-meta.js).
  for (const a of d.querySelectorAll('a[href^="#"]')) {
    const h = a.getAttribute("href").slice(1), to = linkTo(h, page.state);
    if (to) { a.setAttribute("href", to); a.setAttribute("data-h", h); }
  }
  const brand = d.querySelector("a.brand"); if (brand) { brand.setAttribute("href", "/"); brand.setAttribute("data-h", "home"); }

  // Structured data: the home page keeps its pinned WebSite block; other pages describe themselves.
  if (!isHome) {
    const s = d.querySelector('script[type="application/ld+json"]');
    const org = { "@id": site + "/#org" };
    // Questions answered on the page (the About page's FAQ) are described as a FAQPage too.
    const faq = [...d.querySelectorAll("#app #faq details")].map(x => {
      const q = x.querySelector("summary"), a = q && q.nextElementSibling;
      return q && a ? { "@type": "Question", name: q.textContent.trim(), acceptedAnswer: { "@type": "Answer", text: a.textContent.replace(/\s+/g, " ").trim() } } : null;
    }).filter(Boolean);
    s.textContent = jsonld({
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "Organization", "@id": site + "/#org", name: ORG.name, url: site + "/", logo: { "@type": "ImageObject", url: site + "/logo.png", width: 512, height: 512 },
          description: ORG.description, sameAs: [ORG.github], contactPoint: { "@type": "ContactPoint", contactType: "corrections and feedback", url: ORG.contact, availableLanguage: "en" } },
        { "@type": "WebSite", "@id": site + "/#website", name: "SarkarDekho", url: site + "/", publisher: org },
        { "@type": page.path === "/contact/" ? "ContactPage" : page.path === "/about/" ? "AboutPage" : "WebPage", "@id": site + page.path, url: site + page.path,
          name: page.title.replace(B, ""), description: page.desc, inLanguage: "en-IN", isPartOf: { "@id": site + "/#website" }, publisher: org },
        ...(faq.length ? [{ "@type": "FAQPage", "@id": site + page.path + "#faq", url: site + page.path, mainEntity: faq }] : []),
        ...(page.article ? [{ "@type": "Article", headline: page.title.replace(B, ""), description: page.desc, image: [site + page.image],
          datePublished: page.article.published, dateModified: page.article.modified, inLanguage: "en-IN", mainEntityOfPage: site + page.path,
          author: org, publisher: org }] : []),
        { "@type": "BreadcrumbList", itemListElement: page.crumbs.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: site + p })) }
      ]
    });
  }
  const markdown = pageMarkdown({ page, body: toMarkdown(d.getElementById("app"), site), site, date });
  const html = "<!doctype html>\n" + d.documentElement.outerHTML + "\n";
  out.window.close();
  return { html, markdown, h1: h1.textContent.replace(/\s+/g, " ").trim() };
}

export function sitemap(list, site, lastmod) {
  const urls = list.map(p => `  <url><loc>${esc(site + p.path)}</loc><lastmod>${lastmod}</lastmod><priority>${p.path === "/" ? "1.0" : p.crumbs.length <= 2 ? "0.8" : "0.6"}</priority></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}
