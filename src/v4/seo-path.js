/* Plain addresses: each view also lives at an address like /issues/prices/, whose HTML already holds that
   view so search engines can index it. The app itself runs on #routes, so before anything else loads,
   a plain address is turned into its #route (and, for a state's page, that state is chosen). */
(function(){
"use strict";
var PAGES=__SEO_PAGES__;
window.PPD_PAGES=PAGES;
var p=location.pathname;
if(location.hash||p==="/"||!Object.prototype.hasOwnProperty.call(PAGES,p))return;
var e=PAGES[p],SCOPED={home:1,issues:1,compare:1,promises:1,charts:1,manifesto:1,decide:1};
try{
  if(e[1]){
    var loc=null;try{loc=JSON.parse(localStorage.getItem("pdk_loc"))}catch(x){}
    if(!loc||loc.state!==e[1])localStorage.setItem("pdk_loc",JSON.stringify({state:e[1],ac:null}));
    localStorage.setItem("pdk_scope",JSON.stringify("state"));
  }else if(SCOPED[e[0].split(/[-\/]/)[0]])localStorage.setItem("pdk_scope",JSON.stringify("centre"));
}catch(x){}
history.replaceState(null,"","/#"+e[0]);
})();
