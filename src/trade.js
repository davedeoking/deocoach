// ===== The Future of Trade: capability-led, not location-led (added 3 Dec 2026, at David's request) =====
// Thesis: for coaches, consultants, trainers, facilitators, mentors and speakers, what you can do now travels further than where you live.
// Figures are cited on the page with their sources. The 10-year outlook is labelled foresight, not forecast.
S.tr=Object.assign({r:{},caps:["","",""],reg:[],modes:["remote"],buyer:""},S.tr||{});

const TR_FACTS=[
 ["US$9.56tn","World services trade in 2025, up 8% on 2024.","WTO, Global Trade Outlook, March 2026","https://www.wto.org/english/res_e/publications_e/gtos0326_e.htm"],
 ["56%","Share of world services exports that can be delivered remotely over networks (2025). It has grown about 7.1% a year for a decade.","UNCTAD, Global Trade Update, September 2026","https://unctad.org/publication/global-trade-update-september-2026-services-are-reshaping-global-trade"],
 ["9.3%","Growth in 2025 of exports of insurance, financial and other business services, the category that includes consulting and professional advice.","UNCTADstat, July 2026","https://unctadstat.unctad.org/node/31"],
 ["US$1.3tn","Remotely deliverable services exported by developing economies in 2025, growing faster than in developed economies.","UNCTADstat, July 2026","https://unctadstat.unctad.org/node/31"],
 ["1 market","The AfCFTA Digital Trade Protocol (adopted February 2024; annexes on digital ID, cross-border payments and data transfers adopted February 2025) is building one set of rules for digital trade across Africa.","Brookings, March 2026; AfCFTA Secretariat, July 2026","https://www.brookings.edu/articles/realizing-africas-digital-trade-potential-under-the-afcfta"]];

const TR_SHIFT=[
 ["Who buys from you","People who can reach you physically","Anyone, anywhere, who needs what you can do"],
 ["What wins the deal","Who you know nearby","Proof of capability that a stranger can check"],
 ["How you are found","Referrals in your city","Search, AI assistants, directories and your published thinking"],
 ["What sets your price","The local economy","The value you create for the buyer, in their currency"],
 ["Your competition","Practitioners in your town","The best practitioners in the world, and AI tools"],
 ["Your advantage","Being here","Being the clearest, most trusted answer to a specific problem"]];

const TR_MODES=[
 ["remote","Remote delivery","Sessions, advisory, workshops and keynotes delivered online across borders.","Trade lawyers call this Mode 1 (cross-border supply). It is the fastest-growing route."],
 ["comein","Clients come to you","Retreats, immersions, intensives and study tours hosted where you are.","Mode 2 (consumption abroad). Your city becomes part of the product."],
 ["partner","Partner or base abroad","An associate, licensee, joint venture or office in the buyer's market.","Mode 3 (commercial presence). Needed for many government and large corporate contracts."],
 ["flyin","Fly in to deliver","You travel for the high-value moments: launches, board retreats, keynotes.","Mode 4 (movement of people). Plan visas and work rules early."]];

const TR_PRO={
 coach:{go:"One-to-one and group coaching, supervision, assessments and digital programmes",stay:"Immersive retreats, executive shadowing and the first trust-building meeting for some sponsors",pay:"Leadership transitions, founder and successor coaching, high-performance and diaspora careers",first:"Package one outcome-based programme that runs fully online, priced in the buyer's currency"},
 consultant:{go:"Diagnostics, strategy, policy writing, AI and data advisory, reviews, audits on documents and programme oversight",stay:"Site visits, stakeholder workshops, some audits and government contracts that require local presence or a local partner",pay:"Transformation, AI governance, data protection, compliance, MEL, fundraising and public-sector reform",first:"Turn one past engagement into a fixed-scope remote offer, and line up a local partner in one target market"},
 trainer:{go:"Live online cohorts, blended learning, certification courses and train-the-trainer",stay:"Hands-on technical, safety and behavioural practice that needs the room",pay:"AI literacy, digital skills, compliance, leadership pipelines and sales capability",first:"Convert your best workshop into a 4-week online cohort with a certificate"},
 facilitator:{go:"Virtual strategy sessions, design sprints, hybrid retreats and large online convenings",stay:"Board retreats, conflict work and culture-change moments where presence carries weight",pay:"Strategy and planning seasons, mergers, multi-country teams and AfCFTA-era regional programmes",first:"Offer a remote 'strategy-in-a-week' format to teams spread across countries"},
 mentor:{go:"Accelerator mentoring, diaspora-to-home mentoring, office hours and peer circles",stay:"Apprenticeship-style work where the mentee learns by watching",pay:"Accelerators, foundations, corporate programmes and professional bodies",first:"Join two accelerator mentor pools outside your country"},
 mc:{go:"Virtual event hosting, hybrid conference anchoring, livestreams, podcasts and webinar moderation",stay:"Galas, awards nights, summits and launches where a live host holds the room",pay:"Corporate conferences, awards, product launches, church conventions and government summits",first:"Record a 3-minute showreel of you hosting and moderating, and send it to five event agencies"},
 speaker:{go:"Virtual keynotes, webinars, podcasts, recorded masterclasses and AI-translated talks",stay:"Headline keynotes, conference stages and gala events",pay:"Futures, AI, leadership, Africa's growth story and faith-and-work audiences",first:"Record a 20-minute signature talk and pitch it to virtual events in three regions"}};

const TR_DIMS=[
 ["proof","Portable proof","A stranger abroad can check my results: case studies, numbers, testimonials, credentials.","Publish two case studies with numbers and one verified credential (use Value Story)."],
 ["offer","Packaged offer","I sell a named, fixed-scope offer, not just my time.","Turn your best work into one named offer with a clear outcome, scope and price (use DeoValue)."],
 ["digital","Remote delivery","I can deliver well online: platform, sound, materials, digital tools.","Invest in sound and light, a client portal and an online version of every core tool."],
 ["pay","Cross-border payment","Clients abroad can pay me easily, and I can invoice in their currency.","Set up a card checkout and multi-currency receiving (for example Stripe, Paystack, Wise or a domiciliary account)."],
 ["legal","Contracts and data","I have cross-border contracts and handle client data lawfully (for example UK GDPR and Nigeria's NDPA).","Adopt a standard services agreement, a privacy notice and a data processing clause."],
 ["reach","Discoverability","Buyers in other markets can find me in search, directories and AI answers.","List yourself in the DeoCoach directory and two international directories; publish one article a month."],
 ["culture","Cultural range","I adapt how I work across cultures, languages and time zones.","Study the culture of your top two target cities in City Minds & Culture."],
 ["network","Cross-border network","I have partners, associates or referrers in other markets.","Agree one referral or associate partnership in each target market."]];

const TR_REG=["West Africa","East Africa","Southern Africa","North Africa","Central Africa","UK & Ireland","Europe","North America","Gulf & Middle East","Asia-Pacific","Caribbean & Latin America","Diaspora worldwide"];

const TR_DECADE=[
 ["2027","Proof beats postcode","Buyers shortlist on visible results. AfCFTA digital trade rules move from paper into practice: payments, digital ID and data transfers."],
 ["2028","AI assistants do the searching","More buyers ask an AI assistant for 'the best facilitator for a Nairobi–Lagos merger'. Clear, published, specific expertise gets found."],
 ["2030","Language stops being a wall","Live AI translation makes English-only practitioners reachable in French, Arabic, Portuguese and Swahili markets, and the reverse."],
 ["2031–32","Verified capability records","Credentials, outcomes and client ratings travel with you as checkable digital records, not just CVs."],
 ["2033–36","Capability marketplaces","Organisations assemble global teams of coaches, consultants and trainers by capability for each project. Place matters most for the moments that need a room."]];

function trScore(){const r=S.tr.r;const v=TR_DIMS.map(d=>num(r[d[0]]));const n=v.filter(Boolean).length;
 const idx=n?Math.round(v.reduce((a,b)=>a+b,0)/(n*5)*100):0;
 const low=TR_DIMS.filter(d=>num(r[d[0]])).sort((a,b)=>num(r[a[0]])-num(r[b[0]])).slice(0,3);return{idx,n,low};}
function trBand(i){return i>=80?["Export-ready","Your capability already travels. Scale with partners and premium offers."]:i>=60?["Nearly there","Fix your two weakest levers and you can sell across borders with confidence."]:i>=40?["Local with reach","You have strengths, but buyers abroad cannot yet find, trust or pay you easily."]:["Location-bound","Most of your income depends on where you are. Start with proof and one packaged offer."];}
function trTog(list,v){const a=S.tr[list];const i=a.indexOf(v);if(i<0)a.push(v);else a.splice(i,1);save();render();}
function trPlan(){const t=S.tr,p=PRO(),caps=t.caps.filter(c=>c.trim()),{idx,low}=trScore();
 const jn=a=>a.length>1?a.slice(0,-1).join(", ")+" and "+a[a.length-1]:a[0];const reg=t.reg.length?jn(t.reg):"[your target markets]";const modes=TR_MODES.filter(m=>t.modes.includes(m[0])).map(m=>m[1].toLowerCase());
 const lines=[`MY CAPABILITY EXPORT PLAN · ${S.profile.name||"[your name]"} · ${p.n}`,"",
  `Positioning: I help ${t.buyer||"[who you serve]"} in ${reg} ${caps.length?"through "+jn(caps):"through [your strongest capabilities]"}. Routes: ${modes.length?jn(modes):"remote delivery"}.`,"",
  `Trade readiness: ${idx?idx+"/100 ("+trBand(idx)[0]+")":"not yet scored"}`,"","Next 90 days:"];
 const acts=low.length?low.map(d=>d[3]):["Score your readiness above to get actions matched to your weakest levers."];
 acts.forEach((a,i)=>lines.push(`${i+1}. ${a}`));
 lines.push(`${acts.length+1}. ${(TR_PRO[p.k]||TR_PRO.coach).first}.`);
 lines.push(`${acts.length+2}. Run Opportunity Desk searches in ${t.reg[0]||"your first target market"} each week and log every lead.`);
 lines.push("","Review this plan every 90 days. Location still matters for in-person work: check Horizon Atlas for where to show up.");
 return lines.join("\n");}

V.trade=()=>{const p=PRO(),pr=TR_PRO[p.k]||TR_PRO.coach,{idx,n,low}=trScore(),b=trBand(idx),t=S.tr;
 const tabs=`<div class="flex" style="gap:6px">${[["tr-why","Why"],["tr-shift","The shift"],["tr-modes","Four routes"],["tr-pro","For you"],["tr-ready","Readiness"],["tr-plan","Export plan"],["tr-decade","10 years"]].map(([id,l])=>`<button class="chip" onclick="document.getElementById('${id}').scrollIntoView({behavior:'smooth'})">${l}</button>`).join("")}</div>`;
 return `<div class="card deploy"><div class="tag">FUTURES & OPPORTUNITIES · NEW</div>
 <h1 style="margin:.4rem 0">The Future of Trade</h1>
 <p class="lead" style="max-width:820px">Trade is moving from <b>where you are</b> to <b>what you can do</b>. For ${esc(proLine())}, your market is no longer your city. It is everyone, anywhere, who needs your capability and can find, trust and pay you.</p>
 ${tabs}</div>

 <div id="tr-why"><div class="grid g3">${TR_FACTS.map(f=>`<div class="stat"><div class="v">${f[0]}</div><div class="s" style="margin-top:6px">${f[1]}</div><div class="small" style="margin-top:8px"><a href="${f[3]}" target="_blank" rel="noopener">${f[2]}</a></div></div>`).join("")}</div>
 <div class="note">The gap is the opportunity. In the least developed countries only about 16% of services exports are remotely deliverable, against 56% worldwide (UNCTAD, 2026). Practitioners who package and prove their capability now get ahead of a market that is still opening. Remote delivery is also the resilient route: in October 2026 the WTO cut its 2026 services growth forecast to 3.3% because conflict in the Middle East hit travel (<a href="https://www.wto.org/english/news_e/news26_e/stat_08oct26_510_e.htm" target="_blank" rel="noopener">WTO, 8 Oct 2026</a>).</div></div>

 <div class="card" id="tr-shift"><h2>The shift: location-led to capability-led</h2>
 <table><thead><tr><th></th><th>Location-led (yesterday)</th><th>Capability-led (now and next)</th></tr></thead><tbody>${TR_SHIFT.map(r=>`<tr><td><b>${r[0]}</b></td><td class="small">${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody></table></div>

 <div class="card" id="tr-modes"><h2>Four routes to sell your capability across borders</h2><p class="small">Tick the routes you use or want to use. They feed your export plan below.</p>
 <div class="grid g2" style="margin-top:10px">${TR_MODES.map(m=>{const on=t.modes.includes(m[0]);return `<div class="stagecard ${on?"on":""}" onclick="trTog('modes','${m[0]}')"><div class="flex" style="justify-content:space-between"><b>${m[1]}</b><span class="pill">${on?"✓ in my plan":"Add"}</span></div><p style="margin:.4rem 0">${m[2]}</p><div class="small">${m[3]}</div></div>`;}).join("")}</div></div>

 <div class="card" id="tr-pro"><div class="flex" style="justify-content:space-between"><h2 style="margin:0">What this means for ${esc(p.many)}</h2><div class="flex" style="gap:6px">${PROS.map(x=>`<button class="chip ${x.k===p.k?"on":""}" onclick="proPrimary('${x.k}')">${x.n}</button>`).join("")}</div></div>
 <div class="grid g2" style="margin-top:12px">
  <div class="mind"><b>Travels digitally</b><p style="margin:.3rem 0 0">${pr.go}</p></div>
  <div class="mind"><b>Still needs the room</b><p style="margin:.3rem 0 0">${pr.stay}</p></div>
  <div class="mind"><b>Where cross-border buyers are paying</b><p style="margin:.3rem 0 0">${pr.pay}</p></div>
  <div class="mind"><b>Your first move</b><p style="margin:.3rem 0 0">${pr.first}</p></div></div></div>

 <div class="card" id="tr-ready"><div class="flex" style="justify-content:space-between"><h2 style="margin:0">Trade Readiness: does your capability travel?</h2>${n?`<span class="pill">${idx}/100 · ${b[0]}</span>`:""}</div>
 <p class="small">Rate each statement from 1 (not at all) to 5 (fully true). It takes two minutes and stays on this device.</p>
 ${TR_DIMS.map(d=>`<div class="q"><div style="flex:1;min-width:240px"><b>${d[1]}</b><div class="small">${d[2]}</div></div><div class="likert">${[1,2,3,4,5].map(v=>`<button class="${num(t.r[d[0]])===v?"on":""}" onclick="S.tr.r['${d[0]}']=${v};save();render()">${v}</button>`).join("")}</div></div>`).join("")}
 ${n?`<div class="grid g2" style="margin-top:14px"><div><div class="k small">Your Trade Readiness</div><div style="font-family:var(--fontD);font-size:2.4rem;color:var(--gold2)">${idx}/100</div><div class="bar"><i style="width:${idx}%"></i></div><p style="margin-top:8px"><b>${b[0]}.</b> ${b[1]}</p>${n<TR_DIMS.length?`<p class="small">${TR_DIMS.length-n} still to rate.</p>`:""}</div>
 <div><b>Your three biggest levers</b>${low.map(d=>`<div class="phase"><b>${d[1]}</b> (${num(t.r[d[0]])}/5)<div class="small">${d[3]}</div></div>`).join("")}</div></div>`:""}
 <p class="small" style="margin-top:10px">A development self-check, not a validated assessment.</p></div>

 <div class="card" id="tr-plan"><h2>My Capability Export Plan</h2>
 <div class="grid g3">${[0,1,2].map(i=>`<div><label>Capability ${i+1}</label><input value="${esc(t.caps[i])}" placeholder="${["e.g. leadership transition coaching","e.g. AI governance advisory","e.g. strategy retreat facilitation"][i]}" onchange="S.tr.caps[${i}]=this.value;save();render()"></div>`).join("")}</div>
 <div style="margin-top:10px"><label>Who you serve</label><input value="${esc(t.buyer)}" placeholder="e.g. founders and leadership teams of growth-stage firms" onchange="setv('tr.buyer',this.value,true)"></div>
 <label style="margin-top:10px;display:block">Target markets</label><div class="flex" style="gap:6px">${TR_REG.map(r=>`<button class="chip ${t.reg.includes(r)?"on":""}" onclick="trTog('reg','${r}')">${r}</button>`).join("")}</div>
 <div class="flex" style="justify-content:space-between;margin-top:14px"><b>Your plan</b><button class="btn sm" onclick="copyText(trPlan())">Copy plan</button></div>
 <pre class="ai-out">${esc(trPlan())}</pre>
 <div class="flex" style="margin-top:10px"><a class="btn ghost" href="#value">Price by value (DeoValue)</a><a class="btn ghost" href="#opps">Opportunity Desk</a><a class="btn ghost" href="#listme">List yourself</a><a class="btn ghost" href="#minds">City Minds & Culture</a><a class="btn ghost" href="#atlas">Horizon Atlas</a></div></div>

 <div class="card" id="tr-decade"><h2>The next ten years</h2><p class="small">Foresight to plan with, not a forecast.</p>
 <div class="timeline">${TR_DECADE.map(d=>`<div class="qcard"><div class="qh"><span class="theme">${d[0]}</span></div><b>${d[1]}</b><p class="small" style="margin-top:6px">${d[2]}</p></div>`).join("")}</div>
 <div class="note">Location still matters, but for fewer moments: the retreat, the boardroom, the stage. Use Horizon Atlas to choose where to show up in person, and this page to sell everything else to the world.</div></div>`;};
