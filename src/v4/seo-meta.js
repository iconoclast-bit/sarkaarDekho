/* Keeps the title, description and canonical address matching the view on screen, using the same
   list of pages the plain addresses come from (see seo-path.js), and lets plain-address links in the
   page frame move within the app instead of reloading it. */
(function(){
"use strict";
var X=window.PPD_EXT,PAGES=window.PPD_PAGES;
if(!X||!PAGES)return;
var SITE="https://sarkaardekho.in",SCOPED={home:1,issues:1,compare:1,promises:1,charts:1,manifesto:1,decide:1};
var byKey={};
Object.keys(PAGES).forEach(function(p){var e=PAGES[p];byKey[(e[1]||"")+"|"+e[0]]=p});
var desc=document.querySelector('meta[name="description"]'),canon=document.querySelector('link[rel="canonical"]');
function st(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
function current(){
  var h=(location.hash||"").slice(1);try{h=decodeURIComponent(h)}catch(e){}
  if(!h)h="home";
  var loc=st("pdk_loc"),s=SCOPED[h.split(/[-\/]/)[0]]&&loc&&loc.state&&st("pdk_scope")!=="centre"?loc.state:"";
  return byKey[s+"|"+h];
}
function sync(){
  var p=current(),e=p&&PAGES[p];
  if(e){document.title=e[2];if(desc)desc.setAttribute("content",e[3])}
  if(canon)canon.setAttribute("href",SITE+(p||"/"));
}
var prev=X.after;
X.after=function(route,arg){if(prev)prev(route,arg);Promise.resolve().then(sync)};
document.addEventListener("click",function(ev){
  if(ev.defaultPrevented||ev.button!==0||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;
  var a=ev.target&&ev.target.closest?ev.target.closest("a[data-h]"):null;
  if(!a||a.target)return;
  ev.preventDefault();
  var h="#"+a.getAttribute("data-h");
  if(location.hash===h)window.dispatchEvent(new HashChangeEvent("hashchange"));else location.hash=h;
});
})();
