/* Contact: how to reach the people behind the site, and how software agents can read it. */
(function(){
"use strict";
const X=window.PPD_EXT;
if(!X||!X.routes)return;
const ISSUES="https://github.com/iconoclast-bit/sarkaarDekho/issues",NEW=ISSUES+"/new",REPO="https://github.com/iconoclast-bit/sarkaarDekho";
const ext=(u,t)=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`;
function vContact(){
  return `<div class="wrap page narrow nw" style="margin-inline:auto"><p class="crumbs"><a href="#home">Home</a> › Contact</p>
    <div class="phead"><h1 tabindex="-1" id="flowh">Contact</h1><p class="intro">Spotted a mistake, a missing source, or something out of date? Tell us, and we'll check it against the sources.</p></div>
    <section class="card nw-act"><h2>Report a mistake or suggest a fix</h2><p>We take corrections through public issues on GitHub, so every change and its reason is open for anyone to see.</p>
      <div class="ctas"><a class="btn btn-p" href="${NEW}" target="_blank" rel="noopener noreferrer">Open an issue on GitHub</a><a class="btn btn-g" href="${ISSUES}" target="_blank" rel="noopener noreferrer">See open issues</a></div></section>
    <section class="sec"><div class="sh"><h2>What to include</h2></div><ul class="card nw-next" style="list-style:disc;padding-left:36px">
      <li>The page (copy its address) and the line or number you mean.</li>
      <li>What you think is wrong, and what it should say.</li>
      <li>A source for the correction, such as an official document or a news report.</li></ul>
      <p class="small muted">Issues are public. Please don't include your phone number, address or anything else personal.</p></section>
    <section class="sec"><div class="sh"><h2>About this site</h2></div><p>SarkarDekho is not affiliated with any party, and it doesn't take sides. See <a href="#about">how the numbers are put together</a> and <a href="#privacy">how your privacy is protected</a>. The site's code is open: ${ext(REPO,"github.com/iconoclast-bit/sarkaarDekho")}.</p></section>
    <section class="sec"><div class="sh"><h2>For developers and AI agents</h2></div><ul class="card nw-next" style="list-style:disc;padding-left:36px">
      <li>A summary of the site for language models: <a href="/llms.txt">/llms.txt</a></li>
      <li>Every page in Markdown: add <code>index.md</code> to its address, or ask for <code>text/markdown</code>.</li>
      <li>A read-only MCP server to list, read and search pages: <a href="/.well-known/mcp/server-card.json">server card</a></li></ul></section>
  </div>`;
}
X.routes.contact={v:vContact,t:"Contact",nav:"about",d:"Report a mistake or suggest a fix through a public GitHub issue, and find the site's llms.txt, Markdown pages and MCP server."};
})();
