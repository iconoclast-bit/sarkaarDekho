/* In the news: big political stories explained simply, for readers who don't follow politics.
   Each story answers the same questions in the same order: what is happening, why it matters to you,
   the key numbers, how we got here, what each side says, what happens next, and the words to know.
   Every fact links to its source. Like the rest of the site, stories describe and attribute; they never
   say which side is right. */
(function(){
"use strict";
const X=window.PPD_EXT,P=window.PPD;
if(!X||!P||!X.routes)return;
const esc=P.esc;
const CHECKED="7 December 2026";
/* Cover art for each story: drawn for this site (no photos, party symbols, emblems or flags), fingerprinted
   by the build, which fills in this map of story id -> image address. */
const IMG=__NEWS_IMAGES__;
/* Chart colours: one brand hue in two steps, checked for colour-blind separation and contrast. */
const C1="#5d3fb8",C2="#a38be3";

const S={
  prs:{t:"PRS Legislative Research: The Delimitation (Second) Bill, 2026",u:"https://prsindia.org/billtrack/the-delimitation-second-bill-2026"},
  scc:{t:"SCC Online: Lok Sabha passes Delimitation (Second) Bill, 2026 (2 Dec 2026)",u:"https://www.scconline.com/blog/post/2026/12/02/lok-sabha-passes-delimitation-second-bill-2026/"},
  ll:{t:"LiveLaw: Constitution 132nd Amendment Bill crosses Rajya Sabha by 177-65 (3 Dec 2026)",u:"https://www.livelaw.in/amp/top-stories/constitution-132nd-amendment-bill-on-delimitation-crosses-rajya-sabha-by-177-65-561083"},
  dh:{t:"Deccan Herald: Lok Sabha expansion and delimitation, arguments for and against (27 Nov 2026)",u:"https://www.deccanherald.com/india/lok-sabha-expansion-and-delimitation-arguments-for-and-against-4233526"},
  pti:{t:"ThePrint (PTI): One Lok Sabha MP represents over 26 lakh citizens (29 Nov 2026)",u:"https://theprint.in/india/one-lok-sabha-mp-represents-over-26-lakh-citizens-in-india-nearly-3-3-times-the-us-figure/3112380/"},
  wdc:{t:"Wikipedia: Delimitation Commission of India",u:"https://en.wikipedia.org/wiki/Delimitation_Commission_of_India"},
  w131:{t:"Wikipedia: Constitution (131st Amendment) Bill, 2026",u:"https://en.wikipedia.org/wiki/Constitution_%28131st_Amendment%29_Bill,_2026"},
  etv:{t:"ETV Bharat: States race to ratify the delimitation-linked amendment (5 Dec 2026)",u:"https://www.etvbharat.com/en/bharat/bihar-to-become-first-state-to-ratify-delimitation-linked-women-reservation-bill-says-cm-samrat-choudhary-enn26120502519"},
  dlm:{t:"delimitation.in (TOP ANALYTICA Research, independent): seats by state, government projection",u:"https://delimitation.in/"},
  ki:{t:"Kashmir Images: Amit Shah defends delimitation Bills in Rajya Sabha (4 Dec 2026)",u:"https://thekashmirimages.com/2026/12/04/amit-shah-defends-delimitation-bills-accuses-opposition-of-opposing-womens-reservation/"},
  dd:{t:"DD News: Parliament's Winter Session from 21 to 30 December (5 Dec 2026)",u:"https://ddnews.gov.in/en/parliaments-winter-session-to-be-held-from-december-21-to-30/"},
  sir1:{t:"DT Next: SIR completes one year, nearly 6 crore names deleted (26 Jun 2026)",u:"https://www.dtnext.in/news/national/sir-completes-one-year-nearly-6-crore-names-deleted-so-far"},
  sir3:{t:"SabrangIndia: SIR Phase 3, 1.58 crore names deleted from draft rolls in 12 states and UTs (11 Aug 2026)",u:"https://sabrangindia.in/sir-phase-3-1-58-crore-names-deleted-from-draft-rolls-across-12-states-and-uts/"},
  sirx:{t:"Outlook: ECI revises SIR timelines in Delhi, Maharashtra and four other states (30 Oct 2026)",u:"https://www.outlookindia.com/national/eci-revises-sir-timelines-in-delhi-maharashtra-four-other-states"},
  eci:{t:"Election Commission: search your name in the voter list",u:"https://electoralsearch.eci.gov.in/"},
  ecv:{t:"Election Commission: Voters' Service Portal (Form 6 and others)",u:"https://voters.eci.gov.in/"},
  onoe:{t:"The News Mill: JPC to hear more stakeholders before One Election report (5 Dec 2026)",u:"https://thenewsmill.com/2026/12/jpc-to-hear-more-stakeholders-before-one-election-report/"},
  onoe2:{t:"News On AIR: Lok Sabha extends JPC tenure on One Nation One Election Bills (18 Mar 2026)",u:"https://www.newsonair.gov.in/lok-sabha-extends-tenure-of-jpc-on-one-nation-one-election-bills-till-monsoon-session-2026"}
};
const cite0=ks=>ks&&ks.length?cite(...ks):"";
const src=k=>`<a href="${S[k].u}" target="_blank" rel="noopener noreferrer">${esc(S[k].t)}</a>`;
const cite=(...ks)=>` <span class="nw-cite">(${ks.map(k=>`<a href="${S[k].u}" target="_blank" rel="noopener noreferrer">source</a>`).join(", ")})</span>`;

/* Text fields may hold <b>…</b>; everything else is plain text written here. */
const STORIES=[
{
  id:"delimitation",
  tag:"Parliament",status:"Passed by Parliament · states voting now",
  title:"A bigger Lok Sabha: the delimitation bills, explained",
  short:"Parliament has voted to grow the Lok Sabha from 543 seats to as many as 850, redraw every constituency, and start reserving a third of seats for women.",
  updated:"7 Dec 2026",published:"2026-12-07",modified:"2026-12-07",
  alt:"Illustration: a half-circle of 850 seats, with 543 filled in to show today's Lok Sabha",
  gist:[
    "<b>Delimitation</b> means redrawing the map of constituencies, the areas that each elect one MP or MLA.",
    "Parliament has passed a package that adds <b>50% more seats</b> for every state and UT, taking the Lok Sabha from 543 seats to as many as <b>850</b>, and redraws constituencies so that <b>one-third of seats go to women</b>.",
    "Each state's <b>share</b> of seats stays as it is, still based on the 1971 census, <b>until 2051</b>. Half the state assemblies must now approve it, and the aim is the 2029 general election."
  ],
  why:"Today one MP speaks for about 27 lakh people on average, far more than in most democracies. More seats would mean smaller constituencies, and your constituency's boundary and its MP could change before 2029. About a third of the seats in Parliament and in your state assembly would be reserved for women.",
  whySrc:["dh","pti"],
  nums:[
    ["543 → 850","Lok Sabha seats: today, and the new maximum",["ll"]],
    ["~27 lakh → ~18 lakh","People per MP on average: today, and after a 50% increase",["dh"]],
    ["1 in 3","Seats to be reserved for women, in the Lok Sabha and state assemblies",["scc"]],
    ["2051","Each state's share of seats stays frozen until then",["ll"]]
  ],
  timeline:[
    ["1952","The first redraw, using the 1951 census. The Lok Sabha has 489 seats.",["wdc"]],
    ["1963","Redrawn with the 1961 census: 494 seats grow to 522.",["wdc"]],
    ["1973","Redrawn with the 1971 census: 522 seats grow to 542 (543 once Sikkim is added).",["wdc"]],
    ["1976","Seats per state are frozen on the 1971 census, so that states which brought their population growth down don't lose seats.",["wdc","dh"]],
    ["2001–02","The freeze is extended until the first census after 2026. Boundaries inside states are redrawn with the 2001 census, but no state gains or loses seats.",["wdc","dh"]],
    ["2023","A law reserves one-third of seats for women, but only after the next census and a fresh delimitation.",["scc","w131"]],
    ["Apr 2026","A bill to start the women's quota sooner, using the older census, falls short in the Lok Sabha: 298 for, 230 against, short of the two-thirds needed to change the Constitution.",["w131"]],
    ["1–3 Dec 2026","A new package passes both Houses: the 132nd Amendment (Lok Sabha 363 for, 166 against; Rajya Sabha 177 for, 65 against) and the Delimitation (Second) Bill.",["ll","scc"]],
    ["From 7 Dec 2026","State assemblies begin special sittings to vote on it.",["etv"]]
  ],
  sides:{
    pro:{who:"The government and its supporters say",pts:[
      ["It finally puts the women's reservation passed in 2023 into effect, instead of waiting for a new census.",["ki","dh"]],
      ["Smaller constituencies make MPs easier to reach and more focused on local issues.",["dh"]],
      ["Keeping each state's share on the 1971 census until 2051 means southern and smaller states lose no representation.",["ki"]]
    ]},
    con:{who:"Opposition parties and other critics say",pts:[
      ["A uniform 50% rise widens the gap in seats between big and small states: Uttar Pradesh would go from 80 to 120 seats and Kerala from 20 to 30. Congress has questioned this formula.",["dh"]],
      ["Redrawing boundaries could favour one side; they point to recent redraws in Assam and Jammu and Kashmir. The government rejects this.",["dh","ki"]],
      ["Boundaries would be drawn on 2011 population figures, which will be 18 years old by the next election. Congress wants the women's quota within the existing 543 seats.",["dh"]]
    ]}
  },
  figs:["hemi","growth","perMP"],
  steps:[
    ["Parliament votes","done","Passed by both Houses on 1–3 December 2026: Lok Sabha 363 to 166, Rajya Sabha 177 to 65.",["ll"]],
    ["States approve","now","At least half of the 28 state assemblies must agree. Bihar, Assam and Andhra Pradesh vote on 7 December, with others planned through mid-December.",["etv"]],
    ["President signs","next","The amendment becomes law once the President gives assent.",["etv"]],
    ["Constituencies redrawn","next","A Delimitation Commission led by a sitting or former Supreme Court judge publishes a draft for each state, holds public hearings, then finalises.",["prs","ll"]],
    ["2029 general election","next","The new seats are aimed at the 2029 election. Today's Lok Sabha and assemblies continue until they are dissolved.",["etv","prs"]]
  ],
  table:{title:"Lok Sabha seats by state",note:"A government projection of the 50% rise, compiled by an independent research site. The Delimitation Commission sets the final numbers.",src:"dlm",
    head:["State or UT","Today","Projected"],
    rows:[["Uttar Pradesh",80,120],["Maharashtra",48,72],["West Bengal",42,63],["Bihar",40,60],["Tamil Nadu",39,59],["Madhya Pradesh",29,43],["Karnataka",28,42],["Gujarat",26,39],["Andhra Pradesh",25,38],["Rajasthan",25,38],["Odisha",21,31],["Kerala",20,30],["Telangana",17,26],["Assam",14,21],["Jharkhand",14,21],["Punjab",13,20],["Chhattisgarh",11,16],["Haryana",10,15],["Delhi",7,11],["Uttarakhand",5,8],["Jammu and Kashmir",5,7],["Himachal Pradesh",4,6],["Arunachal Pradesh",2,3],["Goa",2,3],["Manipur",2,3],["Meghalaya",2,3],["Tripura",2,3],["Dadra and Nagar Haveli and Daman and Diu",2,2],["Mizoram",1,2],["Nagaland",1,2],["Sikkim",1,2],["Chandigarh",1,2],["Puducherry",1,2],["Andaman and Nicobar Islands",1,1],["Ladakh",1,1],["Lakshadweep",1,1]]},
  words:[
    ["Delimitation","Redrawing constituency boundaries, and deciding how many seats each state gets, as population changes."],
    ["Constituency","The area that elects one MP (to the Lok Sabha) or one MLA (to a state assembly)."],
    ["The freeze","The rule since 1976 that each state's number of Lok Sabha seats stays based on the 1971 census."],
    ["Ratification","Approval by state assemblies. Changes to how states are represented in Parliament need at least half of them to agree."],
    ["Constitutional amendment","A change to the Constitution. Each House must pass it by a special majority: two-thirds of the MPs present and voting, and more than half of all its members."]
  ],
  sources:["ll","scc","prs","dh","pti","wdc","w131","etv","ki","dlm"]
},
{
  id:"voter-list-sir",
  tag:"Elections",status:"Under way · state by state",
  title:"Is your name still on the voter list? The SIR, explained",
  short:"The Election Commission is re-checking every voter list in India. Crores of names have been removed, so it is worth checking yours before the next election.",
  updated:"7 Dec 2026",published:"2026-12-07",modified:"2026-12-07",
  alt:"Illustration: a voter list with some names struck off, and a magnifying glass",
  gist:[
    "The <b>Special Intensive Revision (SIR)</b> is the Election Commission's door-to-door re-check of voter lists, state by state.",
    "Names of people who have died, moved away or are listed twice are removed. Nearly <b>6 crore</b> names had been removed by mid-2026.",
    "If your name was left out by mistake, you can apply to be added back with <b>Form 6</b>."
  ],
  why:"You can only vote if your name is on the list. Draft lists have left out many names, and anyone left out by mistake has to apply to get back on, which takes time. Check now, not on polling day.",
  whySrc:["sir1","sirx"],
  nums:[
    ["~65 lakh","Names removed from Bihar's list in the first round, in 2025",["sir1"]],
    ["5.18 crore","Fewer names after the second round, in 12 states and UTs (50.99 crore to 45.81 crore)",["sir1"]],
    ["1.58 crore","Names left off the draft lists in 12 states and UTs of the third round",["sir3"]],
    ["22 Dec 2026","Delhi's final voter list is due",["sirx"]]
  ],
  timeline:[
    ["24 Jun 2025","The revision begins in Bihar, ahead of its assembly election.",["sir1"]],
    ["27 Oct 2025","A second round is announced for 12 states and UTs, including Uttar Pradesh, West Bengal, Tamil Nadu and Kerala.",["sir1"]],
    ["Mar 2026","The Supreme Court upholds the Election Commission's power to carry it out.",["sir1"]],
    ["14 May 2026","A third round starts in 16 states and 3 UTs, covering 36.73 crore voters, including Delhi, Maharashtra and Karnataka.",["sir1"]],
    ["Aug 2026","Draft lists for 12 of them leave out 1.58 crore names, about 11.5%.",["sir3"]],
    ["30 Oct 2026","Deadlines are extended in Delhi, Maharashtra and four other states.",["sirx"]]
  ],
  sides:{
    pro:{who:"The Election Commission and the government say",pts:[
      ["Old lists carried the names of people who had died, moved away or were registered more than once.",["ki","sir3"]],
      ["The Supreme Court has upheld the exercise.",["sir1"]]
    ]},
    con:{who:"Opposition parties and activists say",pts:[
      ["Eligible citizens who lack the right documents are being cut off, and they allege the Commission is acting in the ruling party's interest.",["sir1"]],
      ["In West Bengal and Bihar, people removed from the list are also losing welfare benefits that are linked to voter data.",["sir1"]]
    ]}
  },
  figs:["sirBars"],
  stepsTitle:"What you can do",
  steps:[
    ["Search for your name","you","Use the Election Commission's voter search.",["eci"]],
    ["Missing? Apply with Form 6","you","On the Voters' Service Portal, to be added back to the list.",["ecv"]],
    ["Check the final list","next","Final lists come out state by state; Delhi's is due on 22 December 2026.",["sirx"]]
  ],
  act:{t:"Check your name now",links:["eci","ecv"]},
  words:[
    ["Electoral roll","The official voter list. You can vote only if your name is on it."],
    ["Draft list","The first version after the re-check, published so people can spot mistakes."],
    ["Claims and objections","The window to ask for a name to be added or removed before the list is final."],
    ["Form 6","The form to register as a new voter, or to get back on the list."]
  ],
  sources:["sir1","sir3","sirx","ki","eci","ecv"]
},
{
  id:"one-nation-one-election",
  tag:"Parliament",status:"With a parliamentary committee",
  title:"One Nation, One Election: where it stands",
  short:"A plan to hold Lok Sabha and state assembly elections at the same time. The bills are still being studied by a committee of MPs and have not been passed.",
  updated:"7 Dec 2026",published:"2026-12-07",modified:"2026-12-07",
  alt:"Illustration: two ballot boxes, for the Lok Sabha and the state, joining into one",
  gist:[
    "Today, states vote for their assemblies at different times from the Lok Sabha election. <b>One Nation, One Election</b> would hold them <b>together</b>.",
    "Two bills were introduced in <b>December 2024</b> and sent to a <b>Joint Parliamentary Committee</b> of 39 MPs.",
    "The committee is still hearing views. Nothing has been passed yet."
  ],
  why:"If it happens, you would elect your MP and your MLA in the same round of voting, instead of at different times.",
  whySrc:["onoe"],
  nums:[
    ["2","Bills before Parliament: a constitutional amendment and a law for the UTs",["onoe"]],
    ["39","MPs on the committee studying them",["onoe"]],
    ["~10","States the committee has visited so far",["onoe"]]
  ],
  timeline:[
    ["18 Sep 2024","The Union Cabinet accepts the Kovind committee's plan for holding elections together.",["onoe"]],
    ["Dec 2024","The bills are introduced in the Lok Sabha and sent to a Joint Parliamentary Committee.",["onoe"]],
    ["18 Mar 2026","The committee's deadline is extended to the 2026 Monsoon Session.",["onoe2"]],
    ["5 Dec 2026","The committee says it will hear more people before writing its report.",["onoe"]]
  ],
  sides:{
    pro:{who:"The committee's chair (BJP MP P. P. Chaudhary) says",pts:[
      ["It is in the national interest, is not against federalism, and does not affect states' autonomy.",["onoe"]]
    ]},
    con:{who:"Opposition parties say",pts:[
      ["They question whether it is workable, fair, and allowed under the Constitution.",["onoe"]]
    ]}
  },
  figs:["onoeSketch"],
  steps:[
    ["Cabinet accepts the plan","done","18 September 2024: the Kovind committee's recommendations.",["onoe"]],
    ["Bills introduced","done","December 2024, in the Lok Sabha, then sent to a committee.",["onoe"]],
    ["Committee of MPs studies them","now","39 MPs are still hearing views, with more states and ministries to go.",["onoe"]],
    ["Report to Parliament","next","Parliament's Winter Session runs from 21 to 30 December 2026; whether the bills come up then is not yet known.",["dd","onoe"]],
    ["Parliament votes","next","A change to the Constitution needs a special majority in both Houses.",[]]
  ],
  words:[
    ["Simultaneous elections","Voting for the Lok Sabha and all state assemblies at the same time."],
    ["Joint Parliamentary Committee","A group of MPs from both Houses and many parties that studies a bill in detail before Parliament votes on it."]
  ],
  sources:["onoe","onoe2","dd"]
}];

const COMING=[
  ["7–14 Dec 2026","State assemblies vote on the delimitation amendment",["etv"]],
  ["21–30 Dec 2026","Parliament's Winter Session",["dd"]],
  ["22 Dec 2026","Delhi's final voter list is due",["sirx"]]
];

const BY=Object.fromEntries(STORIES.map(s=>[s.id,s]));

/* ---------- visuals ---------- */
const fig=(title,body,cap,cites,legend)=>`<figure class="card nw-fig"><h3>${esc(title)}</h3>${legend||""}${body}<figcaption class="small muted">${esc(cap)}${cite0(cites)}</figcaption></figure>`;
const legend=items=>`<p class="nw-leg">${items.map(([c,l])=>`<span><i style="background:${c}"></i>${esc(l)}</span>`).join("")}</p>`;
/* Horizontal bars, all from zero; each row: [label, value, shown value, lighter?]. */
const bars=(rows,max)=>`<div class="nw-bars">${rows.map(([l,v,d,light])=>`<div class="nw-bar" title="${esc(l)}: ${esc(d)}"><span class="nw-bl">${esc(l)}</span><span class="nw-bt"><i style="width:${Math.max(.5,v/max*100).toFixed(1)}%;background:${light?C2:C1}"></i></span><b>${esc(d)}</b></div>`).join("")}</div>`;
/* Half-circle of seats: every dot is one seat, the first `filled` in the darker colour. */
function hemi(total,filled,label){
  const rows=12,cx=300,cy=300,r0=110,r1=286,rad=[];for(let i=0;i<rows;i++)rad.push(r0+(r1-r0)*i/(rows-1));
  const sum=rad.reduce((a,b)=>a+b,0),per=rad.map(r=>Math.round(total*r/sum));per[rows-1]+=total-per.reduce((a,b)=>a+b,0);
  const pts=[];rad.forEach((r,i)=>{const n=per[i];for(let k=0;k<n;k++){const a=Math.PI*(1-k/(n-1));pts.push([a,cx+r*Math.cos(a),cy-r*Math.sin(a)])}});
  pts.sort((p,q)=>q[0]-p[0]);
  return `<svg class="nw-hemi" viewBox="0 0 600 310" role="img" aria-label="${esc(label)}"><title>${esc(label)}</title>${pts.map((p,i)=>`<circle cx="${p[1].toFixed(0)}" cy="${p[2].toFixed(0)}" r="5" fill="${i<filled?C1:C2}"/>`).join("")}<text x="300" y="262" text-anchor="middle" class="nw-hn">${total}</text><text x="300" y="292" text-anchor="middle" class="nw-hl">seats at most</text></svg>`;
}
const FIGS={
  hemi:()=>fig("Today's Lok Sabha inside the new maximum",hemi(850,543,"Half-circle of 850 seats: 543 are today's seats, 307 more are allowed"),
    "Each dot is one seat: the 543 seats today, and the 307 more the new limit allows. The final number is set after the redraw.",["ll"],legend([[C1,"Seats today: 543"],[C2,"More allowed: up to 307"]])),
  growth:()=>fig("How the Lok Sabha has grown",bars([["First Lok Sabha, 1952",489,"489"],["After the 1952 redraw",494,"494"],["After the 1963 redraw",522,"522"],["After the 1973 redraw, with Sikkim",543,"543"],["New maximum, 2026",850,"up to 850",1]],850),
    "Number of Lok Sabha seats after each redraw. The 2002 redraw changed boundaries but not the number of seats.",["wdc","ll"]),
  perMP:()=>fig("How many people one MP speaks for",bars([["India today",27,"~27 lakh"],["India with 50% more seats",18,"~18 lakh",1],["United States",8.02,"8.0 lakh"],["Japan",2.63,"2.6 lakh"],["United Kingdom",1.08,"1.1 lakh"]],27),
    "Average population per elected member of each country's lower house.",["dh","pti"]),
  sirBars:()=>fig("Second round: names on the lists in 12 states and UTs",bars([["Before the revision",50.99,"50.99 crore"],["After the revision",45.81,"45.81 crore"]],50.99),
    "5.18 crore fewer names, about 10%. Removed names include people who had died, moved or were listed twice; critics say eligible voters were also left out.",["sir1"]),
  onoeSketch:()=>{const yrs=[1,2,3,4,5],row=(y,label,dots)=>`<text x="0" y="${y+5}" class="nw-sl">${label}</text>${yrs.map(i=>`<rect x="${70+(i-1)*104}" y="${y-18}" width="96" height="36" rx="8" fill="var(--sunk)"/>`).join("")}${dots.map(([i,k,c])=>`<circle cx="${84+(i-1)*104+k*16}" cy="${y}" r="6" fill="${c}"/>`).join("")}`;
    return fig("The idea, in a picture",`<svg class="nw-sk" viewBox="0 0 590 150" role="img" aria-label="Simplified illustration: today, the Lok Sabha and different states vote in different years; under the plan, all would vote in the same year"><title>Today elections are spread over five years; under the plan they would happen together</title>${row(40,"Today",[[1,0,C1],[1,1,C2],[2,0,C2],[2,1,C2],[3,0,C2],[4,0,C2],[4,1,C2],[4,2,C2],[5,0,C2]])}${row(110,"Plan",[[1,0,C1],[1,1,C2],[1,2,C2],[1,3,C2],[1,4,C2]])}${yrs.map(i=>`<text x="${118+(i-1)*104}" y="146" text-anchor="middle" class="nw-sl">Year ${i}</text>`).join("")}</svg>`,
    "Simplified illustration, not real dates. Today the Lok Sabha and the state assemblies are elected at different times; the plan would hold them together.",["onoe"],legend([[C1,"Lok Sabha"],[C2,"A state assembly"]]))}
};
const ICON={done:'<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
const STATE={done:"Done",now:"Happening now",next:"Next",you:"You"};
const stepper=s=>`<ol class="nw-steps">${s.map(([t,st,d,c],i)=>`<li class="nw-st ${st}"><span class="nw-dot" aria-hidden="true">${st==="done"?ICON.done:i+1}</span><div><p class="nw-sth"><b>${esc(t)}</b><span class="nw-pill">${STATE[st]}</span></p><p>${esc(d)}${cite0(c)}</p></div></li>`).join("")}</ol>`;
const cover=(s,lazy)=>IMG[s.id]?`<img class="nw-cover" src="${IMG[s.id]}" alt="${lazy?"":esc(s.alt)}" width="1200" height="630"${lazy?' loading="lazy" decoding="async"':""}>`:"";
const crumbs=(...p)=>`<p class="crumbs"><a href="#home">Home</a> › ${p.join(" › ")}</p>`;
const curArg=()=>{let h=(location.hash||"").slice(1);try{h=decodeURIComponent(h)}catch(e){}const k=h.indexOf("/");return k<0?"":h.slice(k+1)};

const card=s=>`<a class="card nw-card" href="#news/${s.id}">${cover(s,true)}<span class="nw-tag">${esc(s.tag)} · <span>${esc(s.status)}</span></span><b class="nw-t">${esc(s.title)}</b><span class="nw-s">${esc(s.short)}</span><span class="nw-go">Read the explainer →</span></a>`;
const coming=()=>`<section class="sec"><div class="sh"><h2>Coming up</h2></div><div class="card"><ul class="nw-up">${COMING.map(([d,t,c])=>`<li><b>${esc(d)}</b><span>${esc(t)}${cite(...c)}</span></li>`).join("")}</ul></div></section>`;

function vNews(){
  const id=curArg();
  if(id&&BY[id])return vStory(BY[id]);
  return `<div class="wrap page narrow nw" style="margin-inline:auto">${crumbs("In the news")}
    <div class="phead"><h1 tabindex="-1" id="flowh">In the news</h1><p class="intro">The big political stories, explained simply: what is happening, how it got here, and what it means for you. Each one shows what both sides say, with sources.</p></div>
    <div class="nw-list">${STORIES.map(card).join("")}</div>
    ${coming()}
    <p class="small muted">Checked on ${CHECKED}. News moves fast; follow the source links for the latest.</p></div>`;
}

function vStory(s){
  const others=STORIES.filter(o=>o!==s);
  return `<article class="wrap page narrow nw" style="margin-inline:auto">${crumbs(`<a href="#news">In the news</a>`,esc(s.title))}
    <div class="phead"><p class="nw-tag">${esc(s.tag)} · <span>${esc(s.status)}</span></p><h1 tabindex="-1" id="flowh">${esc(s.title)}</h1><p class="small muted">Updated ${esc(s.updated)}</p></div>
    ${cover(s,false)}
    <section class="card nw-gist"><h2>In 30 seconds</h2><ul>${s.gist.map(g=>`<li>${g}</li>`).join("")}</ul></section>
    <section class="sec"><div class="sh"><h2>Why it matters to you</h2></div><p class="nw-why">${esc(s.why)}${cite(...s.whySrc)}</p></section>
    <section class="sec"><div class="sh"><h2>Key numbers</h2></div><div class="nw-nums">${s.nums.map(([n,l,c])=>`<div class="card nw-num"><b>${esc(n)}</b><span>${esc(l)}${cite(...c)}</span></div>`).join("")}</div>${(s.figs||[]).map(f=>FIGS[f]()).join("")}</section>
    ${s.act?`<section class="card nw-act"><h2>${esc(s.act.t)}</h2><div class="ctas">${s.act.links.map(k=>`<a class="btn btn-p" href="${S[k].u}" target="_blank" rel="noopener noreferrer">${esc(S[k].t.split(": ")[1]||S[k].t)}</a>`).join("")}</div></section>`:""}
    <section class="sec"><div class="sh"><h2>How we got here</h2></div><ol class="card nw-tl">${s.timeline.map(([d,t,c])=>`<li><span class="nw-d">${esc(d)}</span><span>${esc(t)}${cite(...c)}</span></li>`).join("")}</ol></section>
    <section class="sec"><div class="sh"><h2>What each side says</h2><p>Shown side by side, in their own terms. This site doesn't take sides.</p></div><div class="nw-sides">${["pro","con"].map(k=>{const x=s.sides[k];return `<div class="card nw-side"><h3>${esc(x.who)}</h3><ul>${x.pts.map(([t,c])=>`<li>${esc(t)}${cite(...c)}</li>`).join("")}</ul></div>`}).join("")}</div></section>
    <section class="sec"><div class="sh"><h2>${esc(s.stepsTitle||"What happens next")}</h2></div><div class="card nw-stepbox">${stepper(s.steps)}</div></section>
    ${s.table?`<section class="sec"><div class="sh"><h2>${esc(s.table.title)}</h2><p>${esc(s.table.note)}</p></div><details class="card nw-tbl"><summary>Show all states and UTs</summary>${legend([[C1,"Seats today"],[C2,"Projected extra seats"]])}<div class="tablebox"><table class="st"><thead><tr>${s.table.head.map(h=>`<th>${esc(h)}</th>`).join("")}<th><span class="vh">Chart</span></th></tr></thead><tbody>${s.table.rows.map(r=>`<tr><td>${esc(r[0])}</td><td>${r[1]}</td><td>${r[2]}</td><td class="nw-tb" aria-hidden="true"><span><i style="width:${(r[1]/120*100).toFixed(1)}%;background:${C1}"></i><i style="width:${((r[2]-r[1])/120*100).toFixed(1)}%;background:${C2}"></i></span></td></tr>`).join("")}</tbody></table></div><p class="small muted">Source: ${src(s.table.src)}</p></details></section>`:""}
    <section class="sec"><div class="sh"><h2>Words to know</h2></div><dl class="card nw-words">${s.words.map(([w,d])=>`<div><dt>${esc(w)}</dt><dd>${esc(d)}</dd></div>`).join("")}</dl></section>
    <section class="sec"><div class="sh"><h2>Sources</h2></div><ul class="nw-src small">${s.sources.map(k=>`<li>${src(k)}</li>`).join("")}</ul><p class="small muted">Checked on ${CHECKED}. If something has changed since, the sources will have it first.</p></section>
    <section class="sec"><div class="sh"><h2>More in the news</h2><a class="all" href="#news">All stories →</a></div><div class="nw-list">${others.map(card).join("")}</div></section>
  </article>`;
}

X.routes.news={v:vNews,t:"In the news",nav:"news",d:"The big political stories explained simply: what is happening, how it got here, and what it means for you, with both sides and sources."};
X.newsStories=STORIES.map(s=>({id:s.id,title:s.title,short:s.short,alt:s.alt,image:IMG[s.id]||null,published:s.published,modified:s.modified}));

/* A short "In the news" strip on the home page, after the opening section. */
const teaser=()=>`<section class="wrap sec nw-home" id="nwhome"><div class="sh"><h2>In the news</h2><a class="all" href="#news">All stories →</a><p>Big political stories, explained in plain words.</p></div><div class="nw-list">${STORIES.map(card).join("")}</div></section>`;
const prevAfter=X.after;
X.after=(route,arg)=>{if(prevAfter)prevAfter(route,arg);
  if(route!=="home"||document.getElementById("nwhome"))return;
  const app=document.getElementById("app"),hero=app&&app.querySelector(".hero");
  if(hero)hero.insertAdjacentHTML("afterend",teaser())};
})();
